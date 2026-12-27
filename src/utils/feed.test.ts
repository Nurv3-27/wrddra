import assert from 'node:assert/strict';
import test from 'node:test';
import { MOCK_ARTICLES } from '../data/mockArticles';
import {
  formatLanguagePair,
  formatQaoaScore,
  getDiversitySummary,
  resolveArticleTranslation,
  selectFeedArticles,
} from './feed';

test('standard feed returns all articles sorted newest first', () => {
  const result = selectFeedArticles(MOCK_ARTICLES, 'ALL', 'standard');
  assert.equal(result.length, MOCK_ARTICLES.length);
  for (let i = 1; i < result.length; i++) {
    assert.ok(
      Date.parse(result[i - 1].publishedAt) >= Date.parse(result[i].publishedAt),
      'articles must be ordered descending by publishedAt'
    );
  }
});

test('country filter isolates matching outlet articles', () => {
  const jp = selectFeedArticles(MOCK_ARTICLES, 'JP', 'standard');
  assert.equal(jp.length, 2);
  assert.ok(jp.every((a) => a.countryCode === 'JP'));

  const ae = selectFeedArticles(MOCK_ARTICLES, 'AE', 'standard');
  assert.equal(ae.length, 1);
  assert.equal(ae[0].outlet, 'The National');
});

test('QAOA diversified mode selects 5 balanced stories from distinct countries and topics', () => {
  const diversified = selectFeedArticles(MOCK_ARTICLES, 'ALL', 'qaoa');
  assert.equal(diversified.length, 5);

  const countries = new Set(diversified.map((a) => a.countryCode));
  const topics = new Set(diversified.map((a) => a.topicCluster));
  assert.equal(countries.size, 5);
  assert.equal(topics.size, 5);

  const summary = getDiversitySummary(diversified, MOCK_ARTICLES.length);
  assert.equal(summary.selectedCount, 5);
  assert.equal(summary.uniqueCountries, 5);
  assert.equal(summary.uniqueClusters, 5);
  assert.equal(summary.suppressedDuplicates, 3);
  assert.equal(formatQaoaScore(diversified[0].diversityContribution), 'QAOA +0.29');
});

test('QAOA diversified mode respects active country filter safely', () => {
  const de = selectFeedArticles(MOCK_ARTICLES, 'DE', 'qaoa');
  assert.equal(de.length, 2);
  assert.ok(de.every((a) => a.countryCode === 'DE'));
});

test('resolveArticleTranslation provides authored copy for English, Telugu, and Spanish', () => {
  const sample = MOCK_ARTICLES[0];
  for (const lang of ['English', 'Telugu', 'Spanish'] as const) {
    const res = resolveArticleTranslation(sample, lang);
    assert.equal(res.isFallback, false);
    assert.ok(res.headline.length > 0);
    assert.ok(res.summary.length > 0);
    assert.equal(res.direction, 'ltr');
  }
});

test('resolveArticleTranslation returns clean tagged fallback for queued languages', () => {
  const sample = MOCK_ARTICLES[0];
  for (const lang of ['Hindi', 'Arabic', 'French', 'Japanese'] as const) {
    const res = resolveArticleTranslation(sample, lang);
    assert.equal(res.isFallback, true);
    assert.ok(res.headline.startsWith(`[${lang} preview]`));
    assert.ok(res.fallbackLabel?.includes(lang));
  }
});

test('formatLanguagePair outputs uppercase source to target code', () => {
  assert.equal(formatLanguagePair('ja', 'Telugu'), 'JA → TE');
  assert.equal(formatLanguagePair('AR', 'Spanish'), 'AR → ES');
  assert.equal(formatLanguagePair('en', 'English'), 'EN → EN');
});
