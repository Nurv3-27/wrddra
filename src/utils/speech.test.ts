import assert from 'node:assert/strict';
import test from 'node:test';
import {
  buildReadAloudText,
  findBestVoiceForLocale,
  formatPlaybackRate,
  getSpeechLocale,
  getSpeechStatusLabel,
  isSpeechSynthesisSupported,
} from './speech';

test('getSpeechLocale maps all 8 target languages to expected BCP-47 tags', () => {
  assert.equal(getSpeechLocale('English'), 'en-US');
  assert.equal(getSpeechLocale('Telugu'), 'te-IN');
  assert.equal(getSpeechLocale('Hindi'), 'hi-IN');
  assert.equal(getSpeechLocale('Spanish'), 'es-ES');
  assert.equal(getSpeechLocale('French'), 'fr-FR');
  assert.equal(getSpeechLocale('German'), 'de-DE');
  assert.equal(getSpeechLocale('Japanese'), 'ja-JP');
  assert.equal(getSpeechLocale('Arabic'), 'ar-SA');
});

test('formatPlaybackRate formats 1 as 1.0x and preserves decimals for others', () => {
  assert.equal(formatPlaybackRate(1), '1.0x');
  assert.equal(formatPlaybackRate(1.25), '1.25x');
  assert.equal(formatPlaybackRate(1.5), '1.5x');
});

test('buildReadAloudText joins headline and body with natural pause punctuation', () => {
  assert.equal(
    buildReadAloudText('Headline', ['First paragraph.', 'Second paragraph.']),
    'Headline. First paragraph. Second paragraph.'
  );
  assert.equal(
    buildReadAloudText('Headline!', ['First paragraph.']),
    'Headline! First paragraph.'
  );
  assert.equal(buildReadAloudText('Only headline', []), 'Only headline');
  assert.equal(buildReadAloudText('', ['  Body text  ']), 'Body text');
});

test('getSpeechStatusLabel formats idle, playing, and paused status strings', () => {
  assert.equal(getSpeechStatusLabel('idle', 1, 'en-US'), 'READ ALOUD · en-US');
  assert.equal(getSpeechStatusLabel('playing', 1, 'en-US'), 'LISTENING · 1.0x');
  assert.equal(getSpeechStatusLabel('playing', 1.25, 'te-IN'), 'LISTENING · 1.25x');
  assert.equal(getSpeechStatusLabel('paused', 1.5, 'fr-FR'), 'PAUSED');
});

test('findBestVoiceForLocale prefers exact BCP-47 match then language prefix fallback', () => {
  const voices = [
    { name: 'EN UK', lang: 'en-GB' },
    { name: 'EN US', lang: 'en-US' },
    { name: 'FR FR', lang: 'fr-FR' },
  ];
  assert.deepEqual(findBestVoiceForLocale(voices, 'en-US'), { name: 'EN US', lang: 'en-US' });
  assert.deepEqual(findBestVoiceForLocale(voices, 'en-AU'), { name: 'EN UK', lang: 'en-GB' });
  assert.deepEqual(findBestVoiceForLocale(voices, 'fr-CA'), { name: 'FR FR', lang: 'fr-FR' });
  assert.equal(findBestVoiceForLocale(voices, 'te-IN'), undefined);
  assert.equal(findBestVoiceForLocale([], 'en-US'), undefined);
});

test('isSpeechSynthesisSupported returns false safely in non-browser Node runtime', () => {
  assert.equal(isSpeechSynthesisSupported(), false);
});
