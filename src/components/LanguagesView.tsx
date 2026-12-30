import { ArrowRight, Check } from 'lucide-react';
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
  const { preferences, setTargetLanguage, toggleDualLanguage } = useSettings();
  const { targetLanguage, dualLanguage } = preferences;

  const handleSelectLanguage = (lang: TargetLanguage) => {
    setTargetLanguage(lang);
  };

  return (
    <div data-testid="settings-languages-panel" className="space-y-5">
      {/* Dual-script toggle + return link */}
      <div className="flex flex-col gap-3 rounded-[4px] border border-[#DCD9D0] bg-white px-4 py-3.5 sm:flex-row sm:items-center sm:justify-between dark:border-[#232832] dark:bg-[#14171D]">
        <div className="flex items-center justify-between gap-4 sm:justify-start">
          <div>
            <p
              id="lang-dual-toggle-label"
              className="text-[13.5px] font-medium text-[#111315] dark:text-[#F3F4F6]"
            >
              Show Original Script Alongside Translation
            </p>
            <p className="text-[12px] text-[#4B525A] dark:text-[#9CA3AF]">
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

        <button
          type="button"
          onClick={onGoToFeed}
          className="inline-flex h-8 w-fit shrink-0 items-center gap-1.5 rounded-[4px] border border-[#DCD9D0] bg-[#FAF9F6] px-3 text-[12px] font-medium text-[#111315] transition-colors hover:border-[#2563EB] hover:text-[#2563EB] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2563EB] dark:border-[#2A303C] dark:bg-[#0C0E12] dark:text-[#F3F4F6] dark:hover:border-[#3B82F6] dark:hover:text-[#60A5FA]"
        >
          Back to Global Feed
          <ArrowRight aria-hidden="true" className="h-3.5 w-3.5" />
        </button>
      </div>

      {/* Editorial grid of 8 supported languages */}
      <div
        data-testid="languages-grid"
        className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4"
      >
        {LANGUAGE_OPTIONS.map((option) => {
          const isActive = option.value === targetLanguage;
          const preview = resolveArticleTranslation(sampleArticle, option.value);
          const isIndic =
            option.value === 'Telugu' || option.value === 'Hindi';

          return (
            <article
              key={option.value}
              data-testid={`language-card-${option.code}`}
              className={`flex h-full flex-col justify-between rounded-[4px] border bg-white p-4.5 transition-all duration-150 dark:bg-[#14171D] ${
                isActive
                  ? 'border-[#2563EB] ring-1 ring-[#2563EB]/20 dark:border-[#3B82F6]'
                  : 'border-[#DCD9D0] hover:border-[#BFC0BD] dark:border-[#232832] dark:hover:border-[#3A4252]'
              }`}
            >
              <div>
                <div className="mb-2.5 flex items-center justify-between gap-2">
                  <span
                    className={`inline-flex items-center rounded-[2px] border px-1.5 py-0.5 font-mono text-[10px] font-medium tracking-[0.05em] ${
                      isActive
                        ? 'border-[#2563EB]/40 bg-[#2563EB]/[0.08] text-[#2563EB] dark:border-[#3B82F6]/50 dark:bg-[#2563EB]/20 dark:text-[#60A5FA]'
                        : 'border-[#DCD9D0] bg-[#FAF9F6] text-[#4B525A] dark:border-[#2A303C] dark:bg-[#0C0E12] dark:text-[#9CA3AF]'
                    }`}
                  >
                    {option.code}
                  </span>

                  <span className="font-mono text-[10px] tracking-[0.03em] text-[#4B525A] dark:text-[#9CA3AF]">
                    {preview.isFallback ? 'Draft preview' : 'Sample ready'}
                  </span>
                </div>

                <h3 className="font-serif text-[1.35rem] font-medium leading-tight text-[#111315] dark:text-[#F3F4F6]">
                  {option.nativeLabel}
                </h3>
                <p className="mt-0.5 text-[12px] text-[#4B525A] dark:text-[#9CA3AF]">
                  {option.label}
                </p>

                {/* Live sample headline preview */}
                <div className="mt-3.5 border-t border-[#E6E4DF]/80 pt-3 dark:border-[#232832]">
                  <p className="mb-1 font-mono text-[9.5px] font-medium uppercase tracking-[0.06em] text-[#4B525A] dark:text-[#9CA3AF]">
                    Live Preview
                  </p>
                  <p
                    dir={preview.direction}
                    className={`line-clamp-3 font-serif text-[13.5px] text-[#2D333B] dark:text-[#CBD2DC] ${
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
                className={`mt-4 flex h-8.5 w-full items-center justify-center gap-1.5 rounded-[4px] border text-[12px] font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2563EB] ${
                  isActive
                    ? 'border-[#2563EB] bg-[#2563EB] text-white'
                    : 'border-[#DCD9D0] bg-[#FAF9F6] text-[#111315] hover:border-[#2563EB] hover:text-[#2563EB] dark:border-[#2A303C] dark:bg-[#0C0E12] dark:text-[#E5E7EB] dark:hover:border-[#3B82F6] dark:hover:text-[#60A5FA]'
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
    </div>
  );
}
