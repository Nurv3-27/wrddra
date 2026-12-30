import assert from 'node:assert/strict';
import test from 'node:test';
import type { ApiArticle } from '../types/news';
import {
  buildFeedQueryString,
  checkHealth,
  fetchFeed,
  mapApiArticleToArticle,
  normalizeApiUrl,
  triggerSync,
} from './api';

test('normalizeApiUrl trims whitespace, strips trailing slashes, and adds scheme', () => {
  assert.equal(normalizeApiUrl(''), '');
  assert.equal(normalizeApiUrl('   '), '');
  assert.equal(normalizeApiUrl('http://localhost:8000///'), 'http://localhost:8000');
  assert.equal(normalizeApiUrl('localhost:8000/'), 'http://localhost:8000');
  assert.equal(normalizeApiUrl('https://api.wrddra.io/'), 'https://api.wrddra.io');
});

test('mapApiArticleToArticle maps FastAPI camelCase JSON schema to frontend Article', () => {
  const sample: ApiArticle = {
    id: 'api-01',
    url: 'https://www.dw.com/example',
    outlet: 'DW',
    country: 'DE',
    category: 'Energy',
    originalLanguage: 'de',
    targetLanguage: 'English',
    originalTitle: 'Originaltitel',
    translatedTitle: 'Translated Headline',
    summary: 'Concise summary text.',
    originalBody: 'Absatz eins.\n\nAbsatz zwei.',
    translatedBody: ['Paragraph one.', 'Paragraph two.'],
    publishedAt: new Date(Date.now() - 10 * 60_000).toISOString(),
    qaoaScore: 0.24,
    updatedAt: new Date().toISOString(),
  };

  const mapped = mapApiArticleToArticle(sample, 0);
  assert.equal(mapped.id, 'api-01');
  assert.equal(mapped.countryCode, 'DE');
  assert.equal(mapped.countryName, 'Germany');
  assert.equal(mapped.originalLanguageCode, 'DE');
  assert.equal(mapped.originalBody.length, 2);
  assert.equal(mapped.translations.English.body.length, 2);
  assert.equal(mapped.sourceUrl, 'https://www.dw.com/example');
  assert.equal(mapped.diversityContribution, 0.24);
});

test('buildFeedQueryString includes country, lang, mode, and optional q', () => {
  assert.equal(
    buildFeedQueryString({ country: 'JP', lang: 'Telugu', mode: 'qaoa' }),
    'country=JP&lang=Telugu&mode=qaoa'
  );
  assert.equal(
    buildFeedQueryString({
      country: 'ALL',
      lang: 'English',
      mode: 'standard',
      q: '  semiconductor  ',
    }),
    'country=ALL&lang=English&mode=standard&q=semiconductor'
  );
});

test('checkHealth, fetchFeed, and triggerSync gracefully fall back to mock mode when URL is empty', async () => {
  const health = await checkHealth('');
  assert.equal(health.status, 'mock');
  assert.equal(health.articleCount, 8);

  const feed = await fetchFeed({ country: 'ALL', lang: 'English', mode: 'qaoa' }, '');
  assert.equal(feed.source, 'mock');
  assert.equal(feed.articles.length, 5);

  const searched = await fetchFeed(
    { country: 'ALL', lang: 'English', mode: 'standard', q: 'semiconductor' },
    ''
  );
  assert.equal(searched.source, 'mock');
  assert.ok(searched.articles.length >= 1 && searched.articles.length < 8);

  const sync = await triggerSync('');
  assert.equal(sync.ok, false);
  assert.equal(sync.source, 'mock');
});
