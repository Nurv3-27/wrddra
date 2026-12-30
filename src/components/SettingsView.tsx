import { useEffect, useState } from 'react';
import { RefreshCw, RotateCcw } from 'lucide-react';
import { useSettings } from '../context/SettingsContext';
import type {
  Article,
  AutoRefreshInterval,
  BackendHealthResponse,
  FeedDensityMode,
  FeedMode,
  FontSizeMode,
  SettingsSubTab,
  ThemeMode,
  TimeFormatMode,
} from '../types/news';
import { LanguagesView } from './LanguagesView';

interface SettingsViewProps {
  activeSubTab: SettingsSubTab;
  onSubTabChange: (subTab: SettingsSubTab) => void;
  sampleArticle: Article;
  onGoToFeed: () => void;
  apiUrl: string;
  backendHealth: BackendHealthResponse;
  isCheckingHealth: boolean;
  isSyncing: boolean;
  lastSyncMessage: string | null;
  mockArticleCount: number;
  lastSyncedAt: string | null;
  onSaveApiUrl: (url: string) => void;
  onTestConnection: (urlOverride?: string) => void;
  onTriggerSync: () => void;
}

const SETTINGS_SUB_TABS: { id: SettingsSubTab; label: string }[] = [
  { id: 'general', label: 'General' },
  { id: 'languages', label: 'Languages' },
  { id: 'sync', label: 'Feed & Sync' },
];

function SegmentedChoice<T extends string>({
  label,
  value,
  options,
  onChange,
}: {
  label: string;
  value: T;
  options: { value: T; label: string }[];
  onChange: (value: T) => void;
}) {
  return (
    <div
      role="group"
      aria-label={label}
      className="inline-flex w-full sm:w-auto items-center rounded-[4px] border border-[#DCD9D0] bg-[#FAF9F6] p-0.5 dark:border-[#2A303C] dark:bg-[#0C0E12]"
    >
      {options.map((opt) => {
        const active = opt.value === value;
        return (
          <button
            key={opt.value}
            type="button"
            aria-pressed={active}
            onClick={() => onChange(opt.value)}
            className={`flex-1 sm:flex-none rounded-[3px] px-3 py-1.5 text-[12px] font-medium whitespace-nowrap transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2563EB] ${
              active
                ? 'border border-[#DCD9D0] bg-white text-[#111315] shadow-[0_1px_2px_rgba(17,19,21,0.06)] dark:border-[#343B49] dark:bg-[#1E232D] dark:text-[#F3F4F6]'
                : 'border border-transparent text-[#4B525A] hover:text-[#111315] dark:text-[#9CA3AF] dark:hover:text-[#F3F4F6]'
            }`}
          >
            {opt.label}
          </button>
        );
      })}
    </div>
  );
}

function SettingRow({
  title,
  description,
  control,
}: {
  title: string;
  description: string;
  control: React.ReactNode;
}) {
  return (
    <div className="flex flex-col gap-3 py-4 sm:flex-row sm:items-center sm:justify-between sm:gap-6">
      <div className="min-w-0">
        <p className="text-[13.5px] font-medium text-[#111315] dark:text-[#F3F4F6]">
          {title}
        </p>
        <p className="mt-0.5 text-[12.5px] leading-relaxed text-[#4B525A] dark:text-[#9CA3AF]">
          {description}
        </p>
      </div>
      <div className="shrink-0">{control}</div>
    </div>
  );
}

