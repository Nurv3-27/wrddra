import { useState } from 'react';
import { RotateCcw } from 'lucide-react';
import { useSettings } from '../context/SettingsContext';
import type {
  AutoRefreshInterval,
  FeedDensityMode,
  FeedMode,
  FontSizeMode,
  ThemeMode,
  TimeFormatMode,
} from '../types/news';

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
      className="inline-flex w-full sm:w-auto items-center rounded-[4px] border border-[#E6E4DF] bg-[#FAF9F6] p-0.5 dark:border-[#232832] dark:bg-[#0C0E12]"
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
                ? 'border border-[#E6E4DF] bg-white text-[#111315] shadow-[0_1px_2px_rgba(17,19,21,0.06)] dark:border-[#343B49] dark:bg-[#1E232D] dark:text-[#F3F4F6]'
                : 'border border-transparent text-[#5B6168] hover:text-[#111315] dark:text-[#9CA3AF] dark:hover:text-[#F3F4F6]'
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
        <p className="mt-0.5 text-[12.5px] leading-relaxed text-[#5B6168] dark:text-[#9CA3AF]">
          {description}
        </p>
      </div>
      <div className="shrink-0">{control}</div>
    </div>
  );
}

export function SettingsView() {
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

  const handleReset = () => {
    resetPreferences();
    setResetNotice(true);
    window.setTimeout(() => setResetNotice(false), 3000);
  };

  return (
    <section
      aria-labelledby="settings-heading"
      className="animate-settle mx-auto max-w-4xl px-4 py-8 sm:px-6 sm:py-10 lg:px-8"
    >
      <div className="mb-8 border-b border-[#E6E4DF] pb-5 dark:border-[#232832]">
        <p className="font-mono text-[10.5px] font-medium uppercase tracking-[0.07em] text-[#2563EB] dark:text-[#60A5FA]">
          Local Preferences
        </p>
        <h1
          id="settings-heading"
          className="mt-1.5 font-serif text-3xl sm:text-[2.1rem] font-medium tracking-[-0.02em] text-[#111315] dark:text-[#F3F4F6]"
        >
          Settings &amp; Customization
        </h1>
        <p className="mt-1.5 text-[14px] leading-relaxed text-[#5B6168] dark:text-[#9CA3AF]">
          Changes apply immediately across the Global Feed, Reader Drawer, and
          Corner Clock, and persist locally in your browser.
        </p>
      </div>

      <div className="space-y-6">
        {/* Appearance */}
        <section
          aria-labelledby="appearance-section"
          className="rounded-[4px] border border-[#E6E4DF] bg-white px-5 py-5 sm:px-6 dark:border-[#232832] dark:bg-[#14171D]"
        >
          <h2
            id="appearance-section"
            className="border-b border-[#E6E4DF] pb-3 font-mono text-[10.5px] font-medium uppercase tracking-[0.07em] text-[#111315] dark:border-[#232832] dark:text-[#E5E7EB]"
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

        {/* Clock & Region */}
        <section
          aria-labelledby="clock-section"
          className="rounded-[4px] border border-[#E6E4DF] bg-white px-5 py-5 sm:px-6 dark:border-[#232832] dark:bg-[#14171D]"
        >
          <h2
            id="clock-section"
            className="border-b border-[#E6E4DF] pb-3 font-mono text-[10.5px] font-medium uppercase tracking-[0.07em] text-[#111315] dark:border-[#232832] dark:text-[#E5E7EB]"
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

        {/* Feed & Quantum Defaults */}
        <section
          aria-labelledby="defaults-section"
          className="rounded-[4px] border border-[#E6E4DF] bg-white px-5 py-5 sm:px-6 dark:border-[#232832] dark:bg-[#14171D]"
        >
          <h2
            id="defaults-section"
            className="border-b border-[#E6E4DF] pb-3 font-mono text-[10.5px] font-medium uppercase tracking-[0.07em] text-[#111315] dark:border-[#232832] dark:text-[#E5E7EB]"
          >
            Feed &amp; Quantum Defaults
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
              description="Mock polling preference reserved for the upcoming FastAPI backend sync."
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

            <SettingRow
              title="Backend SQL Sync Status"
              description="Preferences remain in browser localStorage until FastAPI + SQLite is wired."
              control={
                <span
                  data-testid="sql-sync-status"
                  className="inline-flex items-center rounded-[2px] border border-[#E6E4DF] bg-[#FAF9F6] px-2.5 py-1 font-mono text-[10.5px] font-medium text-[#5B6168] dark:border-[#232832] dark:bg-[#0C0E12] dark:text-[#9CA3AF]"
                >
                  Backend SQL Sync Status: Mock Mode
                </span>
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
                className="inline-flex h-9 items-center gap-1.5 rounded-[4px] border border-[#E6E4DF] bg-[#FAF9F6] px-3.5 text-[12.5px] font-medium text-[#111315] transition-colors hover:border-[#CFCBC2] hover:bg-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2563EB] dark:border-[#232832] dark:bg-[#0C0E12] dark:text-[#F3F4F6] dark:hover:border-[#343B49] dark:hover:bg-[#1E232D]"
              >
                <RotateCcw aria-hidden="true" className="h-3.5 w-3.5" />
                Reset All Preferences
              </button>
            </div>
          </div>
        </section>
      </div>
    </section>
  );
}
