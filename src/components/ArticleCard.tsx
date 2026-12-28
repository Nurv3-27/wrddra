import { ArrowRight } from 'lucide-react';
import type {
  Article,
  FeedDensityMode,
  FeedMode,
  FontSizeMode,
  TargetLanguage,
} from '../types/news';
import {
  formatLanguagePair,
  formatQaoaScore,
  resolveArticleTranslation,
} from '../utils/feed';

interface ArticleCardProps {
  article: Article;
  targetLanguage: TargetLanguage;
  dualLanguage: boolean;
  feedMode: FeedMode;
  isLead?: boolean;
  fontSize?: FontSizeMode;
  feedDensity?: FeedDensityMode;
  onReadArticle: (article: Article) => void;
}

export function ArticleCard({
  article,
  targetLanguage,
  dualLanguage,
  feedMode,
  isLead = false,
  fontSize = 'standard',
  feedDensity = 'comfortable',
  onReadArticle,
}: ArticleCardProps) {
  const isCompactDensity = feedDensity === 'compact';

  const leadHeadlineSize =
    fontSize === 'compact'
      ? 'text-[1.6rem] sm:text-[1.9rem] lg:text-[2.05rem]'
      : fontSize === 'large'
        ? 'text-[2.05rem] sm:text-[2.5rem] lg:text-[2.75rem]'
        : 'text-[1.85rem] sm:text-[2.25rem] lg:text-[2.45rem]';

  const cardHeadlineSize =
    fontSize === 'compact'
      ? 'text-[1.28rem] sm:text-[1.4rem]'
      : fontSize === 'large'
        ? 'text-[1.62rem] sm:text-[1.8rem]'
        : 'text-[1.45rem] sm:text-[1.6rem]';

  const leadSummarySize =
    fontSize === 'compact'
      ? 'text-[13.5px]'
      : fontSize === 'large'
        ? 'text-[16.5px]'
        : 'text-[15px]';

  const cardSummarySize =
    fontSize === 'compact'
      ? 'text-[13px]'
      : fontSize === 'large'
        ? 'text-[15.5px]'
        : 'text-[14px]';

  const dualTextSize =
    fontSize === 'compact'
      ? isLead
        ? 'text-[13px]'
        : 'text-[12px]'
      : fontSize === 'large'
        ? isLead
          ? 'text-[15.5px]'
          : 'text-[14.5px]'
        : isLead
          ? 'text-[14px]'
          : 'text-[13px]';

  const leadPadding = isCompactDensity ? 'p-4 sm:p-5' : 'p-6 sm:p-8';
  const cardPadding = isCompactDensity ? 'p-4' : 'p-6';
  const footerMargin = isCompactDensity ? 'mt-3.5 pt-2.5' : 'mt-5 pt-3.5';
  const translation = resolveArticleTranslation(article, targetLanguage);
  const languagePair = formatLanguagePair(
    article.originalLanguageCode,
    targetLanguage
  );
  const sameAsTarget =
    targetLanguage === 'English' && article.originalLanguageCode === 'EN';

  // Ensure Indic and RTL scripts have comfortable line-height to prevent matra clipping
  const headlineLeading =
    targetLanguage === 'Telugu' || targetLanguage === 'Hindi'
      ? isLead
        ? 'leading-[1.32]'
        : 'leading-[1.36]'
      : isLead
        ? 'leading-[1.12]'
        : 'leading-[1.15]';

  const metaHeader = (
    <div
      className={`${isCompactDensity ? 'mb-2.5' : 'mb-4'} flex flex-wrap items-center justify-between gap-2`}
    >
      <div className="flex flex-wrap items-center gap-2">
        <span className="font-mono text-[11px] font-medium uppercase tracking-[0.04em] text-[#111315] dark:text-[#E5E7EB]">
          {article.countryCode} · {article.outlet}
        </span>

        <span className="inline-flex items-center rounded-[2px] border border-[#E6E4DF] bg-[#FAF9F6] px-1.5 py-0.5 text-[10.5px] font-medium text-[#5B6168] dark:border-[#232832] dark:bg-[#0C0E12] dark:text-[#9CA3AF]">
          {article.category}
        </span>

        {isLead && (
          <span className="font-mono text-[10px] font-medium uppercase tracking-[0.07em] text-[#2563EB] dark:text-[#60A5FA]">
            Lead Dispatch
          </span>
        )}
      </div>

      {feedMode === 'qaoa' && (
        <span
          data-testid="qaoa-score"
          className="inline-flex items-center rounded-[2px] border border-[#2563EB]/30 bg-[#2563EB]/[0.06] px-2 py-0.5 font-mono text-[10.5px] font-medium tabular-nums text-[#2563EB] whitespace-nowrap shrink-0 dark:border-[#3B82F6]/40 dark:bg-[#2563EB]/15 dark:text-[#60A5FA]"
        >
          {formatQaoaScore(article.diversityContribution)}
        </span>
      )}
    </div>
  );

  const dualHeadlineBlock = dualLanguage && (
    <div
      data-testid="original-headline"
      className={`mt-4 rounded-[3px] border border-[#E6E4DF]/90 bg-[#FAF9F6] px-3 py-2.5 dark:border-[#232832] dark:bg-[#0C0E12]/80 ${
        article.originalDirection === 'rtl' ? 'text-right' : 'text-left'
      }`}
    >
      <p className="mb-1 font-mono text-[9.5px] font-medium uppercase tracking-[0.07em] text-[#5B6168] dark:text-[#8A929E]">
        {sameAsTarget
          ? 'Original · EN (Same as target)'
          : `Original · ${article.originalLanguageCode}`}
      </p>
      <p
        dir={article.originalDirection}
        lang={article.originalLanguageCode.toLowerCase()}
        className={`italic leading-snug text-[#5B6168] dark:text-[#A3AAB5] ${dualTextSize} ${article.originalDirection === 'rtl' ? 'not-italic font-normal' : ''}`}
      >
        {article.originalHeadline}
      </p>
    </div>
  );

  const cardFooter = (
    <div
      className={`${footerMargin} flex items-center justify-between gap-3 border-t border-[#E6E4DF]/80 dark:border-[#232832]`}
    >
      <div className="flex items-center gap-2.5 font-mono text-[10.5px] tabular-nums text-[#5B6168] dark:text-[#8A929E]">
        <time dateTime={article.publishedAt}>{article.timestamp}</time>
        <span aria-hidden="true" className="text-[#CFCBC2] dark:text-[#343B49]">
          ·
        </span>
        <span data-testid="language-pair" className="tracking-[0.03em]">
          {languagePair}
        </span>
      </div>

      <button
        type="button"
        onClick={() => onReadArticle(article)}
        className="inline-flex items-center gap-1 text-[12px] font-medium text-[#111315] transition-colors hover:text-[#2563EB] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2563EB] focus-visible:ring-offset-2 focus-visible:ring-offset-white rounded-[2px] dark:text-[#E5E7EB] dark:hover:text-[#60A5FA] dark:focus-visible:ring-offset-[#14171D]"
        aria-label={`Read dispatch: ${translation.headline}`}
      >
        <span>Read</span>
        <ArrowRight
          aria-hidden="true"
          className="h-3.5 w-3.5 transition-transform duration-150 group-hover:translate-x-[2px] motion-reduce:transition-none"
        />
      </button>
    </div>
  );

  const handleCardClick = (event: React.MouseEvent<HTMLElement>) => {
    const target = event.target as HTMLElement;
    if (target.closest('button, a')) return;
    onReadArticle(article);
  };

  if (isLead) {
    return (
      <article
        data-testid="article-card"
        data-country={article.countryCode}
        data-lead="true"
        onClick={handleCardClick}
        className={`group cursor-pointer md:col-span-2 rounded-[4px] border bg-white ${leadPadding} transition-all duration-150 hover:shadow-[0_6px_22px_-12px_rgba(17,19,21,0.14)] dark:bg-[#14171D] dark:hover:shadow-[0_10px_28px_-12px_rgba(0,0,0,0.65)] ${
          feedMode === 'qaoa'
            ? 'border-[#2563EB]/25 hover:border-[#2563EB]/50 dark:border-[#2563EB]/35 dark:hover:border-[#2563EB]/60'
            : 'border-[#E6E4DF] hover:border-[#CFCBC2] dark:border-[#232832] dark:hover:border-[#343B49]'
        }`}
      >
        <div className="grid grid-cols-1 gap-7 lg:grid-cols-[1.5fr_1fr] lg:gap-0">
          {/* Left column: primary editorial headline, dual-language callout, summary, pinned footer */}
          <div className="flex h-full flex-col justify-between lg:pr-8">
            <div>
              {metaHeader}

              <h2
                dir={translation.direction}
                className={`font-serif font-medium ${leadHeadlineSize} tracking-[-0.02em] text-[#111315] dark:text-[#F3F4F6] ${headlineLeading}`}
              >
                <button
                  type="button"
                  onClick={() => onReadArticle(article)}
                  className="text-left transition-colors hover:text-[#2563EB] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2563EB] rounded-[2px] dark:hover:text-[#60A5FA]"
                >
                  {translation.headline}
                </button>
              </h2>

              {translation.isFallback && translation.fallbackLabel && (
                <p className="mt-2 font-mono text-[11px] text-[#5B6168] dark:text-[#9CA3AF]">
                  {translation.fallbackLabel}
                </p>
              )}

              {dualHeadlineBlock}

              <p
                dir={translation.direction}
                className={`${isCompactDensity ? 'mt-2.5' : 'mt-4'} line-clamp-2 ${leadSummarySize} leading-relaxed text-[#5B6168] dark:text-[#A3AAB5]`}
              >
                {translation.summary}
              </p>
            </div>

            {cardFooter}
          </div>

          {/* Right column: Cross-Border Context panel */}
          <aside
            aria-label="Cross-border context"
            className="flex flex-col justify-between rounded-[4px] border border-[#E6E4DF]/90 bg-[#FAF9F6] p-5 lg:ml-0 lg:rounded-none lg:border-y-0 lg:border-r-0 lg:border-l lg:border-[#E6E4DF] lg:bg-transparent lg:py-1 lg:pr-0 lg:pl-8 dark:border-[#232832] dark:bg-[#0C0E12]/60 dark:lg:bg-transparent"
          >
            <div>
              <div className="mb-3.5 flex items-center justify-between gap-2 border-b border-[#E6E4DF] pb-2.5 dark:border-[#232832]">
                <h3 className="font-mono text-[10.5px] font-medium uppercase tracking-[0.07em] text-[#111315] dark:text-[#E5E7EB]">
                  Cross-Border Context
                </h3>
                <span className="font-mono text-[10px] uppercase tracking-[0.05em] text-[#5B6168] dark:text-[#8A929E]">
                  {article.countryName}
                </span>
              </div>

              <ul className="divide-y divide-[#E6E4DF]/75 dark:divide-[#232832]">
                {article.crossBorderContext.map((point, i) => (
                  <li
                    key={point}
                    className="grid grid-cols-[20px_1fr] gap-2.5 py-2.5 text-[13px] leading-relaxed text-[#4B5158] first:pt-1 last:pb-0 dark:text-[#A3AAB5]"
                  >
                    <span className="font-mono text-[10.5px] font-medium tabular-nums text-[#2563EB] pt-[2px] dark:text-[#60A5FA]">
                      0{i + 1}
                    </span>
                    <span>{point}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="mt-5 flex flex-wrap items-center justify-between gap-2 border-t border-[#E6E4DF]/75 pt-3 font-mono text-[10px] uppercase tracking-[0.05em] text-[#5B6168] dark:border-[#232832] dark:text-[#8A929E]">
              <span>Cluster · {article.topicCluster.replace(/-/g, ' ')}</span>
              {feedMode === 'qaoa' && (
                <span className="text-[#2563EB] dark:text-[#60A5FA]">
                  Rank #{article.qaoaRank}
                </span>
              )}
            </div>
          </aside>
        </div>
      </article>
    );
  }

  return (
    <article
      data-testid="article-card"
      data-country={article.countryCode}
      data-lead="false"
      onClick={handleCardClick}
      className={`group cursor-pointer flex h-full flex-col justify-between rounded-[4px] border bg-white ${cardPadding} transition-all duration-150 hover:shadow-[0_6px_20px_-10px_rgba(17,19,21,0.14)] dark:bg-[#14171D] dark:hover:shadow-[0_10px_26px_-12px_rgba(0,0,0,0.65)] ${
        feedMode === 'qaoa'
          ? 'border-[#2563EB]/25 hover:border-[#2563EB]/50 dark:border-[#2563EB]/35 dark:hover:border-[#2563EB]/60'
          : 'border-[#E6E4DF] hover:border-[#CFCBC2] dark:border-[#232832] dark:hover:border-[#343B49]'
      }`}
    >
      <div>
        {metaHeader}

        <h2
          dir={translation.direction}
          className={`font-serif font-medium ${cardHeadlineSize} tracking-[-0.015em] text-[#111315] dark:text-[#F3F4F6] ${headlineLeading}`}
        >
          <button
            type="button"
            onClick={() => onReadArticle(article)}
            className="text-left transition-colors hover:text-[#2563EB] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2563EB] rounded-[2px] dark:hover:text-[#60A5FA]"
          >
            {translation.headline}
          </button>
        </h2>

        {translation.isFallback && translation.fallbackLabel && (
          <p className="mt-2 font-mono text-[11px] text-[#5B6168] dark:text-[#9CA3AF]">
            {translation.fallbackLabel}
          </p>
        )}

        {dualHeadlineBlock}

        <p
          dir={translation.direction}
          className={`${isCompactDensity ? 'mt-2.5' : 'mt-3.5'} line-clamp-2 ${cardSummarySize} leading-relaxed text-[#5B6168] dark:text-[#A3AAB5]`}
        >
          {translation.summary}
        </p>
      </div>

      {cardFooter}
    </article>
  );
}
