import { Moon, Sun } from 'lucide-react';
import type { FeedMode, NavTab, ThemeMode } from '../types/news';
import { CornerClock } from './CornerClock';

interface NavbarProps {
  activeTab: NavTab;
  onSelectTab: (tab: NavTab) => void;
  theme: ThemeMode;
  onToggleTheme: () => void;
  activeChannelCount: number;
  feedMode: FeedMode;
}

const NAV_ITEMS: { id: NavTab; label: string; isQuantum?: boolean }[] = [
  { id: 'feed', label: 'Global Feed' },
  { id: 'quantum', label: 'Quantum Engine', isQuantum: true },
  { id: 'settings', label: 'Settings' },
];

function formatEditionDate(): string {
  return new Date()
    .toLocaleDateString('en-US', {
      weekday: 'short',
      month: 'short',
      day: 'numeric',
      year: 'numeric',
    })
    .toUpperCase();
}

export function Navbar({
  activeTab,
  onSelectTab,
  theme,
  onToggleTheme,
  activeChannelCount,
  feedMode,
}: NavbarProps) {
  const editionDate = formatEditionDate();
  const isQaoa = feedMode === 'qaoa';

  return (
    <>
      {/* Slim editorial utility strip with live corner clock */}
      <div className="border-b border-[#DCD9D0]/90 bg-[#F4F2EC] transition-colors duration-150 dark:border-[#1E232D] dark:bg-[#090B0E]">
        <div className="mx-auto flex h-6 max-w-6xl items-center justify-between gap-3 px-4 font-mono text-[10px] tracking-[0.06em] text-[#4B525A] sm:px-6 lg:px-8 dark:text-[#9CA3AF]">
          <div className="flex min-w-0 items-center gap-2.5">
            <span className="truncate font-medium">{editionDate}</span>
            <span
              aria-hidden="true"
              className="hidden h-2.5 w-px bg-[#CFCBC2] md:inline-block dark:bg-[#2A303C]"
            />
            <span className="hidden tabular-nums md:inline whitespace-nowrap">
              {activeChannelCount}{' '}
              {activeChannelCount === 1 ? 'CHANNEL' : 'CHANNELS'}
            </span>
            <span
              aria-hidden="true"
              className="hidden h-2.5 w-px bg-[#CFCBC2] lg:inline-block dark:bg-[#2A303C]"
            />
            <span className="hidden items-center gap-1.5 whitespace-nowrap lg:inline-flex">
              <span
                aria-hidden="true"
                className={`inline-flex h-1.5 w-1.5 rounded-full transition-colors duration-200 ${
                  isQaoa
                    ? 'bg-[#2563EB] animate-pulse motion-reduce:animate-none dark:bg-[#3B82F6]'
                    : 'bg-[#6B7280] dark:bg-[#6B7280]'
                }`}
              />
              <span
                className={
                  isQaoa
                    ? 'font-medium text-[#2563EB] dark:text-[#60A5FA]'
                    : 'font-medium text-[#4B525A] dark:text-[#9CA3AF]'
                }
              >
                {isQaoa ? 'QAOA PREVIEW' : 'STANDARD WIRE'}
              </span>
            </span>
          </div>

          <CornerClock />
        </div>
      </div>

      {/* Main sticky editorial masthead with 3 clean navigation tabs */}
      <header className="sticky top-0 z-40 border-b border-[#DCD9D0] bg-[#FAF9F6]/95 backdrop-blur-sm transition-colors duration-150 dark:border-[#232832] dark:bg-[#0C0E12]/95">
        <div className="mx-auto flex h-12 sm:h-[52px] max-w-6xl items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
          {/* Left: lowercase serif wordmark + hairline divider + monospace tag */}
          <div className="flex min-w-0 items-center gap-3">
            <a
              href="#top"
              onClick={(e) => {
                e.preventDefault();
                onSelectTab('feed');
              }}
              className="font-serif text-[1.55rem] sm:text-[1.75rem] font-medium leading-none tracking-[-0.04em] text-[#111315] whitespace-nowrap shrink-0 rounded-[2px] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2563EB] focus-visible:ring-offset-2 focus-visible:ring-offset-[#FAF9F6] dark:text-[#F3F4F6] dark:focus-visible:ring-offset-[#0C0E12]"
            >
              wrddra
            </a>
            <span
              aria-hidden="true"
              className="hidden h-3.5 w-px bg-[#DCD9D0] lg:block dark:bg-[#2A303C]"
            />
            <span className="hidden font-mono text-[10px] font-medium tracking-[0.07em] text-[#4B525A] whitespace-nowrap shrink-0 lg:inline dark:text-[#9CA3AF]">
              GLOBAL TRANSLATION · QAOA
            </span>
          </div>

          {/* Desktop 3 tabs + theme toggle */}
          <div className="flex items-center gap-1 sm:gap-2 shrink-0">
            <nav
              aria-label="Primary navigation"
              role="tablist"
              className="hidden md:flex items-center gap-1"
            >
              {NAV_ITEMS.map((item) => {
                const isActive = activeTab === item.id;
                return (
                  <button
                    key={item.id}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    onClick={() => onSelectTab(item.id)}
                    className={`relative flex h-[52px] items-center px-3 text-[13.5px] font-medium whitespace-nowrap shrink-0 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2563EB] focus-visible:ring-inset ${
                      isActive
                        ? item.isQuantum
                          ? 'text-[#2563EB] dark:text-[#60A5FA]'
                          : 'text-[#111315] dark:text-[#F3F4F6]'
                        : item.isQuantum
                          ? 'text-[#4B525A] hover:text-[#2563EB] dark:text-[#9CA3AF] dark:hover:text-[#60A5FA]'
                          : 'text-[#4B525A] hover:text-[#111315] dark:text-[#9CA3AF] dark:hover:text-[#F3F4F6]'
                    }`}
                  >
                    {item.label}
                    {isActive && (
                      <span
                        aria-hidden="true"
                        className="absolute inset-x-3 bottom-0 h-[2px] bg-[#2563EB]"
                      />
                    )}
                  </button>
                );
              })}
            </nav>

            <span
              aria-hidden="true"
              className="hidden md:block mx-1 h-3.5 w-px bg-[#DCD9D0] dark:bg-[#2A303C]"
            />

            <button
              type="button"
              onClick={onToggleTheme}
              aria-label={
                theme === 'dark' ? 'Switch to light theme' : 'Switch to dark theme'
              }
              title={
                theme === 'dark' ? 'Switch to light theme' : 'Switch to dark theme'
              }
              className="flex h-8 w-8 items-center justify-center rounded-[4px] border border-[#DCD9D0] bg-white text-[#4B525A] transition-all duration-150 hover:border-[#BFC0BD] hover:text-[#111315] active:scale-[0.96] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2563EB] dark:border-[#2A303C] dark:bg-[#14171D] dark:text-[#9CA3AF] dark:hover:border-[#3A4252] dark:hover:text-[#F3F4F6]"
            >
              {theme === 'dark' ? (
                <Sun aria-hidden="true" className="h-3.5 w-3.5" />
              ) : (
                <Moon aria-hidden="true" className="h-3.5 w-3.5" />
              )}
            </button>
          </div>
        </div>

        {/* Clean single-row 3-tab mobile navigation */}
        <nav
          aria-label="Mobile navigation"
          role="tablist"
          className="flex md:hidden border-t border-[#DCD9D0]/80 px-2 dark:border-[#232832]"
        >
          {NAV_ITEMS.map((item) => {
            const isActive = activeTab === item.id;
            return (
              <button
                key={item.id}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => onSelectTab(item.id)}
                className={`relative flex flex-1 h-9 items-center justify-center px-2.5 text-[12px] font-medium whitespace-nowrap shrink-0 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2563EB] focus-visible:ring-inset ${
                  isActive
                    ? item.isQuantum
                      ? 'text-[#2563EB] dark:text-[#60A5FA]'
                      : 'text-[#111315] dark:text-[#F3F4F6]'
                    : 'text-[#4B525A] dark:text-[#9CA3AF]'
                }`}
              >
                {item.label}
                {isActive && (
                  <span
                    aria-hidden="true"
                    className="absolute inset-x-3 bottom-0 h-[2px] bg-[#2563EB]"
                  />
                )}
              </button>
            );
          })}
        </nav>
      </header>
    </>
  );
}
