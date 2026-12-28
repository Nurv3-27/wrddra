import { ArrowRight, Check, Pin } from 'lucide-react';
import { useSettings } from '../context/SettingsContext';
import { LANGUAGE_OPTIONS } from '../data/mockArticles';
import type { Article, TargetLanguage } from '../types/news';
import { resolveArticleTranslation } from '../utils/feed';

interface LanguagesViewProps {
  sampleArticle: Article;
  onGoToFeed: () => void;
}

export function LanguagesView({
  sampleArticle,
  onGoToFeed,
}: LanguagesViewProps) {
  const {
    preferences,
    setTargetLanguage,
    togglePinned,
    toggleDualLanguage,
    maxPinnedLanguages,
  } = useSettings();

  const { targetLanguage, pinnedLanguages, dualLanguage } = preferences;
  const pinCapReached = pinnedLanguages.length >= maxPinnedLanguages;

  const handleSelectLanguage = (lang: TargetLanguage) => {
    setTargetLanguage(lang);
  };

  return (
    <section
      aria-labelledby="languages-heading"
      className="animate-settle mx-auto max-w-6xl px-4 py-8 sm:px-6 sm:py-10 lg:px-8"
    >
      {/* Header row */}
      <div className="mb-6 flex flex-col gap-4 border-b border-[#E6E4DF] pb-5 md:flex-row md:items-end md:justify-between dark:border-[#232832]">
        <div>
          <p className="font-mono text-[10.5px] font-medium uppercase tracking-[0.07em] text-[#2563EB] dark:text-[#60A5FA]">
            Translation Workspace
          </p>
          <h1
            id="languages-heading"
            className="mt-1.5 font-serif text-3xl sm:text-[2.1rem] font-medium tracking-[-0.02em] text-[#111315] dark:text-[#F3F4F6]"
          >
            Languages
          </h1>
          <p className="mt-1.5 max-w-2xl text-[14px] leading-relaxed text-[#5B6168] dark:text-[#9CA3AF]">
            Choose the target edition language for wrddra and pin up to{' '}
            {maxPinnedLanguages} quick-switch languages for the Global Feed
            control bar.
          </p>
        </div>

        <button
          type="button"
          onClick={onGoToFeed}
          className="inline-flex h-9 w-fit items-center gap-1.5 rounded-[4px] border border-[#E6E4DF] bg-white px-3.5 text-[12.5px] font-medium text-[#111315] transition-colors hover:border-[#2563EB] hover:text-[#2563EB] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2563EB] dark:border-[#232832] dark:bg-[#14171D] dark:text-[#F3F4F6] dark:hover:border-[#3B82F6] dark:hover:text-[#60A5FA]"
        >
          Return to Global Feed
          <ArrowRight aria-hidden="true" className="h-3.5 w-3.5" />
        </button>
      </div>

      {/* Inline controls strip: original script toggle + pinned summary */}
      <div className="mb-6 flex flex-col gap-3 rounded-[4px] border border-[#E6E4DF] bg-white px-4 py-3.5 sm:flex-row sm:items-center sm:justify-between dark:border-[#232832] dark:bg-[#14171D]">
        <div className="flex items-center justify-between gap-3 sm:justify-start">
          <div>
            <p
              id="lang-dual-toggle-label"
              className="text-[13.5px] font-medium text-[#111315] dark:text-[#F3F4F6]"
            >
              Show Original Script Alongside Translation
            </p>
            <p className="text-[12px] text-[#5B6168] dark:text-[#9CA3AF]">
              Displays source-language headlines in their native script on feed
              cards.
            </p>
          </div>
          <button
            type="button"
            role="switch"
            aria-checked={dualLanguage}
            aria-labelledby="lang-dual-toggle-label"
            onClick={toggleDualLanguage}
            className={`relative inline-flex h-5 w-9 shrink-0 cursor-pointer items-center rounded-full border transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2563EB] focus-visible:ring-offset-2 focus-visible:ring-offset-white dark:focus-visible:ring-offset-[#14171D] ${
              dualLanguage
                ? 'border-[#2563EB] bg-[#2563EB]'
                : 'border-[#CFCBC2] bg-[#E6E4DF] dark:border-[#343B49] dark:bg-[#232832]'
            }`}
          >
            <span
              aria-hidden="true"
              className={`inline-block h-3.5 w-3.5 rounded-full bg-white shadow-[0_1px_2px_rgba(0,0,0,0.12)] transition-transform duration-150 ${
                dualLanguage ? 'translate-x-[18px]' : 'translate-x-[2px]'
              }`}
            />
          </button>
        </div>

        <div className="flex flex-wrap items-center gap-2 border-t border-[#E6E4DF]/75 pt-3 sm:border-t-0 sm:pt-0 dark:border-[#232832]">
          <span className="font-mono text-[10.5px] uppercase tracking-[0.05em] text-[#5B6168] dark:text-[#9CA3AF]">
            Pinned ({pinnedLanguages.length}/{maxPinnedLanguages}):
          </span>
          {pinnedLanguages.map((lang) => (
            <span
              key={lang}
              className="rounded-[2px] border border-[#2563EB]/30 bg-[#2563EB]/[0.06] px-2 py-0.5 font-mono text-[10.5px] font-medium text-[#2563EB] dark:border-[#3B82F6]/40 dark:bg-[#2563EB]/15 dark:text-[#60A5FA]"
            >
              {lang}
            </span>
          ))}
        </div>
      </div>

      {/* Editorial grid of 8 supported languages */}
      <div
        data-testid="languages-grid"
        className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4"
      >
        {LANGUAGE_OPTIONS.map((option) => {
          const isActive = option.value === targetLanguage;
          const isPinned = pinnedLanguages.includes(option.value);
          const disablePin = !isPinned && pinCapReached;
          const preview = resolveArticleTranslation(sampleArticle, option.value);
          const isIndic =
            option.value === 'Telugu' || option.value === 'Hindi';

          return (
            <article
              key={option.value}
              data-testid={`language-card-${option.code}`}
              className={`flex h-full flex-col justify-between rounded-[4px] border bg-white p-5 transition-all duration-150 dark:bg-[#14171D] ${
                isActive
                  ? 'border-[#2563EB] ring-1 ring-[#2563EB]/20 dark:border-[#3B82F6]'
                  : 'border-[#E6E4DF] hover:border-[#CFCBC2] dark:border-[#232832] dark:hover:border-[#343B49]'
              }`}
            >
              <div>
                <div className="mb-3 flex items-start justify-between gap-2">
                  <span
                    className={`inline-flex items-center rounded-[2px] border px-1.5 py-0.5 font-mono text-[10px] font-medium tracking-[0.05em] ${
                      isActive
                        ? 'border-[#2563EB]/40 bg-[#2563EB]/[0.08] text-[#2563EB] dark:border-[#3B82F6]/50 dark:bg-[#2563EB]/20 dark:text-[#60A5FA]'
                        : 'border-[#E6E4DF] bg-[#FAF9F6] text-[#5B6168] dark:border-[#232832] dark:bg-[#0C0E12] dark:text-[#9CA3AF]'
                    }`}
                  >
                    {option.code}
                  </span>

                  <button
                    type="button"
                    disabled={disablePin}
                    onClick={() => togglePinned(option.value)}
                    aria-pressed={isPinned}
                    aria-label={
                      isPinned
                        ? `Unpin ${option.label}`
                        : `Pin ${option.label} to quick-switch`
                    }
                    title={
                      disablePin
                        ? `Maximum ${maxPinnedLanguages} pinned languages`
                        : isPinned
                          ? `Unpin ${option.label}`
                          : `Pin ${option.label}`
                    }
                    className={`inline-flex h-7 items-center gap-1 rounded-[3px] border px-2 font-mono text-[10px] font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2563EB] ${
                      isPinned
                        ? 'border-[#2563EB]/30 bg-[#2563EB]/[0.07] text-[#2563EB] hover:bg-[#2563EB]/[0.12] dark:border-[#3B82F6]/40 dark:bg-[#2563EB]/15 dark:text-[#60A5FA]'
                        : disablePin
                          ? 'cursor-not-allowed border-[#E6E4DF] bg-[#FAF9F6] text-[#9CA3AF] opacity-60 dark:border-[#232832] dark:bg-[#0C0E12]'
                          : 'border-[#E6E4DF] bg-[#FAF9F6] text-[#5B6168] hover:border-[#CFCBC2] hover:text-[#111315] dark:border-[#232832] dark:bg-[#0C0E12] dark:text-[#9CA3AF] dark:hover:text-[#F3F4F6]'
                    }`}
                  >
                    <Pin aria-hidden="true" className="h-3 w-3" />
                    {isPinned ? 'Pinned' : 'Pin'}
                  </button>
                </div>

                <h2 className="font-serif text-[1.4rem] font-medium leading-tight text-[#111315] dark:text-[#F3F4F6]">
                  {option.nativeLabel}
                </h2>
                <p className="mt-0.5 text-[12px] text-[#5B6168] dark:text-[#9CA3AF]">
                  {option.label} ·{' '}
                  {preview.isFallback ? 'Draft preview' : 'Sample ready'}
                </p>

                {/* Live sample headline preview */}
                <div className="mt-4 border-t border-[#E6E4DF]/80 pt-3 dark:border-[#232832]">
                  <p className="mb-1 font-mono text-[9.5px] uppercase tracking-[0.06em] text-[#5B6168] dark:text-[#8A929E]">
                    Live Preview
                  </p>
                  <p
                    dir={preview.direction}
                    className={`line-clamp-3 font-serif text-[13.5px] text-[#374151] dark:text-[#CBD2DC] ${
                      isIndic ? 'leading-[1.45]' : 'leading-[1.35]'
                    }`}
                  >
                    {preview.headline}
                  </p>
                </div>
              </div>

              <button
                type="button"
                onClick={() => handleSelectLanguage(option.value)}
                className={`mt-5 flex h-9 w-full items-center justify-center gap-1.5 rounded-[4px] border text-[12.5px] font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2563EB] ${
                  isActive
                    ? 'border-[#2563EB] bg-[#2563EB] text-white'
                    : 'border-[#E6E4DF] bg-[#FAF9F6] text-[#111315] hover:border-[#2563EB] hover:text-[#2563EB] dark:border-[#232832] dark:bg-[#0C0E12] dark:text-[#E5E7EB] dark:hover:border-[#3B82F6] dark:hover:text-[#60A5FA]'
                }`}
              >
                {isActive ? (
                  <>
                    <Check aria-hidden="true" className="h-3.5 w-3.5" />
                    Active Target
                  </>
                ) : (
                  `Set ${option.label}`
                )}
              </button>
            </article>
          );
        })}
      </div>
    </section>
  );
}
