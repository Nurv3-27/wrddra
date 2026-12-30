import type { FeedDensityMode } from '../types/news';

interface FeedSkeletonProps {
  feedDensity: FeedDensityMode;
}

export function FeedSkeleton({ feedDensity }: FeedSkeletonProps) {
  const isCompact = feedDensity === 'compact';
  const gridGapClass = isCompact ? 'gap-3 md:gap-3.5' : 'gap-4 md:gap-5';
  const leadPadding = isCompact ? 'p-4 sm:p-5' : 'p-6 sm:p-8';
  const cardPadding = isCompact ? 'p-4' : 'p-6';

  return (
    <div
      data-testid="feed-skeleton"
      role="status"
      aria-label="Loading wire dispatches"
      className={`grid grid-cols-1 md:grid-cols-2 ${gridGapClass} animate-pulse motion-reduce:animate-none`}
    >
      {/* Lead Dispatch Skeleton */}
      <div
        className={`md:col-span-2 rounded-[4px] border border-t-2 border-[#DCD9D0] border-t-[#111315]/40 bg-white ${leadPadding} dark:border-[#2A303C] dark:border-t-[#E5E7EB]/30 dark:bg-[#14171D]`}
      >
        <div className="grid grid-cols-1 gap-7 lg:grid-cols-[1.5fr_1fr] lg:gap-0">
          <div className="lg:pr-8">
            <div className="mb-4 flex items-center gap-2">
              <div className="h-3 w-28 rounded-[2px] bg-[#E6E4DF] dark:bg-[#232832]" />
              <div className="h-4 w-16 rounded-[2px] bg-[#EFECE6] dark:bg-[#1E232D]" />
            </div>
            <div className="space-y-2.5">
              <div className="h-7 w-[92%] rounded-[2px] bg-[#E6E4DF] dark:bg-[#232832]" />
              <div className="h-7 w-[68%] rounded-[2px] bg-[#E6E4DF] dark:bg-[#232832]" />
            </div>
            <div className="mt-4 space-y-2">
              <div className="h-3.5 w-full rounded-[2px] bg-[#EFECE6] dark:bg-[#1E232D]" />
              <div className="h-3.5 w-[76%] rounded-[2px] bg-[#EFECE6] dark:bg-[#1E232D]" />
            </div>
            <div className="mt-6 flex items-center justify-between border-t border-[#E6E4DF]/80 pt-3.5 dark:border-[#232832]">
              <div className="h-3 w-28 rounded-[2px] bg-[#EFECE6] dark:bg-[#1E232D]" />
              <div className="h-3 w-12 rounded-[2px] bg-[#E6E4DF] dark:bg-[#232832]" />
            </div>
          </div>

          <div className="hidden lg:block border-l border-[#E6E4DF] pl-8 dark:border-[#232832]">
            <div className="mb-4 h-3 w-36 rounded-[2px] bg-[#E6E4DF] dark:bg-[#232832]" />
            <div className="space-y-4">
              <div className="h-3 w-full rounded-[2px] bg-[#EFECE6] dark:bg-[#1E232D]" />
              <div className="h-3 w-[88%] rounded-[2px] bg-[#EFECE6] dark:bg-[#1E232D]" />
              <div className="h-3 w-[94%] rounded-[2px] bg-[#EFECE6] dark:bg-[#1E232D]" />
            </div>
          </div>
        </div>
      </div>

      {/* Regular Card Skeletons */}
      {[0, 1, 2, 3].map((idx) => (
        <div
          key={idx}
          className={`flex flex-col justify-between rounded-[4px] border border-[#E6E4DF] bg-white ${cardPadding} dark:border-[#232832] dark:bg-[#14171D]`}
        >
          <div>
            <div className="mb-4 flex items-center gap-2">
              <div className="h-3 w-24 rounded-[2px] bg-[#E6E4DF] dark:bg-[#232832]" />
              <div className="h-4 w-14 rounded-[2px] bg-[#EFECE6] dark:bg-[#1E232D]" />
            </div>
            <div className="space-y-2">
              <div className="h-5 w-[90%] rounded-[2px] bg-[#E6E4DF] dark:bg-[#232832]" />
              <div className="h-5 w-[64%] rounded-[2px] bg-[#E6E4DF] dark:bg-[#232832]" />
            </div>
            <div className="mt-4 space-y-1.5">
              <div className="h-3 w-full rounded-[2px] bg-[#EFECE6] dark:bg-[#1E232D]" />
              <div className="h-3 w-[80%] rounded-[2px] bg-[#EFECE6] dark:bg-[#1E232D]" />
            </div>
          </div>
          <div className="mt-5 flex items-center justify-between border-t border-[#E6E4DF]/80 pt-3.5 dark:border-[#232832]">
            <div className="h-3 w-24 rounded-[2px] bg-[#EFECE6] dark:bg-[#1E232D]" />
            <div className="h-3 w-10 rounded-[2px] bg-[#E6E4DF] dark:bg-[#232832]" />
          </div>
        </div>
      ))}
    </div>
  );
}
