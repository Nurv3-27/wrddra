import type {
  AutoRefreshInterval,
  FeedDensityMode,
  FeedMode,
  FontSizeMode,
  TargetLanguage,
  ThemeMode,
  TimeFormatMode,
  UserPreferences,
} from '../types/news';

export const SETTINGS_STORAGE_KEY = 'wrddra-preferences';
export const THEME_STORAGE_KEY = 'wrddra-theme';
export const MAX_PINNED_LANGUAGES = 3;

export const VALID_LANGUAGES: TargetLanguage[] = [
  'English',
  'Telugu',
  'Hindi',
  'Spanish',
  'Arabic',
  'French',
  'Japanese',
  'German',
];

export const DEFAULT_PREFERENCES: UserPreferences = {
  theme: 'light',
  targetLanguage: 'English',
  pinnedLanguages: ['English', 'Telugu', 'Spanish'],
  dualLanguage: false,
  fontSize: 'standard',
  feedDensity: 'comfortable',
  timeFormat: '12h',
  showSessionTimer: true,
  defaultFeedMode: 'standard',
  autoRefreshInterval: '15m',
};

function isOneOf<T extends string>(val: unknown, allowed: readonly T[]): val is T {
  return typeof val === 'string' && allowed.includes(val as T);
}

/**
 * Safely parses persisted preferences JSON, falling back field-by-field to
 * defaults so partial or legacy localStorage payloads never crash the UI.
 */
export function parseStoredPreferences(
  raw: string | null,
  legacyTheme?: string | null
): UserPreferences {
  const base: UserPreferences = {
    ...DEFAULT_PREFERENCES,
    pinnedLanguages: [...DEFAULT_PREFERENCES.pinnedLanguages],
    theme: legacyTheme === 'dark' ? 'dark' : 'light',
  };

  if (!raw) return base;

  try {
    const parsed = JSON.parse(raw) as Partial<Record<keyof UserPreferences, unknown>>;
    if (!parsed || typeof parsed !== 'object') return base;

    const theme: ThemeMode = isOneOf(parsed.theme, ['light', 'dark'])
      ? parsed.theme
      : base.theme;
    const targetLanguage: TargetLanguage = isOneOf(
      parsed.targetLanguage,
      VALID_LANGUAGES
    )
      ? parsed.targetLanguage
      : base.targetLanguage;
    const pinnedRaw = Array.isArray(parsed.pinnedLanguages)
      ? parsed.pinnedLanguages.filter((l): l is TargetLanguage =>
          isOneOf(l, VALID_LANGUAGES)
        )
      : base.pinnedLanguages;
    const pinnedLanguages = Array.from(new Set(pinnedRaw)).slice(
      0,
      MAX_PINNED_LANGUAGES
    );
    const dualLanguage =
      typeof parsed.dualLanguage === 'boolean'
        ? parsed.dualLanguage
        : base.dualLanguage;
    const fontSize: FontSizeMode = isOneOf(parsed.fontSize, [
      'compact',
      'standard',
      'large',
    ])
      ? parsed.fontSize
      : base.fontSize;
    const feedDensity: FeedDensityMode = isOneOf(parsed.feedDensity, [
      'comfortable',
      'compact',
    ])
      ? parsed.feedDensity
      : base.feedDensity;
    const timeFormat: TimeFormatMode = isOneOf(parsed.timeFormat, ['12h', '24h'])
      ? parsed.timeFormat
      : base.timeFormat;
    const showSessionTimer =
      typeof parsed.showSessionTimer === 'boolean'
        ? parsed.showSessionTimer
        : base.showSessionTimer;
    const defaultFeedMode: FeedMode = isOneOf(parsed.defaultFeedMode, [
      'standard',
      'qaoa',
    ])
      ? parsed.defaultFeedMode
      : base.defaultFeedMode;
    const autoRefreshInterval: AutoRefreshInterval = isOneOf(
      parsed.autoRefreshInterval,
      ['manual', '5m', '15m', '30m']
    )
      ? parsed.autoRefreshInterval
      : base.autoRefreshInterval;

    return {
      theme,
      targetLanguage,
      pinnedLanguages:
        pinnedLanguages.length > 0
          ? pinnedLanguages
          : [...DEFAULT_PREFERENCES.pinnedLanguages],
      dualLanguage,
      fontSize,
      feedDensity,
      timeFormat,
      showSessionTimer,
      defaultFeedMode,
      autoRefreshInterval,
    };
  } catch {
    return base;
  }
}

/**
 * Toggles a language inside the pinned quick-switch list (max 3).
 * Returns the unchanged array if trying to add a fourth language.
 */
export function togglePinnedLanguage(
  current: TargetLanguage[],
  language: TargetLanguage,
  max: number = MAX_PINNED_LANGUAGES
): TargetLanguage[] {
  if (current.includes(language)) {
    return current.filter((item) => item !== language);
  }
  if (current.length >= max) {
    return current;
  }
  return [...current, language];
}

/**
 * Formats a Date into crisp 12h or 24h clock time with seconds.
 */
export function formatClockTime(date: Date, timeFormat: TimeFormatMode): string {
  return date.toLocaleTimeString('en-US', {
    hour12: timeFormat === '12h',
    hour: '2-digit',
    minute: '2-digit',
    second: '2-digit',
  });
}

/**
 * Extracts a short timezone abbreviation (e.g., PST, IST, UTC, EST).
 */
export function getTimezoneAbbreviation(date: Date): string {
  try {
    const parts = new Intl.DateTimeFormat('en-US', {
      timeZoneName: 'short',
    }).formatToParts(date);
    return parts.find((p) => p.type === 'timeZoneName')?.value ?? 'UTC';
  } catch {
    return 'UTC';
  }
}

/**
 * Formats elapsed session seconds into a compact monospace counter (e.g., 04m 12s).
 */
export function formatElapsedSession(totalSeconds: number): string {
  const safe = Math.max(0, Math.floor(totalSeconds));
  const hours = Math.floor(safe / 3600);
  const minutes = Math.floor((safe % 3600) / 60);
  const seconds = safe % 60;
  const pad = (n: number) => String(n).padStart(2, '0');

  if (hours > 0) {
    return `${hours}h ${pad(minutes)}m ${pad(seconds)}s`;
  }
  return `${pad(minutes)}m ${pad(seconds)}s`;
}
