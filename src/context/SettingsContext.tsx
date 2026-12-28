import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from 'react';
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
import {
  DEFAULT_PREFERENCES,
  MAX_PINNED_LANGUAGES,
  SETTINGS_STORAGE_KEY,
  THEME_STORAGE_KEY,
  parseStoredPreferences,
  togglePinnedLanguage,
} from '../utils/settings';

interface SettingsContextValue {
  preferences: UserPreferences;
  setTheme: (theme: ThemeMode) => void;
  toggleTheme: () => void;
  setTargetLanguage: (language: TargetLanguage) => void;
  togglePinned: (language: TargetLanguage) => void;
  setDualLanguage: (value: boolean) => void;
  toggleDualLanguage: () => void;
  setFontSize: (size: FontSizeMode) => void;
  setFeedDensity: (density: FeedDensityMode) => void;
  setTimeFormat: (format: TimeFormatMode) => void;
  setShowSessionTimer: (show: boolean) => void;
  setDefaultFeedMode: (mode: FeedMode) => void;
  setAutoRefreshInterval: (interval: AutoRefreshInterval) => void;
  resetPreferences: () => void;
  maxPinnedLanguages: number;
}

const SettingsContext = createContext<SettingsContextValue | null>(null);

function readInitialPreferences(): UserPreferences {
  if (typeof window === 'undefined') {
    return {
      ...DEFAULT_PREFERENCES,
      pinnedLanguages: [...DEFAULT_PREFERENCES.pinnedLanguages],
    };
  }
  try {
    const raw = window.localStorage.getItem(SETTINGS_STORAGE_KEY);
    const legacyTheme = window.localStorage.getItem(THEME_STORAGE_KEY);
    return parseStoredPreferences(raw, legacyTheme);
  } catch {
    return {
      ...DEFAULT_PREFERENCES,
      pinnedLanguages: [...DEFAULT_PREFERENCES.pinnedLanguages],
    };
  }
}

export function SettingsProvider({ children }: { children: ReactNode }) {
  const [preferences, setPreferences] = useState<UserPreferences>(
    readInitialPreferences
  );

  // Sync dark mode class and persist preferences whenever they change
  useEffect(() => {
    const root = document.documentElement;
    if (preferences.theme === 'dark') {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }

    try {
      window.localStorage.setItem(
        SETTINGS_STORAGE_KEY,
        JSON.stringify(preferences)
      );
      window.localStorage.setItem(THEME_STORAGE_KEY, preferences.theme);
    } catch {
      // Ignore storage quota or private-mode errors
    }
  }, [preferences]);

  const setTheme = useCallback((theme: ThemeMode) => {
    setPreferences((prev) => ({ ...prev, theme }));
  }, []);

  const toggleTheme = useCallback(() => {
    setPreferences((prev) => ({
      ...prev,
      theme: prev.theme === 'light' ? 'dark' : 'light',
    }));
  }, []);

  const setTargetLanguage = useCallback((targetLanguage: TargetLanguage) => {
    setPreferences((prev) => ({ ...prev, targetLanguage }));
  }, []);

  const togglePinned = useCallback((language: TargetLanguage) => {
    setPreferences((prev) => ({
      ...prev,
      pinnedLanguages: togglePinnedLanguage(
        prev.pinnedLanguages,
        language,
        MAX_PINNED_LANGUAGES
      ),
    }));
  }, []);

  const setDualLanguage = useCallback((dualLanguage: boolean) => {
    setPreferences((prev) => ({ ...prev, dualLanguage }));
  }, []);

  const toggleDualLanguage = useCallback(() => {
    setPreferences((prev) => ({ ...prev, dualLanguage: !prev.dualLanguage }));
  }, []);

  const setFontSize = useCallback((fontSize: FontSizeMode) => {
    setPreferences((prev) => ({ ...prev, fontSize }));
  }, []);

  const setFeedDensity = useCallback((feedDensity: FeedDensityMode) => {
    setPreferences((prev) => ({ ...prev, feedDensity }));
  }, []);

  const setTimeFormat = useCallback((timeFormat: TimeFormatMode) => {
    setPreferences((prev) => ({ ...prev, timeFormat }));
  }, []);

  const setShowSessionTimer = useCallback((showSessionTimer: boolean) => {
    setPreferences((prev) => ({ ...prev, showSessionTimer }));
  }, []);

  const setDefaultFeedMode = useCallback((defaultFeedMode: FeedMode) => {
    setPreferences((prev) => ({ ...prev, defaultFeedMode }));
  }, []);

  const setAutoRefreshInterval = useCallback(
    (autoRefreshInterval: AutoRefreshInterval) => {
      setPreferences((prev) => ({ ...prev, autoRefreshInterval }));
    },
    []
  );

  const resetPreferences = useCallback(() => {
    setPreferences({
      ...DEFAULT_PREFERENCES,
      pinnedLanguages: [...DEFAULT_PREFERENCES.pinnedLanguages],
    });
  }, []);

  const value = useMemo<SettingsContextValue>(
    () => ({
      preferences,
      setTheme,
      toggleTheme,
      setTargetLanguage,
      togglePinned,
      setDualLanguage,
      toggleDualLanguage,
      setFontSize,
      setFeedDensity,
      setTimeFormat,
      setShowSessionTimer,
      setDefaultFeedMode,
      setAutoRefreshInterval,
      resetPreferences,
      maxPinnedLanguages: MAX_PINNED_LANGUAGES,
    }),
    [
      preferences,
      setTheme,
      toggleTheme,
      setTargetLanguage,
      togglePinned,
      setDualLanguage,
      toggleDualLanguage,
      setFontSize,
      setFeedDensity,
      setTimeFormat,
      setShowSessionTimer,
      setDefaultFeedMode,
      setAutoRefreshInterval,
      resetPreferences,
    ]
  );

  return (
    <SettingsContext.Provider value={value}>
      {children}
    </SettingsContext.Provider>
  );
}

export function useSettings(): SettingsContextValue {
  const ctx = useContext(SettingsContext);
  if (!ctx) {
    throw new Error('useSettings must be used inside SettingsProvider');
  }
  return ctx;
}