export function SettingsView({
  activeSubTab,
  onSubTabChange,
  sampleArticle,
  onGoToFeed,
  apiUrl,
  backendHealth,
  isCheckingHealth,
  isSyncing,
  lastSyncMessage,
  mockArticleCount,
  lastSyncedAt,
  onSaveApiUrl,
  onTestConnection,
  onTriggerSync,
}: SettingsViewProps) {
  const {
    preferences,
    setTheme,
    setFontSize,
    setFeedDensity,
    setTimeFormat,
    setShowSessionTimer,
    setDefaultFeedMode,
    setAutoRefreshInterval,
    resetPreferences,
  } = useSettings();

  const [resetNotice, setResetNotice] = useState(false);
  const [urlDraft, setUrlDraft] = useState(apiUrl);

  useEffect(() => {
    setUrlDraft(apiUrl);
  }, [apiUrl]);

  const handleReset = () => {
    resetPreferences();
    setResetNotice(true);
    window.setTimeout(() => setResetNotice(false), 3000);
  };

  const handleSaveAndTest = (e: React.FormEvent) => {
    e.preventDefault();
    onSaveApiUrl(urlDraft);
    onTestConnection(urlDraft);
  };

  const isConnected = backendHealth.status === 'connected';
  const containerMaxWidth =
    activeSubTab === 'languages' ? 'max-w-6xl' : 'max-w-4xl';

  return (
    <section
      aria-labelledby="settings-heading"
      className={`animate-settle mx-auto ${containerMaxWidth} px-4 py-6 sm:px-6 sm:py-8 lg:px-8`}
    >
      <div className="mb-5">
        <p className="font-mono text-[10.5px] font-medium uppercase tracking-[0.07em] text-[#2563EB] dark:text-[#60A5FA]">
          Local Preferences
        </p>
        <h1
          id="settings-heading"
          className="mt-1 font-serif text-3xl sm:text-[2.05rem] font-medium tracking-[-0.02em] text-[#111315] dark:text-[#F3F4F6]"
        >
          Settings
        </h1>
        <p className="mt-1 text-[13.5px] leading-relaxed text-[#4B525A] dark:text-[#9CA3AF]">
          Customize reading appearance, target edition language, clock format,
          and FastAPI backend sync. Changes save locally in your browser.
        </p>
      </div>

      {/* Internal horizontal sub-tab bar */}
      <div
        role="tablist"
        aria-label="Settings sections"
        className="mb-6 flex items-center gap-1 border-b border-[#DCD9D0] dark:border-[#232832]"
      >
        {SETTINGS_SUB_TABS.map((tab) => {
          const isActive = activeSubTab === tab.id;
          return (
            <button
              key={tab.id}
              type="button"
              role="tab"
              data-testid={`settings-subtab-${tab.id}`}
              aria-selected={isActive}
              onClick={() => onSubTabChange(tab.id)}
              className={`relative px-3.5 py-2.5 text-[13px] font-medium whitespace-nowrap transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2563EB] focus-visible:ring-inset ${
                isActive
                  ? 'text-[#111315] dark:text-[#F3F4F6]'
                  : 'text-[#4B525A] hover:text-[#111315] dark:text-[#9CA3AF] dark:hover:text-[#F3F4F6]'
              }`}
            >
              {tab.label}
              {isActive && (
                <span
                  aria-hidden="true"
                  className="absolute inset-x-0 bottom-[-1px] h-[2px] bg-[#2563EB]"
                />
              )}
            </button>
          );
        })}
      </div>

      {/* General sub-tab */}
      {activeSubTab === 'general' && (
        <div
          data-testid="settings-general-panel"
          className="animate-settle space-y-5"
        >
          {/* Appearance */}
          <section
            aria-labelledby="appearance-section"
            className="rounded-[4px] border border-[#DCD9D0] bg-white px-5 py-4.5 sm:px-6 dark:border-[#232832] dark:bg-[#14171D]"
          >
            <h2
              id="appearance-section"
              className="border-b border-[#E6E4DF] pb-2.5 font-mono text-[10.5px] font-medium uppercase tracking-[0.07em] text-[#111315] dark:border-[#232832] dark:text-[#E5E7EB]"
            >
              Appearance
            </h2>

            <div className="divide-y divide-[#E6E4DF]/75 dark:divide-[#232832]">
              <SettingRow
                title="Color Theme"
                description="Switch between warm paper light mode and deep obsidian dark mode."
                control={
                  <SegmentedChoice<ThemeMode>
                    label="Color theme"
                    value={preferences.theme}
                    onChange={setTheme}
                    options={[
                      { value: 'light', label: 'Light' },
                      { value: 'dark', label: 'Dark' },
                    ]}
                  />
                }
              />

              <SettingRow
                title="Reading Font Size"
                description="Adjusts headline and body scale on feed cards and inside the article drawer."
                control={
                  <SegmentedChoice<FontSizeMode>
                    label="Reading font size"
                    value={preferences.fontSize}
                    onChange={setFontSize}
                    options={[
                      { value: 'compact', label: 'Compact' },
                      { value: 'standard', label: 'Standard' },
                      { value: 'large', label: 'Large' },
                    ]}
                  />
                }
              />

              <SettingRow
                title="Feed Density"
                description="Controls spacing and card padding across the Global Feed grid."
                control={
                  <SegmentedChoice<FeedDensityMode>
                    label="Feed density"
                    value={preferences.feedDensity}
                    onChange={setFeedDensity}
                    options={[
                      { value: 'comfortable', label: 'Comfortable' },
                      { value: 'compact', label: 'Compact' },
                    ]}
                  />
                }
              />
            </div>
          </section>

          {/* Clock & Session Timer */}
          <section
            aria-labelledby="clock-section"
            className="rounded-[4px] border border-[#DCD9D0] bg-white px-5 py-4.5 sm:px-6 dark:border-[#232832] dark:bg-[#14171D]"
          >
            <h2
              id="clock-section"
              className="border-b border-[#E6E4DF] pb-2.5 font-mono text-[10.5px] font-medium uppercase tracking-[0.07em] text-[#111315] dark:border-[#232832] dark:text-[#E5E7EB]"
            >
              Clock &amp; Region
            </h2>

            <div className="divide-y divide-[#E6E4DF]/75 dark:divide-[#232832]">
              <SettingRow
                title="Time Format"
                description="Choose 12-hour or 24-hour display for the live utility-strip clock."
                control={
                  <SegmentedChoice<TimeFormatMode>
                    label="Clock time format"
                    value={preferences.timeFormat}
                    onChange={setTimeFormat}
                    options={[
                      { value: '12h', label: '12-Hour' },
                      { value: '24h', label: '24-Hour' },
                    ]}
                  />
                }
              />

              <SettingRow
                title="Show Active App Session Timer"
                description="Displays elapsed reading time (e.g., 04m 12s) next to your local clock."
                control={
                  <button
                    type="button"
                    role="switch"
                    aria-checked={preferences.showSessionTimer}
                    aria-label="Show active app session timer"
                    onClick={() =>
                      setShowSessionTimer(!preferences.showSessionTimer)
                    }
                    className={`relative inline-flex h-5 w-9 shrink-0 cursor-pointer items-center rounded-full border transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2563EB] focus-visible:ring-offset-2 focus-visible:ring-offset-white dark:focus-visible:ring-offset-[#14171D] ${
                      preferences.showSessionTimer
                        ? 'border-[#2563EB] bg-[#2563EB]'
                        : 'border-[#CFCBC2] bg-[#E6E4DF] dark:border-[#343B49] dark:bg-[#232832]'
                    }`}
                  >
                    <span
                      aria-hidden="true"
                      className={`inline-block h-3.5 w-3.5 rounded-full bg-white shadow-[0_1px_2px_rgba(0,0,0,0.12)] transition-transform duration-150 ${
                        preferences.showSessionTimer
                          ? 'translate-x-[18px]'
                          : 'translate-x-[2px]'
                      }`}
                    />
                  </button>
                }
              />
            </div>
          </section>
        </div>
      )}

      {/* Languages sub-tab */}
      {activeSubTab === 'languages' && (
        <div className="animate-settle">
          <LanguagesView
            sampleArticle={sampleArticle}
            onGoToFeed={onGoToFeed}
          />
        </div>
      )}

      {/* Feed & Sync sub-tab */}
      {activeSubTab === 'sync' && (
        <div
          data-testid="settings-sync-panel"
          className="animate-settle space-y-5"
        >
          {/* FastAPI Backend Connection */}
          <section
            aria-labelledby="backend-connection-section"
            className="rounded-[4px] border border-[#DCD9D0] bg-white px-5 py-4.5 sm:px-6 dark:border-[#232832] dark:bg-[#14171D]"
          >
            <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#E6E4DF] pb-3 dark:border-[#232832]">
              <h2
                id="backend-connection-section"
                className="font-mono text-[10.5px] font-medium uppercase tracking-[0.07em] text-[#111315] dark:text-[#E5E7EB]"
              >
                Backend Connection
              </h2>

              <span
                data-testid="sql-sync-status"
                className={`inline-flex items-center gap-1.5 rounded-[2px] border px-2.5 py-0.5 font-mono text-[10.5px] font-medium ${
                  isConnected
                    ? 'border-emerald-600/30 bg-emerald-50 text-emerald-800 dark:border-emerald-500/40 dark:bg-emerald-500/15 dark:text-emerald-300'
                    : 'border-[#DCD9D0] bg-[#FAF9F6] text-[#4B525A] dark:border-[#2A303C] dark:bg-[#0C0E12] dark:text-[#9CA3AF]'
                }`}
              >
                <span
                  aria-hidden="true"
                  className={`h-1.5 w-1.5 rounded-full ${
                    isConnected
                      ? 'bg-emerald-600 dark:bg-emerald-400'
                      : 'bg-[#6B7280]'
                  }`}
                />
                {isConnected
                  ? 'Connected: FastAPI + SQLite'
                  : backendHealth.status === 'unreachable'
                    ? 'Unreachable · Mock Fallback'
                    : 'Mock Fallback Mode'}
              </span>
            </div>

            <div className="divide-y divide-[#E6E4DF]/75 dark:divide-[#232832]">
              <form
                onSubmit={handleSaveAndTest}
                className="flex flex-col gap-3 py-4"
              >
                <div>
                  <label
                    htmlFor="backend-api-url"
                    className="text-[13.5px] font-medium text-[#111315] dark:text-[#F3F4F6]"
                  >
                    FastAPI Backend URL
                  </label>
                  <p className="mt-0.5 text-[12.5px] leading-relaxed text-[#4B525A] dark:text-[#9CA3AF]">
                    Optional custom base URL (overrides{' '}
                    <code className="font-mono text-[11px]">VITE_API_URL</code>
                    ). Leaves previews working offline with mock articles when
                    blank or unreachable.
                  </p>
                </div>

                <div className="flex flex-col gap-2 sm:flex-row sm:items-center">
                  <input
                    id="backend-api-url"
                    type="text"
                    value={urlDraft}
                    onChange={(e) => setUrlDraft(e.target.value)}
                    placeholder="http://localhost:8000"
                    spellCheck={false}
                    className="h-9 w-full sm:flex-1 rounded-[4px] border border-[#DCD9D0] bg-[#FAF9F6] px-3 font-mono text-[12px] text-[#111315] placeholder:text-[#6B7280] focus:border-[#2563EB] focus:outline-none focus:ring-2 focus:ring-[#2563EB]/20 dark:border-[#2A303C] dark:bg-[#0C0E12] dark:text-[#F3F4F6] dark:placeholder:text-[#6B7280]"
                  />

                  <div className="flex items-center gap-2">
                    <button
                      type="submit"
                      data-testid="test-connection-btn"
                      disabled={isCheckingHealth}
                      className="inline-flex h-9 items-center justify-center rounded-[4px] border border-[#2563EB] bg-[#2563EB] px-3.5 text-[12px] font-medium text-white whitespace-nowrap transition-colors hover:bg-[#1D4ED8] disabled:opacity-60 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2563EB]"
                    >
                      {isCheckingHealth ? 'Checking...' : 'Test Connection'}
                    </button>

                    {urlDraft && (
                      <button
                        type="button"
                        onClick={() => {
                          setUrlDraft('');
                          onSaveApiUrl('');
                          onTestConnection('');
                        }}
                        className="inline-flex h-9 items-center justify-center rounded-[4px] border border-[#DCD9D0] bg-[#FAF9F6] px-3 text-[12px] font-medium text-[#4B525A] transition-colors hover:border-[#BFC0BD] hover:text-[#111315] dark:border-[#2A303C] dark:bg-[#0C0E12] dark:text-[#9CA3AF] dark:hover:text-[#F3F4F6]"
                      >
                        Clear
                      </button>
                    )}
                  </div>
                </div>

                <p className="font-mono text-[11px] text-[#4B525A] dark:text-[#9CA3AF]">
                  {backendHealth.message}
                </p>
              </form>

              {/* SQLite article count & last-synced readout */}
              <div
                data-testid="sqlite-readout"
                className="grid grid-cols-1 gap-3 py-3.5 sm:grid-cols-3"
              >
                <div className="rounded-[3px] border border-[#E6E4DF] bg-[#FAF9F6] px-3 py-2 dark:border-[#232832] dark:bg-[#0C0E12]">
                  <p className="font-mono text-[9.5px] font-medium uppercase tracking-[0.06em] text-[#4B525A] dark:text-[#9CA3AF]">
                    SQLite Articles
                  </p>
                  <p className="mt-0.5 font-mono text-[13px] font-semibold tabular-nums text-[#111315] dark:text-[#F3F4F6]">
                    {isConnected
                      ? backendHealth.articleCount !== undefined
                        ? backendHealth.articleCount
                        : 'Live'
                      : `${mockArticleCount} (mock)`}
                  </p>
                </div>

                <div className="rounded-[3px] border border-[#E6E4DF] bg-[#FAF9F6] px-3 py-2 dark:border-[#232832] dark:bg-[#0C0E12]">
                  <p className="font-mono text-[9.5px] font-medium uppercase tracking-[0.06em] text-[#4B525A] dark:text-[#9CA3AF]">
                    Last Synced
                  </p>
                  <p className="mt-0.5 font-mono text-[13px] font-medium tabular-nums text-[#111315] dark:text-[#F3F4F6]">
                    {(() => {
                      const raw = lastSyncedAt ?? backendHealth.lastSyncedAt;
                      if (!raw) return 'Not synced';
                      const parsed = Date.parse(raw);
                      if (Number.isNaN(parsed)) return raw;
                      return new Date(parsed).toLocaleTimeString('en-US', {
                        hour: '2-digit',
                        minute: '2-digit',
                        second: '2-digit',
                      });
                    })()}
                  </p>
                </div>

                <div className="rounded-[3px] border border-[#E6E4DF] bg-[#FAF9F6] px-3 py-2 dark:border-[#232832] dark:bg-[#0C0E12]">
                  <p className="font-mono text-[9.5px] font-medium uppercase tracking-[0.06em] text-[#4B525A] dark:text-[#9CA3AF]">
                    Active Source
                  </p>
                  <p className="mt-0.5 font-mono text-[13px] font-medium text-[#111315] dark:text-[#F3F4F6]">
                    {isConnected
                      ? `FastAPI + ${backendHealth.database ?? 'SQLite'}`
                      : 'Local Mock'}
                  </p>
                </div>
              </div>

              <SettingRow
                title="Seed & Sync Wire Feed"
                description="Calls POST /api/sync/seed on the configured FastAPI backend and refreshes the Global Feed."
                control={
                  <button
                    type="button"
                    data-testid="sync-feed-btn"
                    disabled={isSyncing}
                    onClick={onTriggerSync}
                    className="inline-flex h-9 items-center gap-1.5 rounded-[4px] border border-[#DCD9D0] bg-[#FAF9F6] px-3.5 text-[12.5px] font-medium text-[#111315] transition-colors hover:border-[#2563EB] hover:text-[#2563EB] disabled:opacity-60 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2563EB] dark:border-[#2A303C] dark:bg-[#0C0E12] dark:text-[#F3F4F6] dark:hover:border-[#3B82F6] dark:hover:text-[#60A5FA]"
                  >
                    <RefreshCw
                      aria-hidden="true"
                      className={`h-3.5 w-3.5 ${isSyncing ? 'animate-spin' : ''}`}
                    />
                    {isSyncing ? 'Syncing...' : 'Sync Feed Now'}
                  </button>
                }
              />

              {lastSyncMessage && (
                <div className="py-3">
                  <p
                    role="status"
                    data-testid="sync-status-message"
                    className="font-mono text-[11px] text-[#2563EB] dark:text-[#60A5FA]"
                  >
                    {lastSyncMessage}
                  </p>
                </div>
              )}
            </div>
          </section>

          {/* Feed Defaults */}
          <section
            aria-labelledby="defaults-section"
            className="rounded-[4px] border border-[#DCD9D0] bg-white px-5 py-4.5 sm:px-6 dark:border-[#232832] dark:bg-[#14171D]"
          >
            <h2
              id="defaults-section"
              className="border-b border-[#E6E4DF] pb-2.5 font-mono text-[10.5px] font-medium uppercase tracking-[0.07em] text-[#111315] dark:border-[#232832] dark:text-[#E5E7EB]"
            >
              Feed Defaults
            </h2>

            <div className="divide-y divide-[#E6E4DF]/75 dark:divide-[#232832]">
              <SettingRow
                title="Default Feed Mode"
                description="Initial ordering mode used whenever wrddra loads."
                control={
                  <SegmentedChoice<FeedMode>
                    label="Default feed mode"
                    value={preferences.defaultFeedMode}
                    onChange={setDefaultFeedMode}
                    options={[
                      { value: 'standard', label: 'Standard' },
                      { value: 'qaoa', label: 'QAOA Diversified' },
                    ]}
                  />
                }
              />

              <SettingRow
                title="Auto-Refresh Interval"
                description="Polling interval preference used when connected to FastAPI."
                control={
                  <SegmentedChoice<AutoRefreshInterval>
                    label="Auto-refresh interval"
                    value={preferences.autoRefreshInterval}
                    onChange={setAutoRefreshInterval}
                    options={[
                      { value: 'manual', label: 'Manual' },
                      { value: '5m', label: '5m' },
                      { value: '15m', label: '15m' },
                      { value: '30m', label: '30m' },
                    ]}
                  />
                }
              />

              <div className="flex flex-wrap items-center justify-between gap-3 pt-5">
                <div className="min-h-[20px]">
                  {resetNotice && (
                    <p
                      role="status"
                      className="font-mono text-[11px] font-medium text-[#2563EB] dark:text-[#60A5FA]"
                    >
                      Preferences reset to defaults
                    </p>
                  )}
                </div>

                <button
                  type="button"
                  onClick={handleReset}
                  className="inline-flex h-9 items-center gap-1.5 rounded-[4px] border border-[#DCD9D0] bg-[#FAF9F6] px-3.5 text-[12.5px] font-medium text-[#111315] transition-colors hover:border-[#BFC0BD] hover:bg-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2563EB] dark:border-[#2A303C] dark:bg-[#0C0E12] dark:text-[#F3F4F6] dark:hover:border-[#3A4252] dark:hover:bg-[#1E232D]"
                >
                  <RotateCcw aria-hidden="true" className="h-3.5 w-3.5" />
                  Reset All Preferences
                </button>
              </div>
            </div>
          </section>
        </div>
      )}
    </section>
  );
}
