import { getArticles } from '../data/mockArticles';
import type {
  ApiArticle,
  Article,
  BackendHealthResponse,
  CountryChannel,
  FeedFetchResult,
  FeedQueryParams,
  SyncResponse,
  TargetLanguage,
} from '../types/news';
import { selectFeedArticles } from '../utils/feed';

export const API_URL_STORAGE_KEY = 'wrddra-api-url';
const REQUEST_TIMEOUT_MS = 2500;

const KNOWN_COUNTRIES: Record<string, { code: Exclude<CountryChannel, 'ALL'>; name: string }> = {
  JP: { code: 'JP', name: 'Japan' },
  JAPAN: { code: 'JP', name: 'Japan' },
  FR: { code: 'FR', name: 'France' },
  FRANCE: { code: 'FR', name: 'France' },
  DE: { code: 'DE', name: 'Germany' },
  GERMANY: { code: 'DE', name: 'Germany' },
  AE: { code: 'AE', name: 'UAE' },
  UAE: { code: 'AE', name: 'UAE' },
  BR: { code: 'BR', name: 'Brazil' },
  BRAZIL: { code: 'BR', name: 'Brazil' },
  IN: { code: 'IN', name: 'India' },
  INDIA: { code: 'IN', name: 'India' },
};

const VALID_TARGETS = new Set<TargetLanguage>([
  'English',
  'Telugu',
  'Hindi',
  'Spanish',
  'Arabic',
  'French',
  'Japanese',
  'German',
]);

