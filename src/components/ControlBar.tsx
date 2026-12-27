import { useMemo } from 'react';
import { getOutletOptions, LANGUAGE_OPTIONS } from '../data/mockArticles';
import type { CountryChannel, FeedMode, TargetLanguage } from '../types/news';
import { Dropdown } from './Dropdown';

interface ControlBarProps {
  selectedCountry: CountryChannel;
  onCountryChange: (country: CountryChannel) => void;
  targetLanguage: TargetLanguage;
  onLanguageChange: (language: TargetLanguage) => void;
  dualLanguage: boolean;
  onToggleDualLanguage: () => void;
  feedMode: FeedMode;
  onFeedModeChange: (mode: FeedMode) => void;
}

export function ControlBar({
  selectedCountry,
  onCountryChange,
  targetLanguage,
  onLanguageChange,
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

  const languageDropdownOptions = useMemo(
    () =>
      LANGUAGE_OPTIONS.map((lang) => ({
        value: lang.value,
        label: lang.label,
        code: lang.code,
        hint: lang.nativeLabel,
      })),
    []
  );

  const isQaoa = feedMode === 'qaoa';

  return (
    <section
      aria-label="Editorial feed controls"
      className="border-b border-[#E6E4DF] bg-white/95 backdrop-blur-sm transition-colors duration-150 md:sticky md:top-16 md:z-30 dark:border-[#232832] dark:bg-[#14171D]/95"
    >
      <div className="mx-auto max-w-6xl px-4 py-3 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between">
          {/* Custom accessible dropdowns */}
          <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2 lg:flex lg:items-center lg:gap-4">
            <Dropdown
              id="outlet-select"
              label="Outlet"
              value={selectedCountry}
              options={outletDropdownOptions}
              onChange={onCountryChange}
              minWidthClass="min-w-[205px]"
            />

            <Dropdown
              id="language-select"
              label="Target"
              value={targetLanguage}
              options={languageDropdownOptions}
              onChange={onLanguageChange}
              minWidthClass="min-w-[152px]"
            />
          </div>

          {/* Right controls: dual-language switch + sliding segmented control */}
          <div className="flex flex-col gap-2.5 sm:flex-row sm:items-center sm:justify-between lg:justify-end lg:gap-5">
            <div className="flex items-center justify-between gap-2.5 sm:justify-start">
              <span
                id="dual-headline-label"
                className="text-[13px] font-medium text-[#111315] whitespace-nowrap dark:text-[#E5E7EB]"
              >
                Dual-Language Headlines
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

            {/* Smooth sliding segmented mode switch */}
            <div
              role="group"
              aria-label="Feed mode"
              className="relative grid w-full grid-cols-2 items-center rounded-[4px] border border-[#E6E4DF] bg-[#FAF9F6] p-0.5 sm:w-[272px] dark:border-[#232832] dark:bg-[#0C0E12]"
            >
              {/* Sliding active pill indicator */}
              <span
                aria-hidden="true"
                className={`pointer-events-none absolute top-0.5 bottom-0.5 left-0.5 w-[calc(50%-2px)] rounded-[3px] transition-all duration-200 ease-[cubic-bezier(0.16,1,0.3,1)] motion-reduce:transition-none ${
                  isQaoa
                    ? 'translate-x-full border border-[#2563EB] bg-[#2563EB]'
                    : 'translate-x-0 border border-[#E6E4DF] bg-white shadow-[0_1px_2px_rgba(17,19,21,0.06)] dark:border-[#343B49] dark:bg-[#1E232D]'
                }`}
              />
              <button
                type="button"
                aria-pressed={!isQaoa}
                onClick={() => onFeedModeChange('standard')}
                className={`relative z-10 rounded-[3px] px-2.5 py-1.5 text-[12px] font-medium whitespace-nowrap transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2563EB] ${
                  !isQaoa
                    ? 'text-[#111315] dark:text-[#F3F4F6]'
                    : 'text-[#5B6168] hover:text-[#111315] dark:text-[#9CA3AF] dark:hover:text-[#F3F4F6]'
                }`}
              >
                Standard Feed
              </button>
              <button
                type="button"
                aria-pressed={isQaoa}
                onClick={() => onFeedModeChange('qaoa')}
                className={`relative z-10 rounded-[3px] px-2.5 py-1.5 text-[12px] font-medium whitespace-nowrap transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2563EB] ${
                  isQaoa
                    ? 'text-white'
                    : 'text-[#5B6168] hover:text-[#2563EB] dark:text-[#9CA3AF] dark:hover:text-[#60A5FA]'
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
