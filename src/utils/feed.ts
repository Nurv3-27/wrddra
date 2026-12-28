import type {
  Article,
  CountryChannel,
  FeedMode,
  ResolvedTranslation,
  TargetLanguage,
} from '../types/news';

export const QAOA_SUBSET_SIZE = 5;

const LANGUAGE_CODE_MAP: Record<TargetLanguage, string> = {
  English: 'EN',
  Telugu: 'TE',
  Hindi: 'HI',
  Spanish: 'ES',
  Arabic: 'AR',
  French: 'FR',
  Japanese: 'JA',
  German: 'DE',
};

export function getTargetLanguageCode(language: TargetLanguage): string {
  return LANGUAGE_CODE_MAP[language];
}

export function formatLanguagePair(
  sourceCode: string,
  targetLanguage: TargetLanguage
): string {
  return `${sourceCode.toUpperCase()} → ${getTargetLanguageCode(targetLanguage)}`;
}

export function formatQaoaScore(score: number): string {
  return `QAOA +${score.toFixed(2)}`;
}

/**
 * Resolves the headline and summary for a requested target language.
 * Languages with authored samples render directly; other languages return
 * a clean tagged fallback preview based on English so the UI remains usable.
 */
export function resolveArticleTranslation(
  article: Article,
  language: TargetLanguage
): ResolvedTranslation {
  const exact = article.translations[language];
  if (exact) {
    return {
      headline: exact.headline,
      summary: exact.summary,
      body: exact.body,
      takeaways: exact.takeaways ?? article.takeaways,
      isFallback: false,
      direction: language === 'Arabic' ? 'rtl' : 'ltr',
    };
  }

  return {
    headline: `[${language} preview] ${article.translations.English.headline}`,
    summary: article.translations.English.summary,
    body: article.translations.English.body,
    takeaways: article.takeaways,
    isFallback: true,
    fallbackLabel: `${language} translation queued — showing English draft`,
    direction: 'ltr',
  };
}

/**
 * Filters articles by source country channel and applies either chronological
 * ordering (Standard Feed) or a balanced cross-country, deduplicated subset
 * (QAOA Diversified Preview).
 */
export function selectFeedArticles(
  articles: Article[],
  country: CountryChannel,
  mode: FeedMode
): Article[] {
  const byCountry =
    country === 'ALL'
      ? [...articles]
      : articles.filter((item) => item.countryCode === country);

  if (mode === 'standard') {
    return byCountry.sort(
      (a, b) => Date.parse(b.publishedAt) - Date.parse(a.publishedAt)
    );
  }

  // Simulate QAOA QUBO diversification: greedily maximize unique countries
  // and unique topic clusters, weighted by diversityContribution and qaoaRank.
  const ranked = [...byCountry].sort((a, b) => {
    if (b.diversityContribution !== a.diversityContribution) {
      return b.diversityContribution - a.diversityContribution;
    }
    return a.qaoaRank - b.qaoaRank;
  });

  const selected: Article[] = [];
  const usedCountries = new Set<string>();
  const usedClusters = new Set<string>();

  // First pass: strictly unique country AND unique topic cluster
  for (const item of ranked) {
    if (selected.length >= QAOA_SUBSET_SIZE) break;
    if (!usedCountries.has(item.countryCode) && !usedClusters.has(item.topicCluster)) {
      selected.push(item);
      usedCountries.add(item.countryCode);
      usedClusters.add(item.topicCluster);
    }
  }

  // Second pass: unique topic cluster (handles single-country filter nicely)
  for (const item of ranked) {
    if (selected.length >= QAOA_SUBSET_SIZE) break;
    if (selected.some((s) => s.id === item.id)) continue;
    if (!usedClusters.has(item.topicCluster)) {
      selected.push(item);
      usedCountries.add(item.countryCode);
      usedClusters.add(item.topicCluster);
    }
  }

  // Third pass: fill remaining slots up to QAOA_SUBSET_SIZE
  for (const item of ranked) {
    if (selected.length >= QAOA_SUBSET_SIZE) break;
    if (selected.some((s) => s.id === item.id)) continue;
    selected.push(item);
  }

  return selected;
}

/**
 * Computes summary counts for the QAOA optimization banner.
 */
export function getDiversitySummary(
  visibleArticles: Article[],
  totalMatchingArticles: number
) {
  const uniqueCountries = new Set(visibleArticles.map((a) => a.countryCode)).size;
  const uniqueClusters = new Set(visibleArticles.map((a) => a.topicCluster)).size;
  const suppressedDuplicates = Math.max(0, totalMatchingArticles - visibleArticles.length);

  return {
    selectedCount: visibleArticles.length,
    uniqueCountries,
    uniqueClusters,
    suppressedDuplicates,
  };
}
