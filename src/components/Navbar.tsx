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
  { id: 'languages', label: 'Languages' },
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
      <div className="border-b border-[#E6E4DF]/80 bg-[#F4F2EC] transition-colors duration-150 dark:border-[#1E232D] dark:bg-[#090B0E]">
        <div className="mx-auto flex h-7 max-w-6xl items-center justify-between gap-3 px-4 font-mono text-[10px] tracking-[0.06em] text-[#5B6168] sm:px-6 lg:px-8 dark:text-[#8A929E]">
          <div className="flex min-w-0 items-center gap-3">
            <span className="truncate">{editionDate}</span>
            <span
              aria-hidden="true"
              className="hidden h-2.5 w-px bg-[#D8D5CE] md:inline-block dark:bg-[#232832]"
            />
            <span className="hidden tabular-nums md:inline whitespace-nowrap">
              {activeChannelCount}{' '}
              {activeChannelCount === 1 ? 'CHANNEL' : 'CHANNELS'}
            </span>
            <span
              aria-hidden="true"
              className="hidden h-2.5 w-px bg-[#D8D5CE] lg:inline-block dark:bg-[#232832]"
            />
            <span className="hidden items-center gap-1.5 whitespace-nowrap lg:inline-flex">
              <span
                aria-hidden="true"
                className={`inline-flex h-1.5 w-1.5 rounded-full transition-colors duration-200 ${
                  isQaoa
                    ? 'bg-[#2563EB] animate-pulse motion-reduce:animate-none dark:bg-[#3B82F6]'
                    : 'bg-[#9CA3AF] dark:bg-[#4B5563]'
                }`}
              />
              <span
                className={
                  isQaoa
                    ? 'font-medium text-[#2563EB] dark:text-[#60A5FA]'
                    : 'text-[#5B6168] dark:text-[#8A929E]'
                }
              >
                {isQaoa ? 'QAOA PREVIEW' : 'STANDARD WIRE'}
              </span>
            </span>
          </div>

          <CornerClock />
        </div>
      </div>

      {/* Main sticky editorial masthead with 4 navigation tabs */}
      <header className="sticky top-0 z-40 border-b border-[#E6E4DF] bg-[#FAF9F6]/95 backdrop-blur-sm transition-colors duration-150 dark:border-[#232832] dark:bg-[#0C0E12]/95">
        <div className="mx-auto flex h-14 sm:h-16 max-w-6xl items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
          {/* Left: lowercase serif wordmark + hairline divider + monospace tag */}
          <div className="flex min-w-0 items-center gap-3.5">
            <a
              href="#top"
              onClick={(e) => {
                e.preventDefault();
                onSelectTab('feed');
              }}
              className="font-serif text-[1.6rem] sm:text-[1.9rem] font-medium leading-none tracking-[-0.04em] text-[#111315] whitespace-nowrap shrink-0 rounded-[2px] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2563EB] focus-visible:ring-offset-2 focus-visible:ring-offset-[#FAF9F6] dark:text-[#F3F4F6] dark:focus-visible:ring-offset-[#0C0E12]"
            >
              wrddra
            </a>
            <span
              aria-hidden="true"
              className="hidden h-4 w-px bg-[#E6E4DF] lg:block dark:bg-[#232832]"
            />
            <span className="hidden font-mono text-[10.5px] font-medium tracking-[0.07em] text-[#5B6168] whitespace-nowrap shrink-0 lg:inline dark:text-[#9CA3AF]">
              GLOBAL TRANSLATION · QAOA
            </span>
          </div>

          {/* Desktop 4 tabs + theme toggle */}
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
                    className={`relative flex h-16 items-center px-3 text-[13.5px] font-medium whitespace-nowrap shrink-0 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2563EB] focus-visible:ring-inset ${
                      isActive
                        ? item.isQuantum
                          ? 'text-[#2563EB] dark:text-[#60A5FA]'
                          : 'text-[#111315] dark:text-[#F3F4F6]'
                        : item.isQuantum
                          ? 'text-[#5B6168] hover:text-[#2563EB] dark:text-[#9CA3AF] dark:hover:text-[#60A5FA]'
                          : 'text-[#5B6168] hover:text-[#111315] dark:text-[#9CA3AF] dark:hover:text-[#F3F4F6]'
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
              className="hidden md:block mx-1 h-4 w-px bg-[#E6E4DF] dark:bg-[#232832]"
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
              className="flex h-9 w-9 items-center justify-center rounded-[4px] border border-[#E6E4DF] bg-white text-[#5B6168] transition-all duration-150 hover:border-[#CFCBC2] hover:text-[#111315] active:scale-[0.96] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2563EB] dark:border-[#232832] dark:bg-[#14171D] dark:text-[#9CA3AF] dark:hover:border-[#343B49] dark:hover:text-[#F3F4F6]"
            >
              {theme === 'dark' ? (
                <Sun aria-hidden="true" className="h-4 w-4" />
              ) : (
                <Moon aria-hidden="true" className="h-4 w-4" />
              )}
            </button>
          </div>
        </div>

        {/* Clean single-row mobile tab bar (compact height keeps total sticky header ≤ 12% of 844px) */}
        <nav
          aria-label="Mobile navigation"
          role="tablist"
          className="flex md:hidden border-t border-[#E6E4DF]/80 overflow-x-auto px-2 dark:border-[#232832]"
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
                className={`relative flex flex-1 h-10 items-center justify-center px-2.5 text-[12px] font-medium whitespace-nowrap shrink-0 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2563EB] focus-visible:ring-inset ${
                  isActive
                    ? item.isQuantum
                      ? 'text-[#2563EB] dark:text-[#60A5FA]'
                      : 'text-[#111315] dark:text-[#F3F4F6]'
                    : 'text-[#5B6168] dark:text-[#9CA3AF]'
                }`}
              >
                {item.label === 'Quantum Engine' ? 'Quantum' : item.label}
                {isActive && (
                  <span
                    aria-hidden="true"
                    className="absolute inset-x-2 bottom-0 h-[2px] bg-[#2563EB]"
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
