import assert from 'node:assert/strict';
import test from 'node:test';
import { MOCK_ARTICLES } from '../data/mockArticles';
import { computePairSimilarity, runQaoaPreview } from './qaoa';

test('computePairSimilarity penalizes duplicate topic cluster and same country', () => {
  const jpChip = MOCK_ARTICLES[0];
  const frChip = MOCK_ARTICLES[1];
  const brBio = MOCK_ARTICLES[2];
  const jpWind = MOCK_ARTICLES[7];

  assert.ok(computePairSimilarity(jpChip, frChip) >= 0.8);
  assert.ok(computePairSimilarity(jpChip, jpWind) >= 0.35);
  assert.equal(computePairSimilarity(jpChip, brBio), 0);
  assert.equal(computePairSimilarity(jpChip, jpChip), 0);
});

test('runQaoaPreview returns exact cardinality-k bitstring deterministically', () => {
  for (const k of [4, 5, 6] as const) {
    const res = runQaoaPreview(MOCK_ARTICLES, k, 'balanced');
    assert.equal(res.bits.length, MOCK_ARTICLES.length);
    assert.equal(res.selectedCount, k);
    assert.equal(
      res.bits.reduce((sum, b) => sum + b, 0),
      k
    );
    assert.match(res.bitstring, new RegExp(`^\\|[01]{${MOCK_ARTICLES.length}}⟩$`));
    assert.equal(res.rows.length, MOCK_ARTICLES.length);

    // Determinism check
    const res2 = runQaoaPreview(MOCK_ARTICLES, k, 'balanced');
    assert.equal(res.bitstring, res2.bitstring);
    assert.equal(res.objectiveEnergy, res2.objectiveEnergy);
  }
});

test('increasing diversity penalty lambda avoids duplicate clusters and raises diversity score', () => {
  const low = runQaoaPreview(MOCK_ARTICLES, 5, 'low');
  const strict = runQaoaPreview(MOCK_ARTICLES, 5, 'strict');

  const lowDiversity = low.metrics.find((m) => m.id === 'topic-diversity')!;
  const strictDiversity = strict.metrics.find((m) => m.id === 'topic-diversity')!;

  assert.ok(strictDiversity.qaoaValue >= lowDiversity.qaoaValue);
  assert.equal(strictDiversity.qaoaValue, 100);
  assert.equal(low.metrics.length, 4);
  assert.equal(strict.metrics.length, 4);
});
