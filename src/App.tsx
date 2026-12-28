/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useMemo, useState } from 'react';
import { ArrowUp, X } from 'lucide-react';
import { ArticleCard } from './components/ArticleCard';
import { ArticleDrawer } from './components/ArticleDrawer';
import { ControlBar } from './components/ControlBar';
import { LanguagesView } from './components/LanguagesView';
import { Navbar } from './components/Navbar';
import { QuantumPlaceholder } from './components/QuantumPlaceholder';
import { SettingsView } from './components/SettingsView';
import { useSettings } from './context/SettingsContext';
import { getArticles } from './data/mockArticles';
import type { Article, CountryChannel, FeedMode, NavTab } from './types/news';
import { getDiversitySummary, selectFeedArticles } from './utils/feed';

export default function App() {
  const {
    preferences,
    toggleTheme,
    setTargetLanguage,
    toggleDualLanguage,
  } = useSettings();

  const {
    theme,
    targetLanguage,
    pinnedLanguages,
    dualLanguage,
    fontSize,
    feedDensity,
    defaultFeedMode,
  } = preferences;

  const [activeTab, setActiveTab] = useState<NavTab>('feed');
  const [selectedCountry, setSelectedCountry] = useState<CountryChannel>('ALL');
  const [feedMode, setFeedMode] = useState<FeedMode>(() => defaultFeedMode);
  const [statusDismissed, setStatusDismissed] = useState<boolean>(false);
  const [readingArticle, setReadingArticle] = useState<Article | null>(null);

  const allArticles = useMemo(() => getArticles(), []);

  const handleFeedModeChange = (mode: FeedMode) => {
    setFeedMode(mode);
    if (mode === 'qaoa') {
      setStatusDismissed(false);
    }
  };

  const totalMatchingOutlet = useMemo(
    () =>
      selectedCountry === 'ALL'
        ? allArticles.length
        : allArticles.filter((a) => a.countryCode === selectedCountry).length,
    [allArticles, selectedCountry]
  );

  const visibleArticles = useMemo(
    () => selectFeedArticles(allArticles, selectedCountry, feedMode),
    [allArticles, selectedCountry, feedMode]
  );

  const activeChannelCount = useMemo(() => {
    if (selectedCountry !== 'ALL') return 1;
    return new Set(allArticles.map((a) => a.countryCode)).size;
  }, [allArticles, selectedCountry]);

  const diversitySummary = useMemo(
    () => getDiversitySummary(visibleArticles, totalMatchingOutlet),
    [visibleArticles, totalMatchingOutlet]
  );

  const feedAnimationKey = `${selectedCountry}-${targetLanguage}-${feedMode}`;
  const gridGapClass =
    feedDensity === 'compact' ? 'gap-3 md:gap-3.5' : 'gap-4 md:gap-5';

  return (
    <div
      id="top"
      className="flex min-h-screen flex-col bg-[#FAF9F6] text-[#111315] transition-colors duration-150 dark:bg-[#0C0E12] dark:text-[#F3F4F6]"
    >
      <Navbar
        activeTab={activeTab}
        onSelectTab={setActiveTab}
        theme={theme}
        onToggleTheme={toggleTheme}
        activeChannelCount={activeChannelCount}
        feedMode={feedMode}
      />

      <main className="flex-1">
        {activeTab === 'feed' && (
          <>
            <ControlBar
              selectedCountry={selectedCountry}
              onCountryChange={setSelectedCountry}
              targetLanguage={targetLanguage}
              pinnedLanguages={pinnedLanguages}
              onLanguageChange={setTargetLanguage}
              onOpenLanguagesTab={() => setActiveTab('languages')}
              dualLanguage={dualLanguage}
              onToggleDualLanguage={toggleDualLanguage}
              feedMode={feedMode}
              onFeedModeChange={handleFeedModeChange}
            />

            <div className="mx-auto max-w-6xl px-4 py-8 sm:px-6 sm:py-10 lg:px-8">
              {/* Edition heading */}
              <div className="mb-6 flex flex-wrap items-baseline justify-between gap-2 border-b border-[#E6E4DF] pb-4 dark:border-[#232832]">
                <h1 className="font-serif text-2xl sm:text-[1.95rem] font-medium tracking-[-0.02em] text-[#111315] dark:text-[#F3F4F6]">
                  {feedMode === 'qaoa'
                    ? 'QAOA Diversified Edition'
                    : 'Global Wire'}
                </h1>
                <p className="font-mono text-[11px] uppercase tracking-[0.04em] tabular-nums text-[#5B6168] dark:text-[#9CA3AF]">
                  {visibleArticles.length}{' '}
                  {visibleArticles.length === 1 ? 'STORY' : 'STORIES'} ·{' '}
                  {targetLanguage.toUpperCase()}
                </p>
              </div>

              {/* Slim dismissible QAOA status bar */}
              {feedMode === 'qaoa' && !statusDismissed && (
                <div
                  role="status"
                  data-testid="qaoa-status-bar"
                  className="animate-settle mb-6 flex items-center justify-between gap-3 rounded-[4px] border border-[#2563EB]/25 bg-[#2563EB]/[0.05] px-3.5 py-2.5 text-[13px] text-[#111315] dark:border-[#3B82F6]/35 dark:bg-[#2563EB]/10 dark:text-[#E5E7EB]"
                >
                  <p className="leading-snug">
                    <span className="font-mono text-[11px] font-medium uppercase tracking-[0.05em] text-[#2563EB] dark:text-[#60A5FA]">
                      QAOA QUBO
                    </span>{' '}
                    — Reduced redundant wire coverage across outlets:{' '}
                    <span className="font-medium tabular-nums">
                      {diversitySummary.selectedCount}
                    </span>{' '}
                    {diversitySummary.selectedCount === 1 ? 'story' : 'stories'}{' '}
                    from{' '}
                    <span className="font-medium tabular-nums">
                      {diversitySummary.uniqueCountries}
                    </span>{' '}
                    {diversitySummary.uniqueCountries === 1
                      ? 'country'
                      : 'countries'}{' '}
                    covering{' '}
                    <span className="font-medium tabular-nums">
                      {diversitySummary.uniqueClusters}
                    </span>{' '}
                    distinct{' '}
                    {diversitySummary.uniqueClusters === 1 ? 'topic' : 'topics'}.
                    {selectedCountry !== 'ALL' && (
                      <button
                        type="button"
                        onClick={() => setSelectedCountry('ALL')}
                        className="ml-2 font-medium text-[#2563EB] underline underline-offset-2 hover:text-[#1D4ED8] dark:text-[#60A5FA] dark:hover:text-[#93C5FD]"
                      >
                        Show all outlets
                      </button>
                    )}
                  </p>

                  <button
                    type="button"
                    onClick={() => setStatusDismissed(true)}
                    aria-label="Dismiss QAOA status bar"
                    className="flex h-7 w-7 shrink-0 items-center justify-center rounded-[3px] text-[#5B6168] transition-colors hover:bg-black/5 hover:text-[#111315] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2563EB] dark:text-[#9CA3AF] dark:hover:bg-white/10 dark:hover:text-[#F3F4F6]"
                  >
                    <X aria-hidden="true" className="h-3.5 w-3.5" />
                  </button>
                </div>
              )}

              {/* Lead 2-column split card + equal-height 2-column grid */}
              {visibleArticles.length > 0 ? (
                <div
                  key={feedAnimationKey}
                  data-testid="article-grid"
                  className={`animate-settle grid grid-cols-1 md:grid-cols-2 ${gridGapClass}`}
                >
                  {visibleArticles.map((article, index) => (
                    <ArticleCard
                      key={article.id}
                      article={article}
                      targetLanguage={targetLanguage}
                      dualLanguage={dualLanguage}
                      feedMode={feedMode}
                      isLead={index === 0}
                      fontSize={fontSize}
                      feedDensity={feedDensity}
                      onReadArticle={setReadingArticle}
                    />
                  ))}
                </div>
              ) : (
                <div className="rounded-[4px] border border-[#E6E4DF] bg-white px-6 py-14 text-center dark:border-[#232832] dark:bg-[#14171D]">
                  <p className="font-serif text-xl font-medium text-[#111315] dark:text-[#F3F4F6]">
                    No dispatches match this outlet filter.
                  </p>
                  <button
                    type="button"
                    onClick={() => setSelectedCountry('ALL')}
                    className="mt-4 rounded-[4px] border border-[#E6E4DF] bg-[#FAF9F6] px-4 py-2 text-sm font-medium text-[#111315] transition-colors hover:bg-white dark:border-[#232832] dark:bg-[#0C0E12] dark:text-[#F3F4F6]"
                  >
                    Reset to All Outlets
                  </button>
                </div>
              )}
            </div>
          </>
        )}

        {activeTab === 'languages' && (
          <LanguagesView
            sampleArticle={allArticles[0]}
            onGoToFeed={() => setActiveTab('feed')}
          />
        )}

        {activeTab === 'quantum' && (
          <QuantumPlaceholder onReturnToFeed={() => setActiveTab('feed')} />
        )}

        {activeTab === 'settings' && <SettingsView />}
      </main>

      {/* Editorial colophon footer */}
      <footer className="border-t border-[#E6E4DF] bg-white transition-colors duration-150 dark:border-[#232832] dark:bg-[#0C0E12]">
        <div className="mx-auto max-w-6xl px-4 py-8 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-6 md:grid-cols-[1.4fr_1fr_auto] md:items-start">
            <div>
              <span className="font-serif text-2xl font-medium tracking-[-0.03em] text-[#111315] dark:text-[#F3F4F6]">
                wrddra
              </span>
              <p className="mt-2 max-w-sm text-[13px] leading-relaxed text-[#5B6168] dark:text-[#9CA3AF]">
                Global wire translation interface designed for cross-border
                clarity and future Qiskit QAOA diversification.
              </p>
            </div>

            <div className="flex flex-col gap-1.5 text-[13px]">
              <span className="mb-1 font-mono text-[10px] font-medium uppercase tracking-[0.06em] text-[#5B6168] dark:text-[#8A929E]">
                Edition
              </span>
              <button
                type="button"
                onClick={() => setActiveTab('feed')}
                className="w-fit text-[#111315] transition-colors hover:text-[#2563EB] dark:text-[#D1D5DB] dark:hover:text-[#60A5FA]"
              >
                Global Feed
              </button>
              <button
                type="button"
                onClick={() => setActiveTab('languages')}
                className="w-fit text-[#111315] transition-colors hover:text-[#2563EB] dark:text-[#D1D5DB] dark:hover:text-[#60A5FA]"
              >
                Languages
              </button>
              <button
                type="button"
                onClick={() => setActiveTab('quantum')}
                className="w-fit text-[#111315] transition-colors hover:text-[#2563EB] dark:text-[#D1D5DB] dark:hover:text-[#60A5FA]"
              >
                Quantum Engine
              </button>
              <button
                type="button"
                onClick={() => setActiveTab('settings')}
                className="w-fit text-[#111315] transition-colors hover:text-[#2563EB] dark:text-[#D1D5DB] dark:hover:text-[#60A5FA]"
              >
                Settings
              </button>
            </div>

            <div className="flex md:justify-end">
              <button
                type="button"
                onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
                className="inline-flex items-center gap-1.5 rounded-[4px] border border-[#E6E4DF] bg-[#FAF9F6] px-3 py-1.5 font-mono text-[11px] font-medium text-[#111315] transition-colors hover:border-[#CFCBC2] hover:bg-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2563EB] dark:border-[#232832] dark:bg-[#14171D] dark:text-[#E5E7EB] dark:hover:border-[#343B49]"
              >
                <ArrowUp aria-hidden="true" className="h-3 w-3" />
                Back to top
              </button>
            </div>
          </div>

          <div className="mt-7 flex flex-wrap items-center justify-between gap-2 border-t border-[#E6E4DF]/80 pt-4 font-mono text-[10.5px] tracking-[0.03em] text-[#5B6168] dark:border-[#232832] dark:text-[#8A929E]">
            <span>{allArticles.length} MOCK DISPATCHES · 6 INTERNATIONAL OUTLETS</span>
            <span>PROTOTYPE · FASTAPI + QISKIT INTEGRATION PENDING</span>
          </div>
        </div>
      </footer>

      <ArticleDrawer
        article={readingArticle}
        targetLanguage={targetLanguage}
        onLanguageChange={setTargetLanguage}
        feedMode={feedMode}
        fontSize={fontSize}
        onClose={() => setReadingArticle(null)}
      />
    </div>
  );
}
