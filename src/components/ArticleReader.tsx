import { useEffect } from 'react';
import { X } from 'lucide-react';
import type { Article, FeedMode, TargetLanguage } from '../types/news';
import {
  formatLanguagePair,
  formatQaoaScore,
  resolveArticleTranslation,
} from '../utils/feed';

interface ArticleReaderProps {
  article: Article | null;
  targetLanguage: TargetLanguage;
  feedMode: FeedMode;
  onClose: () => void;
}

export function ArticleReader({
  article,
  targetLanguage,
  feedMode,
  onClose,
}: ArticleReaderProps) {
  useEffect(() => {
    if (!article) return;
    const handleKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onClose();
    };
    document.addEventListener('keydown', handleKey);
    document.body.style.overflow = 'hidden';
    return () => {
      document.removeEventListener('keydown', handleKey);
      document.body.style.overflow = '';
    };
  }, [article, onClose]);

  if (!article) return null;

  const translation = resolveArticleTranslation(article, targetLanguage);
  const languagePair = formatLanguagePair(
    article.originalLanguageCode,
    targetLanguage
  );

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#111315]/45 p-4 backdrop-blur-[2px] dark:bg-black/70"
      onClick={onClose}
      role="presentation"
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="reader-headline"
        onClick={(e) => e.stopPropagation()}
        className="animate-settle relative max-h-[88vh] w-full max-w-2xl overflow-y-auto rounded-[4px] border border-[#E6E4DF] bg-white p-6 shadow-[0_24px_60px_-16px_rgba(17,19,21,0.28)] sm:p-9 dark:border-[#2A303C] dark:bg-[#14171D] dark:shadow-[0_24px_60px_-16px_rgba(0,0,0,0.8)]"
      >
        <div className="mb-5 flex items-start justify-between gap-4 border-b border-[#E6E4DF] pb-4 dark:border-[#232832]">
          <div className="flex flex-wrap items-center gap-2 font-mono text-[11px] uppercase tracking-[0.04em]">
            <span className="font-medium text-[#111315] dark:text-[#F3F4F6]">
              {article.countryCode} · {article.outlet}
            </span>
            <span className="rounded-[2px] border border-[#E6E4DF] bg-[#FAF9F6] px-1.5 py-0.5 text-[10px] text-[#5B6168] dark:border-[#232832] dark:bg-[#0C0E12] dark:text-[#9CA3AF]">
              {article.category}
            </span>
            <span className="text-[#5B6168] dark:text-[#8A929E]">
              {languagePair}
            </span>
            {feedMode === 'qaoa' && (
              <span className="rounded-[2px] border border-[#2563EB]/30 bg-[#2563EB]/[0.06] px-1.5 py-0.5 text-[10px] font-medium tabular-nums text-[#2563EB] dark:border-[#3B82F6]/40 dark:bg-[#2563EB]/15 dark:text-[#60A5FA]">
                {formatQaoaScore(article.diversityContribution)}
              </span>
            )}
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close dispatch preview"
            className="flex h-8 w-8 shrink-0 items-center justify-center rounded-[4px] border border-[#E6E4DF] bg-[#FAF9F6] text-[#5B6168] transition-colors hover:border-[#CFCBC2] hover:text-[#111315] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2563EB] dark:border-[#232832] dark:bg-[#0C0E12] dark:text-[#9CA3AF] dark:hover:text-[#F3F4F6]"
          >
            <X aria-hidden="true" className="h-4 w-4" />
          </button>
        </div>

        <h2
          id="reader-headline"
          dir={translation.direction}
          className="font-serif text-[1.75rem] sm:text-[2.1rem] font-medium leading-[1.2] tracking-[-0.02em] text-[#111315] dark:text-[#F3F4F6]"
        >
          {translation.headline}
        </h2>

        <div
          className={`mt-4 rounded-[3px] border border-[#E6E4DF] bg-[#FAF9F6] px-3.5 py-3 dark:border-[#232832] dark:bg-[#0C0E12] ${
            article.originalDirection === 'rtl' ? 'text-right' : 'text-left'
          }`}
        >
          <p className="mb-1 font-mono text-[10px] font-medium uppercase tracking-[0.06em] text-[#5B6168] dark:text-[#8A929E]">
            Original Source Headline · {article.originalLanguageCode}
          </p>
          <p
            dir={article.originalDirection}
            lang={article.originalLanguageCode.toLowerCase()}
            className="text-[14.5px] leading-snug text-[#4B5158] dark:text-[#C0C6D0]"
          >
            {article.originalHeadline}
          </p>
        </div>

        <p
          dir={translation.direction}
          className="mt-5 text-[15.5px] leading-[1.7] text-[#374151] dark:text-[#C8CDD6]"
        >
          {translation.summary}
        </p>

        <div className="mt-7 border-t border-[#E6E4DF] pt-5 dark:border-[#232832]">
          <h3 className="mb-3 font-mono text-[10.5px] font-medium uppercase tracking-[0.07em] text-[#111315] dark:text-[#E5E7EB]">
            Cross-Border Context
          </h3>
          <ul className="divide-y divide-[#E6E4DF]/75 dark:divide-[#232832]">
            {article.crossBorderContext.map((point, idx) => (
              <li
                key={point}
                className="grid grid-cols-[22px_1fr] gap-2.5 py-2.5 text-[14px] leading-relaxed text-[#5B6168] first:pt-0 dark:text-[#A3AAB5]"
              >
                <span className="font-mono text-[11px] font-medium tabular-nums text-[#2563EB] pt-[2px] dark:text-[#60A5FA]">
                  0{idx + 1}
                </span>
                <span>{point}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="mt-7 flex flex-wrap items-center justify-between gap-2 border-t border-[#E6E4DF] pt-4 font-mono text-[10.5px] text-[#5B6168] dark:border-[#232832] dark:text-[#8A929E]">
          <span>Published {article.timestamp} · Mock wire summary</span>
          <span>Topic: {article.topicCluster.replace(/-/g, ' ')}</span>
        </div>
      </div>
    </div>
  );
}
