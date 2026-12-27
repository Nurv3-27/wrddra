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
  | 'Japanese';

export type FeedMode = 'standard' | 'qaoa';

export type NavTab = 'feed' | 'quantum';

export type ThemeMode = 'light' | 'dark';

export interface TranslatedContent {
  headline: string;
  summary: string;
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
  /** Native-language original headline as published by the outlet */
  originalHeadline: string;
  originalLanguageCode: string;
  originalDirection: 'ltr' | 'rtl';
  /** Complete mock translations for core languages; others fall back cleanly */
  translations: Partial<Record<TargetLanguage, TranslatedContent>> & {
    English: TranslatedContent;
  };
  /** Mock QUBO marginal diversity contribution score (0–1 scale) */
  diversityContribution: number;
  /** Mock relevance rank used as tie-breaker inside QAOA preview */
  qaoaRank: number;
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
  isFallback: boolean;
  fallbackLabel?: string;
  direction: 'ltr' | 'rtl';
}
