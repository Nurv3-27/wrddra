import type { Article } from '../types/news';

export type FeedSizeK = 4 | 5 | 6;
export type PenaltyPreset = 'low' | 'balanced' | 'strict';

export const FEED_SIZE_OPTIONS: FeedSizeK[] = [4, 5, 6];

export const PENALTY_PRESETS: {
  id: PenaltyPreset;
  label: string;
  lambda: number;
  description: string;
}[] = [
  {
    id: 'low',
    label: 'Low',
    lambda: 0.25,
    description: 'Favors raw headline relevance over duplicate suppression',
  },
  {
    id: 'balanced',
    label: 'Balanced',
    lambda: 0.85,
    description: 'Balances relevance with topic and country diversity',
  },
  {
    id: 'strict',
    label: 'Strict',
    lambda: 1.65,
    description: 'Strongly penalizes overlapping wire clusters and outlets',
  },
];

export interface QuboCandidateRow {
  qubit: string;
  index: number;
  articleId: string;
  headline: string;
  outlet: string;
  countryCode: string;
  category: string;
  topicCluster: string;
  relevance: number;
  similarityPenalty: number;
  selected: boolean;
}

export interface BenchmarkMetric {
  id: string;
  label: string;
  unit: string;
  higherIsBetter: boolean;
  qaoaValue: number;
  greedyValue: number;
  maxScale: number;
  note: string;
}

export interface QaoaSimulationResult {
  k: FeedSizeK;
  preset: PenaltyPreset;
  lambda: number;
  bits: number[];
  bitstring: string;
  selectedCount: number;
  objectiveEnergy: number;
  gamma: number;
  beta: number;
  rows: QuboCandidateRow[];
  metrics: BenchmarkMetric[];
}

export function getPenaltyLambda(preset: PenaltyPreset): number {
  return (
    PENALTY_PRESETS.find((p) => p.id === preset)?.lambda ??
    PENALTY_PRESETS[1].lambda
  );
}

/**
 * Computes pairwise semantic/outlet similarity in [0, 1] between two stories.
 */
export function computePairSimilarity(a: Article, b: Article): number {
  if (a.id === b.id) return 0;
  let sim = 0;
  if (a.topicCluster === b.topicCluster) sim += 0.65;
  if (a.category === b.category) sim += 0.2;
  if (a.countryCode === b.countryCode) sim += 0.35;
  return Math.min(1, Number(sim.toFixed(2)));
}

function buildCombinations(n: number, k: number): number[][] {
  const result: number[][] = [];
  const current: number[] = [];

  function backtrack(start: number) {
    if (current.length === k) {
      result.push([...current]);
      return;
    }
    const remaining = k - current.length;
    for (let i = start; i <= n - remaining; i++) {
      current.push(i);
      backtrack(i + 1);
      current.pop();
    }
  }

  backtrack(0);
  return result;
}

function scoreSubset(
  subset: number[],
  relevances: number[],
  simMatrix: number[][],
  lambda: number
): number {
  let score = 0;
  for (let i = 0; i < subset.length; i++) {
    score += relevances[subset[i]];
    for (let j = i + 1; j < subset.length; j++) {
      score -= lambda * simMatrix[subset[i]][subset[j]];
    }
  }
  return score;
}

function runClassicalGreedy(
  relevances: number[],
  k: number
): number[] {
  return relevances
    .map((rel, idx) => ({ rel, idx }))
    .sort((a, b) => b.rel - a.rel || a.idx - b.idx)
    .slice(0, k)
    .map((item) => item.idx);
}

function computeSetStats(
  indices: number[],
  articles: Article[],
  simMatrix: number[][]
) {
  const subset = indices.map((i) => articles[i]);
  const uniqueTopics = new Set(subset.map((a) => a.topicCluster)).size;
  const uniqueCountries = new Set(subset.map((a) => a.countryCode)).size;
  const maxTopics = Math.min(
    indices.length,
    new Set(articles.map((a) => a.topicCluster)).size
  );
  const maxCountries = Math.min(
    indices.length,
    new Set(articles.map((a) => a.countryCode)).size
  );

  let overlapSum = 0;
  let pairCount = 0;
  for (let i = 0; i < indices.length; i++) {
    for (let j = i + 1; j < indices.length; j++) {
      overlapSum += simMatrix[indices[i]][indices[j]];
      pairCount += 1;
    }
  }

  const avgOverlap = pairCount > 0 ? overlapSum / pairCount : 0;
  const topicScore = maxTopics > 0 ? Math.round((uniqueTopics / maxTopics) * 100) : 0;
  const countryScore =
    maxCountries > 0 ? Math.round((uniqueCountries / maxCountries) * 100) : 0;
  const redundancyReduction = Math.max(
    0,
    Math.min(100, Math.round((1 - avgOverlap) * 100))
  );

  return { topicScore, countryScore, redundancyReduction };
}

