import { useMemo } from 'react';
import { getOutletOptions } from '../data/mockArticles';
import type { CountryChannel, FeedMode, TargetLanguage } from '../types/news';
import { Dropdown } from './Dropdown';

interface ControlBarProps {
  selectedCountry: CountryChannel;
  onCountryChange: (country: CountryChannel) => void;
  targetLanguage: TargetLanguage;
  onOpenLanguageSettings: () => void;
  dualLanguage: boolean;
  onToggleDualLanguage: () => void;
  feedMode: FeedMode;
  onFeedModeChange: (mode: FeedMode) => void;
}

export function ControlBar({
  selectedCountry,
  onCountryChange,
  targetLanguage,
  onOpenLanguageSettings,
  dualLanguage,
  onToggleDualLanguage,
  feedMode,
  onFeedModeChange,
}: ControlBarProps) {
  const outletDropdownOptions = useMemo(
    () =>
      getOutletOptions().map((opt) => ({
        value: opt.value,
        label: opt.label,
        code: opt.value === 'ALL' ? 'ALL' : opt.value,
      })),
    []
  );

  const isQaoa = feedMode === 'qaoa';

  return (
    <section
      aria-label="Editorial feed controls"
      className="border-b border-[#DCD9D0] bg-white/95 backdrop-blur-sm transition-colors duration-150 md:sticky md:top-[52px] md:z-30 dark:border-[#232832] dark:bg-[#14171D]/95"
    >
      <div className="mx-auto max-w-6xl px-4 py-2 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-2 sm:grid-cols-[auto_auto] sm:items-center sm:justify-between xl:flex xl:flex-row xl:items-center xl:gap-3.5">
          {/* 1. Outlet dropdown (Row 1 Left / Desktop Left) */}
          <div className="xl:order-1">
            <Dropdown
              id="outlet-select"
              label="Outlet"
              value={selectedCountry}
              options={outletDropdownOptions}
              onChange={onCountryChange}
              minWidthClass="min-w-[190px]"
            />
          </div>

          {/* 2. Active Language pill (Row 1 Right / Desktop Right before segmented switch) */}
          <div className="sm:justify-self-end xl:order-3 xl:ml-auto">
            <button
              type="button"
              data-testid="active-language-pill"
              onClick={onOpenLanguageSettings}
              className="inline-flex h-8 w-fit items-center gap-1.5 rounded-[4px] border border-[#DCD9D0] bg-[#FAF9F6] px-2.5 text-[12px] font-medium text-[#111315] whitespace-nowrap transition-colors hover:border-[#2563EB] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2563EB] dark:border-[#2A303C] dark:bg-[#0C0E12] dark:text-[#F3F4F6] dark:hover:border-[#3B82F6]"
            >
              <span className="text-[#4B525A] dark:text-[#9CA3AF]">
                Reading in:
              </span>
              <span className="font-semibold">{targetLanguage}</span>
              <span aria-hidden="true" className="text-[#CFCBC2] dark:text-[#343B49]">
                ·
              </span>
              <span className="font-mono text-[10.5px] font-medium text-[#2563EB] dark:text-[#60A5FA]">
                Change
              </span>
            </button>
          </div>

          {/* 3. Dual-Language toggle (Row 2 Left / Desktop Left after Outlet) */}
          <div className="flex items-center justify-between gap-2 border-t border-[#E6E4DF]/75 pt-2 sm:justify-start sm:border-t-0 sm:pt-0 xl:order-2 xl:border-l xl:border-[#DCD9D0] xl:pl-3.5 dark:border-[#232832] dark:xl:border-[#2A303C]">
            <span
              id="dual-headline-label"
              className="text-[12.5px] font-medium text-[#111315] whitespace-nowrap dark:text-[#E5E7EB]"
            >
              Dual-Language
            </span>
            <button
              type="button"
              role="switch"
              aria-checked={dualLanguage}
              aria-labelledby="dual-headline-label"
              onClick={onToggleDualLanguage}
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

          {/* 4. Standard / QAOA segmented switch (Row 2 Right / Desktop Far Right) */}
          <div className="sm:justify-self-end xl:order-4">
            <div
              role="group"
              aria-label="Feed mode"
              className="relative grid w-full grid-cols-2 items-center rounded-[4px] border border-[#DCD9D0] bg-[#FAF9F6] p-0.5 sm:w-[252px] dark:border-[#2A303C] dark:bg-[#0C0E12]"
            >
              <span
                aria-hidden="true"
                className={`pointer-events-none absolute top-0.5 bottom-0.5 left-0.5 w-[calc(50%-2px)] rounded-[3px] transition-all duration-200 ease-[cubic-bezier(0.16,1,0.3,1)] motion-reduce:transition-none ${
                  isQaoa
                    ? 'translate-x-full border border-[#2563EB] bg-[#2563EB]'
                    : 'translate-x-0 border border-[#DCD9D0] bg-white shadow-[0_1px_2px_rgba(17,19,21,0.06)] dark:border-[#343B49] dark:bg-[#1E232D]'
                }`}
              />
              <button
                type="button"
                aria-pressed={!isQaoa}
                onClick={() => onFeedModeChange('standard')}
                className={`relative z-10 rounded-[3px] px-2.5 py-1 text-[12px] font-medium whitespace-nowrap transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2563EB] ${
                  !isQaoa
                    ? 'text-[#111315] dark:text-[#F3F4F6]'
                    : 'text-[#4B525A] hover:text-[#111315] dark:text-[#9CA3AF] dark:hover:text-[#F3F4F6]'
                }`}
              >
                Standard Feed
              </button>
              <button
                type="button"
                aria-pressed={isQaoa}
                onClick={() => onFeedModeChange('qaoa')}
                className={`relative z-10 rounded-[3px] px-2.5 py-1 text-[12px] font-medium whitespace-nowrap transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2563EB] ${
                  isQaoa
                    ? 'text-white'
                    : 'text-[#4B525A] hover:text-[#2563EB] dark:text-[#9CA3AF] dark:hover:text-[#60A5FA]'
                }`}
              >
                QAOA Diversified
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
