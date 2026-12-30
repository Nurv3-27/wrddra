export type CountryChannel =
  | 'ALL'
  | 'JP'
  | 'FR'
  | 'DE'
  | 'AE'
  | 'BR'
  | 'IN';

export type TargetLanguage =
  | 'English'
  | 'Telugu'
  | 'Hindi'
  | 'Spanish'
  | 'Arabic'
  | 'French'
  | 'Japanese'
  | 'German';

export type FeedMode = 'standard' | 'qaoa';

export type NavTab = 'feed' | 'quantum' | 'settings';

export type SettingsSubTab = 'general' | 'languages' | 'sync';

export type ThemeMode = 'light' | 'dark';

export type FontSizeMode = 'compact' | 'standard' | 'large';

export type FeedDensityMode = 'comfortable' | 'compact';

export type TimeFormatMode = '12h' | '24h';

export type AutoRefreshInterval = 'manual' | '5m' | '15m' | '30m';

export interface UserPreferences {
  theme: ThemeMode;
  targetLanguage: TargetLanguage;
  pinnedLanguages: TargetLanguage[];
  dualLanguage: boolean;
  fontSize: FontSizeMode;
  feedDensity: FeedDensityMode;
  timeFormat: TimeFormatMode;
  showSessionTimer: boolean;
  defaultFeedMode: FeedMode;
  autoRefreshInterval: AutoRefreshInterval;
}

export interface TranslatedContent {
  headline: string;
  summary: string;
  body: string[];
  takeaways?: string[];
}

export interface QaoaSignal {
  /** Estimated topical relevance score (0–1) */
  relevance: number;
  /** Cross-country / topic novelty score (0–1) */
  novelty: number;
  /** QUBO pairwise duplicate penalty applied (0 to -1) */
  redundancyPenalty: number;
  /** Short rationale explaining why the optimizer surfaced or retained this dispatch */
  rationale: string;
}

export interface Article {
  id: string;
  outlet: string;
  countryCode: Exclude<CountryChannel, 'ALL'>;
  countryName: string;
  category: string;
  topicCluster: string;
  publishedAt: string;
  /** Relative display label for chronological sorting and card metadata */
  timestamp: string;
  /** Source outlet URL placeholder */
  sourceUrl: string;
  /** Native-language original headline as published by the outlet */
  originalHeadline: string;
  /** Native-language 3-paragraph original body text */
  originalBody: string[];
  originalLanguageCode: string;
  originalDirection: 'ltr' | 'rtl';
  /** Complete mock translations for core languages; others fall back cleanly */
  translations: Partial<Record<TargetLanguage, TranslatedContent>> & {
    English: TranslatedContent;
  };
  /** 2–3 concise editorial takeaways (fallback to English if language lacks authored copy) */
  takeaways: string[];
  /** Mock QUBO marginal diversity contribution score (0–1 scale) */
  diversityContribution: number;
  /** Mock relevance rank used as tie-breaker inside QAOA preview */
  qaoaRank: number;
  /** Compact QAOA solver signal shown inside the reader drawer */
  qaoaSignal: QaoaSignal;
  /** Concise regional/global key points displayed inside the lead story context panel */
  crossBorderContext: string[];
}

export interface ChannelOption {
  value: CountryChannel;
  label: string;
}

export interface LanguageOption {
  value: TargetLanguage;
  code: string;
  label: string;
  nativeLabel: string;
}

export interface ResolvedTranslation {
  headline: string;
  summary: string;
  body: string[];
  takeaways: string[];
  isFallback: boolean;
  fallbackLabel?: string;
  direction: 'ltr' | 'rtl';
}

export type DrawerViewMode = 'side-by-side' | 'translated';

/**
 * FastAPI backend camelCase JSON schema for persisted wire articles.
 */
export interface ApiArticle {
  id: string;
  url: string;
  outlet: string;
  country: string;
  category: string;
  originalLanguage: string;
  targetLanguage: string;
  originalTitle: string;
  translatedTitle: string;
  summary: string;
  originalBody: string | string[];
  translatedBody: string | string[];
  publishedAt: string;
  qaoaScore: number;
  updatedAt: string;
}

export type BackendConnectionStatus = 'connected' | 'mock' | 'unreachable';

export interface BackendHealthResponse {
  status: BackendConnectionStatus;
  backendUrl: string;
  database?: string;
  articleCount?: number;
  lastSyncedAt?: string;
  message: string;
  checkedAt: string;
}

export interface SyncResponse {
  ok: boolean;
  source: 'api' | 'mock';
  syncedCount?: number;
  message: string;
  timestamp: string;
}

export interface FeedQueryParams {
  country: CountryChannel;
  lang: TargetLanguage;
  mode: FeedMode;
  q?: string;
}

export interface FeedFetchResult {
  articles: Article[];
  source: 'api' | 'mock';
  fallbackReason?: string;
  fetchedAt: string;
}
