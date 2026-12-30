import { useEffect, useState } from 'react';
import { useSettings } from '../context/SettingsContext';
import {
  formatClockTime,
  formatElapsedSession,
  getTimezoneAbbreviation,
} from '../utils/settings';

export function CornerClock() {
  const { preferences } = useSettings();
  const [now, setNow] = useState<Date>(() => new Date());
  const [elapsedSeconds, setElapsedSeconds] = useState<number>(0);

  useEffect(() => {
    const start = Date.now();
    const timer = window.setInterval(() => {
      setNow(new Date());
      setElapsedSeconds(Math.floor((Date.now() - start) / 1000));
    }, 1000);
    return () => window.clearInterval(timer);
  }, []);

  const formattedTime = formatClockTime(now, preferences.timeFormat);
  const timezone = getTimezoneAbbreviation(now);
  const sessionLabel = formatElapsedSession(elapsedSeconds);

  return (
    <div
      data-testid="corner-clock"
      className="flex items-center gap-2 font-mono text-[10px] tracking-[0.05em] tabular-nums whitespace-nowrap shrink-0 text-[#4B525A] dark:text-[#9CA3AF]"
      aria-label={`Local time ${formattedTime} ${timezone}`}
    >
      <span className="font-semibold text-[#111315] dark:text-[#F3F4F6]">
        {formattedTime}
      </span>
      <span className="font-medium text-[#4B525A] dark:text-[#9CA3AF]">
        {timezone}
      </span>
      {preferences.showSessionTimer && (
        <>
          <span
            aria-hidden="true"
            className="hidden h-2.5 w-px bg-[#CFCBC2] sm:inline-block dark:bg-[#2A303C]"
          />
          <span
            data-testid="session-timer"
            className="hidden font-medium text-[#4B525A] sm:inline dark:text-[#9CA3AF]"
          >
            SESSION {sessionLabel}
          </span>
        </>
      )}
    </div>
  );
}