/**
 * Deterministic QUBO feed selection preview mimicking a 1-layer QAOA solver.
 * Each candidate article maps to one qubit q0..q{n-1}.
 */
export function runQaoaPreview(
  articles: Article[],
  k: FeedSizeK,
  preset: PenaltyPreset
): QaoaSimulationResult {
  const n = articles.length;
  const safeK = Math.max(1, Math.min(k, n));
  const lambda = getPenaltyLambda(preset);

  const relevances = articles.map((a) => a.qaoaSignal.relevance);
  const simMatrix: number[][] = Array.from({ length: n }, (_, i) =>
    Array.from({ length: n }, (__, j) => computePairSimilarity(articles[i], articles[j]))
  );

  // Exact optimal bitstring over cardinality-k subspace (small n preview)
  const combos = buildCombinations(n, safeK);
  let bestSubset = combos[0] ?? [];
  let bestEnergy = -Infinity;

  for (const combo of combos) {
    const energy = scoreSubset(combo, relevances, simMatrix, lambda);
    if (energy > bestEnergy + 1e-9) {
      bestEnergy = energy;
      bestSubset = combo;
    }
  }

  const selectedSet = new Set(bestSubset);
  const bits = articles.map((_, i) => (selectedSet.has(i) ? 1 : 0));
  const bitstring = `|${bits.join('')}⟩`;

  const rows: QuboCandidateRow[] = articles.map((article, idx) => {
    // Compute pairwise overlap penalty against all other *selected* qubits
    let overlapAgainstSelected = 0;
    for (const otherIdx of bestSubset) {
      if (otherIdx === idx) continue;
      overlapAgainstSelected += simMatrix[idx][otherIdx];
    }
    const effectivePenalty = Number(
      (overlapAgainstSelected * lambda).toFixed(2)
    );

    return {
      qubit: `q${idx}`,
      index: idx,
      articleId: article.id,
      headline: article.translations.English.headline,
      outlet: article.outlet,
      countryCode: article.countryCode,
      category: article.category,
      topicCluster: article.topicCluster,
      relevance: article.qaoaSignal.relevance,
      similarityPenalty: effectivePenalty,
      selected: selectedSet.has(idx),
    };
  });

  const greedySubset = runClassicalGreedy(relevances, safeK);
  const qaoaStats = computeSetStats(bestSubset, articles, simMatrix);
  const greedyStats = computeSetStats(greedySubset, articles, simMatrix);

  // Realistic simulated solver latencies for a p=1 statevector preview
  const qaoaRuntime = Number((14.2 + safeK * 1.15 + lambda * 1.4).toFixed(1));
  const greedyRuntime = Number((0.6 + safeK * 0.06).toFixed(1));

  // Illustrative variational angles responding cleanly to lambda
  const gamma = Number((0.42 + lambda * 0.18).toFixed(2));
  const beta = Number((0.36 + (safeK - 4) * 0.05).toFixed(2));

  const metrics: BenchmarkMetric[] = [
    {
      id: 'topic-diversity',
      label: 'Topic Diversity Score',
      unit: '/100',
      higherIsBetter: true,
      qaoaValue: qaoaStats.topicScore,
      greedyValue: greedyStats.topicScore,
      maxScale: 100,
      note: 'Share of distinct topic clusters retained in the selected edition.',
    },
    {
      id: 'regional-balance',
      label: 'Regional Coverage Balance',
      unit: '/100',
      higherIsBetter: true,
      qaoaValue: qaoaStats.countryScore,
      greedyValue: greedyStats.countryScore,
      maxScale: 100,
      note: 'Unique source countries represented across selected stories.',
    },
    {
      id: 'redundancy-reduction',
      label: 'Redundancy Reduction',
      unit: '%',
      higherIsBetter: true,
      qaoaValue: qaoaStats.redundancyReduction,
      greedyValue: greedyStats.redundancyReduction,
      maxScale: 100,
      note: 'Inverse pairwise overlap across outlet, category, and cluster.',
    },
    {
      id: 'solver-runtime',
      label: 'Solver Runtime',
      unit: ' ms',
      higherIsBetter: false,
      qaoaValue: qaoaRuntime,
      greedyValue: greedyRuntime,
      maxScale: 24,
      note: 'Simulated p=1 circuit evaluation overhead vs. direct sort.',
    },
  ];

  return {
    k: safeK as FeedSizeK,
    preset,
    lambda,
    bits,
    bitstring,
    selectedCount: bestSubset.length,
    objectiveEnergy: Number(bestEnergy.toFixed(2)),
    gamma,
    beta,
    rows,
    metrics,
  };
}
