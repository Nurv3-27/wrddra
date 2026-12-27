import { useEffect, useId, useRef, useState } from 'react';
import { Check, ChevronDown } from 'lucide-react';

export interface DropdownOption<T extends string> {
  value: T;
  label: string;
  code: string;
  hint?: string;
}

interface DropdownProps<T extends string> {
  id: string;
  label: string;
  value: T;
  options: DropdownOption<T>[];
  onChange: (value: T) => void;
  minWidthClass?: string;
}

export function Dropdown<T extends string>({
  id,
  label,
  value,
  options,
  onChange,
  minWidthClass = 'min-w-[190px]',
}: DropdownProps<T>) {
  const [open, setOpen] = useState(false);
  const [activeIndex, setActiveIndex] = useState(() =>
    Math.max(0, options.findIndex((o) => o.value === value))
  );
  const containerRef = useRef<HTMLDivElement>(null);
  const listRef = useRef<HTMLUListElement>(null);
  const labelId = useId();
  const listboxId = useId();

  const selectedOption =
    options.find((o) => o.value === value) ?? options[0];

  useEffect(() => {
    if (!open) return;
    const handleOutside = (event: MouseEvent) => {
      if (
        containerRef.current &&
        !containerRef.current.contains(event.target as Node)
      ) {
        setOpen(false);
      }
    };
    const handleEscape = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setOpen(false);
      }
    };
    document.addEventListener('mousedown', handleOutside);
    document.addEventListener('keydown', handleEscape);
    return () => {
      document.removeEventListener('mousedown', handleOutside);
      document.removeEventListener('keydown', handleEscape);
    };
  }, [open]);

  const openMenu = () => {
    const idx = Math.max(0, options.findIndex((o) => o.value === value));
    setActiveIndex(idx);
    setOpen(true);
  };

  const handleSelect = (val: T) => {
    onChange(val);
    setOpen(false);
  };

  const handleKeyDown = (event: React.KeyboardEvent<HTMLButtonElement>) => {
    if (!open) {
      if (
        event.key === 'ArrowDown' ||
        event.key === 'ArrowUp' ||
        event.key === 'Enter' ||
        event.key === ' '
      ) {
        event.preventDefault();
        openMenu();
      }
      return;
    }

    if (event.key === 'ArrowDown') {
      event.preventDefault();
      setActiveIndex((prev) => (prev + 1) % options.length);
    } else if (event.key === 'ArrowUp') {
      event.preventDefault();
      setActiveIndex((prev) => (prev - 1 + options.length) % options.length);
    } else if (event.key === 'Enter' || event.key === ' ') {
      event.preventDefault();
      handleSelect(options[activeIndex].value);
    } else if (event.key === 'Tab') {
      setOpen(false);
    }
  };

  return (
    <div ref={containerRef} className="relative flex items-center gap-2">
      <span
        id={labelId}
        className="w-[52px] sm:w-auto font-mono text-[10px] font-medium uppercase tracking-[0.06em] text-[#5B6168] whitespace-nowrap shrink-0 dark:text-[#9CA3AF]"
      >
        {label}
      </span>

      <div className="relative flex-1 sm:flex-none">
        <button
          id={id}
          type="button"
          role="combobox"
          aria-expanded={open}
          aria-haspopup="listbox"
          aria-controls={listboxId}
          aria-labelledby={`${labelId} ${id}`}
          onClick={() => (open ? setOpen(false) : openMenu())}
          onKeyDown={handleKeyDown}
          className={`flex h-9 w-full ${minWidthClass} items-center justify-between gap-2.5 rounded-[4px] border bg-[#FAF9F6] px-2.5 text-[13px] font-medium text-[#111315] transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2563EB]/30 focus-visible:border-[#2563EB] dark:bg-[#0C0E12] dark:text-[#F3F4F6] ${
            open
              ? 'border-[#2563EB] bg-white dark:bg-[#14171D]'
              : 'border-[#E6E4DF] hover:border-[#CFCBC2] dark:border-[#232832] dark:hover:border-[#343B49]'
          }`}
        >
          <span className="flex min-w-0 items-center gap-2">
            <span className="inline-flex items-center rounded-[2px] border border-[#E6E4DF] bg-white px-1.5 py-[1px] font-mono text-[10px] font-medium leading-tight tracking-[0.04em] text-[#5B6168] dark:border-[#2C3340] dark:bg-[#14171D] dark:text-[#9CA3AF]">
              {selectedOption.code}
            </span>
            <span className="truncate">{selectedOption.label}</span>
          </span>
          <ChevronDown
            aria-hidden="true"
            className={`h-3.5 w-3.5 shrink-0 text-[#5B6168] transition-transform duration-150 dark:text-[#9CA3AF] ${
              open ? 'rotate-180 text-[#2563EB]' : ''
            }`}
          />
        </button>

        {open && (
          <ul
            ref={listRef}
            id={listboxId}
            role="listbox"
            aria-labelledby={labelId}
            className="animate-settle absolute left-0 z-50 mt-1.5 w-full min-w-[230px] overflow-hidden rounded-[4px] border border-[#E6E4DF] bg-white p-1 shadow-[0_12px_32px_-8px_rgba(17,19,21,0.14)] dark:border-[#2A303C] dark:bg-[#14171D] dark:shadow-[0_14px_36px_-8px_rgba(0,0,0,0.65)]"
          >
            {options.map((option, idx) => {
              const isSelected = option.value === value;
              const isActive = idx === activeIndex;
              return (
                <li
                  key={option.value}
                  role="option"
                  aria-selected={isSelected}
                  onMouseEnter={() => setActiveIndex(idx)}
                  onClick={() => handleSelect(option.value)}
                  className={`flex cursor-pointer items-center justify-between gap-2 rounded-[3px] px-2 py-2 text-[13px] transition-colors ${
                    isSelected
                      ? 'bg-[#2563EB]/[0.07] font-medium text-[#111315] dark:bg-[#2563EB]/20 dark:text-[#F3F4F6]'
                      : isActive
                        ? 'bg-[#FAF9F6] text-[#111315] dark:bg-[#1E232D] dark:text-[#F3F4F6]'
                        : 'text-[#374151] dark:text-[#D1D5DB]'
                  }`}
                >
                  <span className="flex min-w-0 items-center gap-2">
                    <span
                      className={`inline-flex w-8 shrink-0 justify-center rounded-[2px] border px-1 py-[1px] font-mono text-[10px] font-medium leading-tight tracking-[0.04em] ${
                        isSelected
                          ? 'border-[#2563EB]/30 bg-white text-[#2563EB] dark:border-[#3B82F6]/40 dark:bg-[#0C0E12] dark:text-[#60A5FA]'
                          : 'border-[#E6E4DF] bg-[#FAF9F6] text-[#5B6168] dark:border-[#232832] dark:bg-[#0C0E12] dark:text-[#9CA3AF]'
                      }`}
                    >
                      {option.code}
                    </span>
                    <span className="truncate">{option.label}</span>
                    {option.hint && option.hint !== option.label && (
                      <span className="truncate text-[11px] text-[#5B6168] dark:text-[#8A929E]">
                        {option.hint}
                      </span>
                    )}
                  </span>
                  {isSelected && (
                    <Check
                      aria-hidden="true"
                      className="h-3.5 w-3.5 shrink-0 text-[#2563EB] dark:text-[#60A5FA]"
                    />
                  )}
                </li>
              );
            })}
          </ul>
        )}
      </div>
    </div>
  );
}
