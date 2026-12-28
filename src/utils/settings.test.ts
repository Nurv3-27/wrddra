import assert from 'node:assert/strict';
import test from 'node:test';
import {
  DEFAULT_PREFERENCES,
  formatClockTime,
  formatElapsedSession,
  getTimezoneAbbreviation,
  parseStoredPreferences,
  togglePinnedLanguage,
} from './settings';

test('parseStoredPreferences returns defaults for null or corrupt JSON', () => {
  assert.deepEqual(parseStoredPreferences(null), DEFAULT_PREFERENCES);
  assert.deepEqual(parseStoredPreferences('{bad json'), DEFAULT_PREFERENCES);
  assert.deepEqual(parseStoredPreferences('"string"'), DEFAULT_PREFERENCES);
});

test('parseStoredPreferences migrates legacy theme when raw prefs missing', () => {
  const dark = parseStoredPreferences(null, 'dark');
  assert.equal(dark.theme, 'dark');
  assert.equal(dark.targetLanguage, 'English');

  const light = parseStoredPreferences(null, 'light');
  assert.equal(light.theme, 'light');
});

test('parseStoredPreferences sanitizes invalid fields, deduplicates, and caps pinned languages', () => {
  const raw = JSON.stringify({
    theme: 'sepia',
    targetLanguage: 'German',
    pinnedLanguages: ['Telugu', 'Telugu', 'Invalid', 'German', 'French', 'Japanese'],
    dualLanguage: true,
    fontSize: 'large',
    feedDensity: 'compact',
    timeFormat: '24h',
    showSessionTimer: false,
    defaultFeedMode: 'qaoa',
    autoRefreshInterval: '5m',
  });

  const parsed = parseStoredPreferences(raw, 'dark');
  assert.equal(parsed.theme, 'dark');
  assert.equal(parsed.targetLanguage, 'German');
  assert.deepEqual(parsed.pinnedLanguages, ['Telugu', 'German', 'French']);
  assert.equal(parsed.dualLanguage, true);
  assert.equal(parsed.fontSize, 'large');
  assert.equal(parsed.feedDensity, 'compact');
  assert.equal(parsed.timeFormat, '24h');
  assert.equal(parsed.showSessionTimer, false);
  assert.equal(parsed.defaultFeedMode, 'qaoa');
  assert.equal(parsed.autoRefreshInterval, '5m');
});

test('parseStoredPreferences restores default pinned languages if stored list is empty or invalid', () => {
  const raw = JSON.stringify({ pinnedLanguages: ['Klingon'] });
  const parsed = parseStoredPreferences(raw);
  assert.deepEqual(parsed.pinnedLanguages, DEFAULT_PREFERENCES.pinnedLanguages);
});

test('togglePinnedLanguage adds, removes, and enforces max cap of 3', () => {
  const start = ['English', 'Telugu'] as const;
  const added = togglePinnedLanguage([...start], 'German');
  assert.deepEqual(added, ['English', 'Telugu', 'German']);

  const capped = togglePinnedLanguage(added, 'French');
  assert.deepEqual(capped, ['English', 'Telugu', 'German']);

  const removed = togglePinnedLanguage(added, 'Telugu');
  assert.deepEqual(removed, ['English', 'German']);
});

test('formatClockTime respects 12h and 24h formats', () => {
  const sample = new Date(2026, 11, 28, 15, 4, 9);
  const t12 = formatClockTime(sample, '12h');
  const t24 = formatClockTime(sample, '24h');
  assert.match(t12, /03:04:09\s?PM/i);
  assert.match(t24, /^15:04:09$/);
});

test('getTimezoneAbbreviation returns a non-empty short zone code', () => {
  const abbr = getTimezoneAbbreviation(new Date('2026-12-28T12:00:00Z'));
  assert.ok(abbr.length > 0);
});

test('formatElapsedSession formats seconds, minutes, and hours consistently', () => {
  assert.equal(formatElapsedSession(-5), '00m 00s');
  assert.equal(formatElapsedSession(0), '00m 00s');
  assert.equal(formatElapsedSession(252), '04m 12s');
  assert.equal(formatElapsedSession(3725), '1h 02m 05s');
});