export function normalizeApiUrl(raw?: string | null): string {
  if (!raw) return '';
  const trimmed = raw.trim().replace(/\/+$/, '');
  if (!trimmed) return '';
  if (/^https?:\/\//i.test(trimmed)) return trimmed;
  return `http://${trimmed}`;
}

export function getSavedApiUrl(): string {
  if (typeof window === 'undefined') return '';
  try {
    return normalizeApiUrl(window.localStorage.getItem(API_URL_STORAGE_KEY));
  } catch {
    return '';
  }
}

export function saveApiUrl(rawUrl: string): string {
  const normalized = normalizeApiUrl(rawUrl);
  if (typeof window !== 'undefined') {
    try {
      if (normalized) {
        window.localStorage.setItem(API_URL_STORAGE_KEY, normalized);
      } else {
        window.localStorage.removeItem(API_URL_STORAGE_KEY);
      }
    } catch {
      // Ignore storage errors in restricted contexts
    }
  }
  return normalized;
}

export function getConfiguredApiUrl(overrideUrl?: string): string {
  if (overrideUrl !== undefined) return normalizeApiUrl(overrideUrl);
  const saved = getSavedApiUrl();
  if (saved) return saved;
  const envUrl =
    typeof import.meta !== 'undefined' && import.meta.env?.VITE_API_URL
      ? String(import.meta.env.VITE_API_URL)
      : '';
  return normalizeApiUrl(envUrl);
}

function splitParagraphs(value: string | string[]): string[] {
  if (Array.isArray(value)) {
    const cleaned = value.map((p) => String(p).trim()).filter(Boolean);
    return cleaned.length > 0 ? cleaned : [''];
  }
  const split = String(value)
    .split(/\n\s*\n/)
    .map((p) => p.trim())
    .filter(Boolean);
  return split.length > 0 ? split : [String(value).trim()];
}

function formatRelativeTime(isoString: string): string {
  const parsed = Date.parse(isoString);
  if (Number.isNaN(parsed)) return 'Recent';
  const diffMinutes = Math.max(0, Math.round((Date.now() - parsed) / 60000));
  if (diffMinutes < 1) return 'Just now';
  if (diffMinutes < 60) return `${diffMinutes}m ago`;
  const hours = Math.floor(diffMinutes / 60);
  if (hours < 24) return `${hours}h ago`;
  const days = Math.floor(hours / 24);
  return `${days}d ago`;
}

/**
 * Maps a FastAPI camelCase ApiArticle record onto the frontend Article view model.
 */
export function mapApiArticleToArticle(
  item: ApiArticle,
  index: number
): Article {
  const countryKey = item.country.trim().toUpperCase();
  const mappedCountry = KNOWN_COUNTRIES[countryKey] ?? {
    code: 'IN' as Exclude<CountryChannel, 'ALL'>,
    name: item.country,
  };
  const origLangCode = item.originalLanguage.trim().slice(0, 2).toUpperCase() || 'EN';
  const targetLang = VALID_TARGETS.has(item.targetLanguage as TargetLanguage)
    ? (item.targetLanguage as TargetLanguage)
    : 'English';

  const originalBody = splitParagraphs(item.originalBody);
  const translatedBody = splitParagraphs(item.translatedBody);
  const englishContent = {
    headline: item.translatedTitle,
    summary: item.summary,
    body: translatedBody,
  };

  return {
    id: item.id,
    outlet: item.outlet,
    countryCode: mappedCountry.code,
    countryName: mappedCountry.name,
    category: item.category,
    topicCluster: item.category.toLowerCase().replace(/\s+/g, '-'),
    publishedAt: item.publishedAt,
    timestamp: formatRelativeTime(item.publishedAt),
    sourceUrl: item.url,
    originalHeadline: item.originalTitle,
    originalBody,
    originalLanguageCode: origLangCode,
    originalDirection: origLangCode === 'AR' ? 'rtl' : 'ltr',
    translations: {
      English: englishContent,
      ...(targetLang !== 'English' ? { [targetLang]: englishContent } : {}),
    },
    takeaways: [item.summary],
    diversityContribution: Number(item.qaoaScore.toFixed(2)),
    qaoaRank: index + 1,
    qaoaSignal: {
      relevance: Math.min(0.99, Math.max(0.5, Number((0.72 + item.qaoaScore).toFixed(2)))),
      novelty: Math.min(0.99, Math.max(0.4, Number((0.55 + item.qaoaScore).toFixed(2)))),
      redundancyPenalty: -Number(Math.max(0.03, 0.32 - item.qaoaScore).toFixed(2)),
      rationale: 'Ranked live via FastAPI + SQLite feed diversification endpoint.',
    },
    crossBorderContext: [
      `Synced from FastAPI + SQLite (${item.outlet}, ${mappedCountry.name}).`,
      `Category cluster: ${item.category}.`,
      `Updated at ${new Date(item.updatedAt).toLocaleTimeString('en-US')}.`,
    ],
  };
}

async function fetchWithTimeout(
  url: string,
  options: RequestInit = {},
  timeoutMs: number = REQUEST_TIMEOUT_MS
): Promise<Response> {
  const controller = new AbortController();
  const timer = window.setTimeout(() => controller.abort(), timeoutMs);
  try {
    return await fetch(url, { ...options, signal: controller.signal });
  } finally {
    window.clearTimeout(timer);
  }
}

/**
 * Checks FastAPI backend health via GET /api/health.
 * Falls back cleanly to 'mock' when no URL is configured or 'unreachable' on error.
 */
export async function checkHealth(
  overrideUrl?: string
): Promise<BackendHealthResponse> {
  const backendUrl = getConfiguredApiUrl(overrideUrl);
  const checkedAt = new Date().toISOString();

  if (!backendUrl) {
    return {
      status: 'mock',
      backendUrl: '',
      articleCount: getArticles().length,
      message: 'No backend URL configured — serving local mock dispatches.',
      checkedAt,
    };
  }

  try {
    const res = await fetchWithTimeout(`${backendUrl}/api/health`, {
      method: 'GET',
      headers: { Accept: 'application/json' },
    });

    if (!res.ok) {
      return {
        status: 'unreachable',
        backendUrl,
        message: `Backend returned HTTP ${res.status} — using mock fallback.`,
        checkedAt,
      };
    }

    let database = 'SQLite';
    let articleCount: number | undefined;
    let lastSyncedAt: string | undefined;
    try {
      const data = (await res.json()) as {
        database?: string;
        articleCount?: number;
        article_count?: number;
        count?: number;
        lastSyncedAt?: string;
        last_synced_at?: string;
        lastSynced?: string;
      };
      if (data?.database) database = data.database;
      const rawCount = data?.articleCount ?? data?.article_count ?? data?.count;
      if (typeof rawCount === 'number' && Number.isFinite(rawCount)) {
        articleCount = rawCount;
      }
      const rawSynced =
        data?.lastSyncedAt ?? data?.last_synced_at ?? data?.lastSynced;
      if (typeof rawSynced === 'string' && rawSynced.trim()) {
        lastSyncedAt = rawSynced.trim();
      }
    } catch {
      // Allow empty 200 health bodies
    }

    return {
      status: 'connected',
      backendUrl,
      database,
      articleCount,
      lastSyncedAt,
      message: `Connected to FastAPI + ${database}.`,
      checkedAt,
    };
  } catch {
    return {
      status: 'unreachable',
      backendUrl,
      message: 'Backend unreachable — serving local mock fallback seamlessly.',
      checkedAt,
    };
  }
}

/**
 * Serializes feed query parameters (country, lang, mode, and optional search q)
 * for GET /api/feed requests.
 */
export function buildFeedQueryString(params: FeedQueryParams): string {
  const query = new URLSearchParams({
    country: params.country,
    lang: params.lang,
    mode: params.mode,
  });
  const trimmedQ = params.q?.trim();
  if (trimmedQ) {
    query.set('q', trimmedQ);
  }
  return query.toString();
}

function filterArticlesByQuery(articles: Article[], q?: string): Article[] {
  const needle = q?.trim().toLowerCase();
  if (!needle) return articles;
  return articles.filter((article) => {
    const haystack = [
      article.outlet,
      article.countryName,
      article.category,
      article.originalHeadline,
      article.translations.English.headline,
      article.translations.English.summary,
    ]
      .join(' ')
      .toLowerCase();
    return haystack.includes(needle);
  });
}

/**
 * Fetches translated feed items from GET /api/feed with automatic fallback
 * to local mockArticles.ts and zero console errors.
 */
export async function fetchFeed(
  params: FeedQueryParams,
  overrideUrl?: string
): Promise<FeedFetchResult> {
  const backendUrl = getConfiguredApiUrl(overrideUrl);
  const fetchedAt = new Date().toISOString();
  const mockFallback = (reason?: string): FeedFetchResult => {
    const base = selectFeedArticles(getArticles(), params.country, params.mode);
    return {
      articles: filterArticlesByQuery(base, params.q),
      source: 'mock',
      fallbackReason: reason,
      fetchedAt,
    };
  };

  if (!backendUrl) {
    return mockFallback('No backend URL configured');
  }

  try {
    const qs = buildFeedQueryString(params);
    const res = await fetchWithTimeout(`${backendUrl}/api/feed?${qs}`, {
      method: 'GET',
      headers: { Accept: 'application/json' },
    });

    if (!res.ok) {
      return mockFallback(`HTTP ${res.status}`);
    }

    const payload = (await res.json()) as ApiArticle[] | { items?: ApiArticle[] };
    const list = Array.isArray(payload)
      ? payload
      : Array.isArray(payload?.items)
        ? payload.items
        : null;

    if (!list || list.length === 0) {
      return mockFallback('Empty backend feed response');
    }

    const mapped = list.map((item, idx) => mapApiArticleToArticle(item, idx));
    return {
      articles: mapped,
      source: 'api',
      fetchedAt,
    };
  } catch {
    return mockFallback('Backend unreachable');
  }
}

/**
 * Triggers POST /api/sync/seed on the configured FastAPI backend.
 * Gracefully reports mock fallback when no backend is available.
 */
export async function triggerSync(overrideUrl?: string): Promise<SyncResponse> {
  const backendUrl = getConfiguredApiUrl(overrideUrl);
  const timestamp = new Date().toISOString();

  if (!backendUrl) {
    return {
      ok: false,
      source: 'mock',
      message: 'Mock Fallback Mode active — enter a FastAPI URL to seed SQLite.',
      timestamp,
    };
  }

  try {
    const res = await fetchWithTimeout(`${backendUrl}/api/sync/seed`, {
      method: 'POST',
      headers: { Accept: 'application/json' },
    });

    if (!res.ok) {
      return {
        ok: false,
        source: 'mock',
        message: `Sync returned HTTP ${res.status} — continuing with mock fallback.`,
        timestamp,
      };
    }

    let syncedCount: number | undefined;
    try {
      const data = (await res.json()) as { count?: number; synced?: number };
      syncedCount = data.count ?? data.synced;
    } catch {
      // Allow empty 200 sync bodies
    }

    return {
      ok: true,
      source: 'api',
      syncedCount,
      message:
        syncedCount !== undefined
          ? `Synced ${syncedCount} dispatches via FastAPI + SQLite.`
          : 'Feed seed sync completed via FastAPI + SQLite.',
      timestamp,
    };
  } catch {
    return {
      ok: false,
      source: 'mock',
      message: 'Could not reach backend — staying in Mock Fallback Mode.',
      timestamp,
    };
  }
}
