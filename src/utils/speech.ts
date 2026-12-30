import type { TargetLanguage } from '../types/news';

export const PLAYBACK_RATES = [1, 1.25, 1.5] as const;
export type PlaybackRate = (typeof PLAYBACK_RATES)[number];
export type SpeechPlaybackState = 'idle' | 'playing' | 'paused';

export const SPEECH_LOCALE_MAP: Record<TargetLanguage, string> = {
  English: 'en-US',
  Telugu: 'te-IN',
  Hindi: 'hi-IN',
  Spanish: 'es-ES',
  French: 'fr-FR',
  German: 'de-DE',
  Japanese: 'ja-JP',
  Arabic: 'ar-SA',
};

export function getSpeechLocale(language: TargetLanguage): string {
  return SPEECH_LOCALE_MAP[language] ?? 'en-US';
}

export function formatPlaybackRate(rate: number): string {
  return rate === 1 ? '1.0x' : `${rate}x`;
}

export function buildReadAloudText(headline: string, body: string[]): string {
  const cleanHeadline = headline.trim();
  const cleanBody = body.map((p) => p.trim()).filter(Boolean);
  if (!cleanHeadline) return cleanBody.join(' ');
  if (cleanBody.length === 0) return cleanHeadline;
  const separator = /[.!?。؟]$/.test(cleanHeadline) ? ' ' : '. ';
  return `${cleanHeadline}${separator}${cleanBody.join(' ')}`;
}

export function getSpeechStatusLabel(
  state: SpeechPlaybackState,
  rate: PlaybackRate,
  locale: string
): string {
  if (state === 'playing') {
    return `LISTENING · ${formatPlaybackRate(rate)}`;
  }
  if (state === 'paused') {
    return 'PAUSED';
  }
  return `READ ALOUD · ${locale}`;
}

export function findBestVoiceForLocale<T extends { lang: string }>(
  voices: readonly T[],
  locale: string
): T | undefined {
  if (!voices.length) return undefined;
  const normalized = locale.toLowerCase();
  const exact = voices.find((v) => v.lang.toLowerCase() === normalized);
  if (exact) return exact;
  const prefix = normalized.split('-')[0];
  return voices.find((v) => v.lang.toLowerCase().startsWith(`${prefix}-`) || v.lang.toLowerCase() === prefix);
}

export function isSpeechSynthesisSupported(): boolean {
  return (
    typeof window !== 'undefined' &&
    'speechSynthesis' in window &&
    typeof window.speechSynthesis !== 'undefined' &&
    typeof window.SpeechSynthesisUtterance !== 'undefined'
  );
}
