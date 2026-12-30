import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { ArrowUpRight, Pause, Play, Square, X } from 'lucide-react';
import { LANGUAGE_OPTIONS } from '../data/mockArticles';
import type {
  Article,
  DrawerViewMode,
  FeedMode,
  FontSizeMode,
  TargetLanguage,
} from '../types/news';
import {
  formatLanguagePair,
  formatQaoaScore,
  resolveArticleTranslation,
} from '../utils/feed';
import {
  PLAYBACK_RATES,
  buildReadAloudText,
  findBestVoiceForLocale,
  formatPlaybackRate,
  getSpeechLocale,
  getSpeechStatusLabel,
  isSpeechSynthesisSupported,
  type PlaybackRate,
  type SpeechPlaybackState,
} from '../utils/speech';
import { Dropdown } from './Dropdown';

interface ArticleDrawerProps {
  article: Article | null;
  targetLanguage: TargetLanguage;
  onLanguageChange: (language: TargetLanguage) => void;
  feedMode: FeedMode;
  fontSize?: FontSizeMode;
  onClose: () => void;
}

export function ArticleDrawer({
  article,
  targetLanguage,
  onLanguageChange,
  feedMode,
  fontSize = 'standard',
  onClose,
}: ArticleDrawerProps) {
  const [viewMode, setViewMode] = useState<DrawerViewMode>('side-by-side');
  const [speechSupported] = useState<boolean>(() =>
    isSpeechSynthesisSupported()
  );
  const [speechState, setSpeechState] = useState<SpeechPlaybackState>('idle');
  const [playbackRate, setPlaybackRate] = useState<PlaybackRate>(1);
  const utteranceIdRef = useRef(0);

  const cancelSpeech = useCallback(() => {
    utteranceIdRef.current += 1;
    if (isSpeechSynthesisSupported()) {
      try {
        window.speechSynthesis.cancel();
      } catch {
        // Ignore browser speech synthesis cancellation quirks silently
      }
    }
    setSpeechState('idle');
  }, []);

  const sbsOrigHeadlineClass =
    fontSize === 'compact'
      ? 'text-[1.22rem] sm:text-[1.35rem]'
      : fontSize === 'large'
        ? 'text-[1.58rem] sm:text-[1.78rem]'
        : 'text-[1.4rem] sm:text-[1.55rem]';

  const sbsTransHeadlineClass =
    fontSize === 'compact'
      ? 'text-[1.35rem] sm:text-[1.55rem]'
      : fontSize === 'large'
        ? 'text-[1.78rem] sm:text-[2.1rem]'
        : 'text-[1.55rem] sm:text-[1.8rem]';

  const soloHeadlineClass =
    fontSize === 'compact'
      ? 'text-[1.6rem] sm:text-[1.9rem]'
      : fontSize === 'large'
        ? 'text-[2.15rem] sm:text-[2.55rem]'
        : 'text-[1.9rem] sm:text-[2.2rem]';

  const sbsOrigBodyClass =
    fontSize === 'compact'
      ? 'text-[13px]'
      : fontSize === 'large'
        ? 'text-[16.5px]'
        : 'text-[14.5px]';

  const sbsTransBodyClass =
    fontSize === 'compact'
      ? 'text-[13.5px]'
      : fontSize === 'large'
        ? 'text-[17px]'
        : 'text-[15px]';

  const soloSummaryClass =
    fontSize === 'compact'
      ? 'text-[14.5px]'
      : fontSize === 'large'
        ? 'text-[18px]'
        : 'text-[16px]';

  const soloBodyClass =
    fontSize === 'compact'
      ? 'text-[13.5px]'
      : fontSize === 'large'
        ? 'text-[17px]'
        : 'text-[15.5px]';

  const languageOptions = useMemo(
    () =>
      LANGUAGE_OPTIONS.map((lang) => ({
        value: lang.value,
        label: lang.label,
        code: lang.code,
        hint: lang.nativeLabel,
      })),
    []
  );

  useEffect(() => {
    if (!article) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };
    document.addEventListener('keydown', handleKeyDown);
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      document.removeEventListener('keydown', handleKeyDown);
      document.body.style.overflow = previousOverflow;
    };
  }, [article, onClose]);

  const articleId = article?.id ?? null;

  // Cancel active speech whenever the drawer closes, article changes, or language switches
  useEffect(() => {
    cancelSpeech();
    return () => {
      cancelSpeech();
    };
  }, [articleId, targetLanguage, cancelSpeech]);

  const startSpeaking = useCallback(
    (rate: PlaybackRate) => {
      if (!article || !isSpeechSynthesisSupported()) return;
      const activeTranslation = resolveArticleTranslation(
        article,
        targetLanguage
      );
      const locale = getSpeechLocale(targetLanguage);
      const text = buildReadAloudText(
        activeTranslation.headline,
        activeTranslation.body
      );
      if (!text) return;

      const synth = window.speechSynthesis;
      const nextId = utteranceIdRef.current + 1;
      utteranceIdRef.current = nextId;

      try {
        synth.cancel();
        const utterance = new window.SpeechSynthesisUtterance(text);
        utterance.lang = locale;
        utterance.rate = rate;

        const voices =
          typeof synth.getVoices === 'function' ? synth.getVoices() : [];
        const matchedVoice = findBestVoiceForLocale(voices, locale);
        if (matchedVoice) {
          try {
            utterance.voice = matchedVoice;
          } catch {
            // Fall back gracefully to utterance.lang when browser rejects voice object
          }
        }

        utterance.onend = () => {
          if (utteranceIdRef.current === nextId) {
            setSpeechState('idle');
          }
        };
        utterance.onerror = () => {
          if (utteranceIdRef.current === nextId) {
            setSpeechState('idle');
          }
        };
        utterance.onpause = () => {
          if (utteranceIdRef.current === nextId) {
            setSpeechState('paused');
          }
        };
        utterance.onresume = () => {
          if (utteranceIdRef.current === nextId) {
            setSpeechState('playing');
          }
        };

        setSpeechState('playing');
        synth.speak(utterance);
      } catch {
        setSpeechState('idle');
      }
    },
    [article, targetLanguage]
  );

  const handlePlayPause = useCallback(() => {
    if (!speechSupported) return;
    if (speechState === 'playing') {
      try {
        window.speechSynthesis.pause();
        setSpeechState('paused');
      } catch {
        cancelSpeech();
      }
      return;
    }
    if (speechState === 'paused') {
      try {
        window.speechSynthesis.resume();
        setSpeechState('playing');
      } catch {
        startSpeaking(playbackRate);
      }
      return;
    }
    startSpeaking(playbackRate);
  }, [speechSupported, speechState, playbackRate, cancelSpeech, startSpeaking]);

  const handleRateChange = useCallback(
    (nextRate: PlaybackRate) => {
      setPlaybackRate(nextRate);
      if (speechState === 'playing') {
        startSpeaking(nextRate);
      }
    },
    [speechState, startSpeaking]
  );

  if (!article) return null;

  const translation = resolveArticleTranslation(article, targetLanguage);
  const speechLocale = getSpeechLocale(targetLanguage);
  const speechStatusLabel = getSpeechStatusLabel(
    speechState,
    playbackRate,
    speechLocale
  );
  const languagePair = formatLanguagePair(
    article.originalLanguageCode,
    targetLanguage
  );
  const isSideBySide = viewMode === 'side-by-side';
  const isTeluguOrHindi =
    targetLanguage === 'Telugu' || targetLanguage === 'Hindi';

  const rowCount = Math.max(
    article.originalBody.length,
    translation.body.length
  );

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end"
      role="presentation"
      data-testid="article-drawer-overlay"
    >
      {/* Backdrop */}
      <div
        aria-hidden="true"
        onClick={onClose}
        className="animate-fade-in fixed inset-0 bg-[#111315]/50 dark:bg-black/75"
      />

      {/* Slide-over drawer (full-screen sheet on mobile, crisp broadsheet drawer on desktop) */}
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="drawer-headline"
        data-testid="article-drawer"
        className={`animate-drawer-in relative z-10 flex h-full w-full flex-col border-l border-[#E6E4DF] bg-[#FAF9F6] shadow-[-12px_0_36px_-12px_rgba(17,19,21,0.22)] dark:border-[#232832] dark:bg-[#0C0E12] dark:shadow-[-12px_0_36px_-12px_rgba(0,0,0,0.75)] ${
          isSideBySide ? 'md:max-w-[920px] lg:max-w-[1000px]' : 'md:max-w-[700px]'
        }`}
      >
        {/* Sticky Drawer Header */}
        <header className="shrink-0 border-b border-[#E6E4DF] bg-white px-4 py-3.5 sm:px-6 dark:border-[#232832] dark:bg-[#14171D]">
          {/* Row 1: Source metadata + language direction pill + Close X */}
          <div className="flex items-center justify-between gap-3">
            <div className="flex flex-wrap items-center gap-2 font-mono text-[11px] uppercase tracking-[0.04em]">
              <span className="font-medium text-[#111315] dark:text-[#F3F4F6]">
                {article.countryCode} · {article.outlet}
              </span>
              <span
                data-testid="drawer-language-pair"
                className="inline-flex items-center rounded-[2px] border border-[#2563EB]/30 bg-[#2563EB]/[0.06] px-1.5 py-0.5 text-[10px] font-medium tracking-[0.05em] text-[#2563EB] dark:border-[#3B82F6]/40 dark:bg-[#2563EB]/15 dark:text-[#60A5FA]"
              >
                {languagePair}
              </span>
              <span className="hidden text-[#5B6168] sm:inline dark:text-[#8A929E]">
                {article.timestamp}
              </span>
            </div>

            <button
              type="button"
              onClick={onClose}
              aria-label="Close article drawer"
              className="flex h-8 w-8 shrink-0 items-center justify-center rounded-[4px] border border-[#E6E4DF] bg-[#FAF9F6] text-[#5B6168] transition-colors hover:border-[#CFCBC2] hover:text-[#111315] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2563EB] dark:border-[#232832] dark:bg-[#0C0E12] dark:text-[#9CA3AF] dark:hover:border-[#343B49] dark:hover:text-[#F3F4F6]"
            >
              <X aria-hidden="true" className="h-4 w-4" />
            </button>
          </div>

          {/* Row 2: Live target language switcher + segmented view toggle */}
          <div className="mt-3 flex flex-col gap-2.5 sm:flex-row sm:items-center sm:justify-between">
            <Dropdown
              id="drawer-language-select"
              label="Target"
              value={targetLanguage}
              options={languageOptions}
              onChange={onLanguageChange}
              minWidthClass="min-w-[155px]"
            />

            <div
              role="group"
              aria-label="Reader view mode"
              className="relative grid w-full grid-cols-2 items-center rounded-[4px] border border-[#E6E4DF] bg-[#FAF9F6] p-0.5 sm:w-[244px] dark:border-[#232832] dark:bg-[#0C0E12]"
            >
              <span
                aria-hidden="true"
                className={`pointer-events-none absolute top-0.5 bottom-0.5 left-0.5 w-[calc(50%-2px)] rounded-[3px] border border-[#E6E4DF] bg-white shadow-[0_1px_2px_rgba(17,19,21,0.06)] transition-transform duration-200 ease-[cubic-bezier(0.16,1,0.3,1)] motion-reduce:transition-none dark:border-[#343B49] dark:bg-[#1E232D] ${
                  isSideBySide ? 'translate-x-0' : 'translate-x-full'
                }`}
              />
              <button
                type="button"
                aria-pressed={isSideBySide}
                onClick={() => setViewMode('side-by-side')}
                className={`relative z-10 rounded-[3px] px-2.5 py-1.5 text-[12px] font-medium whitespace-nowrap transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2563EB] ${
                  isSideBySide
                    ? 'text-[#111315] dark:text-[#F3F4F6]'
                    : 'text-[#5B6168] hover:text-[#111315] dark:text-[#9CA3AF] dark:hover:text-[#F3F4F6]'
                }`}
              >
                Side-by-Side
              </button>
              <button
                type="button"
                aria-pressed={!isSideBySide}
                onClick={() => setViewMode('translated')}
                className={`relative z-10 rounded-[3px] px-2.5 py-1.5 text-[12px] font-medium whitespace-nowrap transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2563EB] ${
                  !isSideBySide
                    ? 'text-[#111315] dark:text-[#F3F4F6]'
                    : 'text-[#5B6168] hover:text-[#111315] dark:text-[#9CA3AF] dark:hover:text-[#F3F4F6]'
                }`}
              >
                Translated Only
              </button>
            </div>
          </div>
        </header>

        {/* Compact Audio Read-Aloud Control Strip */}
        {speechSupported && (
          <div
            role="region"
            aria-label="Audio read-aloud controls"
            data-testid="audio-read-aloud-bar"
            className="flex shrink-0 flex-wrap items-center justify-between gap-2.5 border-b border-[#E6E4DF] bg-[#FAF9F6] px-4 py-2 sm:px-6 dark:border-[#232832] dark:bg-[#0C0E12]"
          >
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={handlePlayPause}
                data-testid="audio-play-pause"
                aria-label={
                  speechState === 'playing'
                    ? 'Pause read-aloud'
                    : speechState === 'paused'
                      ? 'Resume read-aloud'
                      : `Listen to article in ${targetLanguage}`
                }
                className={`inline-flex h-7 items-center gap-1.5 rounded-[4px] border px-2.5 text-[12px] font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2563EB] ${
                  speechState === 'playing'
                    ? 'border-[#2563EB] bg-[#2563EB] text-white'
                    : 'border-[#DCD9D0] bg-white text-[#111315] hover:border-[#2563EB] hover:text-[#2563EB] dark:border-[#2A303C] dark:bg-[#14171D] dark:text-[#F3F4F6] dark:hover:border-[#3B82F6] dark:hover:text-[#60A5FA]'
                }`}
              >
                {speechState === 'playing' ? (
                  <>
                    <Pause aria-hidden="true" className="h-3 w-3 fill-current" />
                    <span>Pause</span>
                  </>
                ) : (
                  <>
                    <Play aria-hidden="true" className="h-3 w-3 fill-current" />
                    <span>{speechState === 'paused' ? 'Resume' : 'Listen'}</span>
                  </>
                )}
              </button>

              <button
                type="button"
                onClick={cancelSpeech}
                disabled={speechState === 'idle'}
                data-testid="audio-stop"
                aria-label="Stop read-aloud"
                className="inline-flex h-7 w-7 items-center justify-center rounded-[4px] border border-[#DCD9D0] bg-white text-[#4B525A] transition-colors hover:border-[#CFCBC2] hover:text-[#111315] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2563EB] disabled:cursor-not-allowed disabled:opacity-40 dark:border-[#2A303C] dark:bg-[#14171D] dark:text-[#9CA3AF] dark:hover:border-[#343B49] dark:hover:text-[#F3F4F6]"
              >
                <Square aria-hidden="true" className="h-2.5 w-2.5 fill-current" />
              </button>

              <span
                data-testid="audio-status"
                aria-live="polite"
                className={`ml-1 inline-flex items-center gap-1.5 font-mono text-[10px] font-medium tracking-[0.05em] tabular-nums ${
                  speechState === 'playing'
                    ? 'text-[#2563EB] dark:text-[#60A5FA]'
                    : 'text-[#4B525A] dark:text-[#9CA3AF]'
                }`}
              >
                {speechState === 'playing' && (
                  <span
                    aria-hidden="true"
                    className="h-1.5 w-1.5 animate-pulse rounded-full bg-[#2563EB] motion-reduce:animate-none dark:bg-[#60A5FA]"
                  />
                )}
                {speechState === 'paused' && (
                  <span
                    aria-hidden="true"
                    className="h-1.5 w-1.5 rounded-full bg-[#8A929E] dark:bg-[#6B7280]"
                  />
                )}
                <span>{speechStatusLabel}</span>
              </span>
            </div>

            <div
              role="group"
              aria-label="Playback speed"
              className="inline-flex items-center rounded-[4px] border border-[#DCD9D0] bg-white p-0.5 dark:border-[#2A303C] dark:bg-[#14171D]"
            >
              {PLAYBACK_RATES.map((rate) => {
                const active = rate === playbackRate;
                return (
                  <button
                    key={rate}
                    type="button"
                    aria-pressed={active}
                    data-testid={`audio-rate-${formatPlaybackRate(rate)}`}
                    onClick={() => handleRateChange(rate)}
                    className={`rounded-[3px] px-2 py-0.5 font-mono text-[10.5px] font-medium tabular-nums transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2563EB] ${
                      active
                        ? 'bg-[#2563EB]/[0.1] text-[#2563EB] dark:bg-[#2563EB]/25 dark:text-[#60A5FA]'
                        : 'text-[#4B525A] hover:text-[#111315] dark:text-[#9CA3AF] dark:hover:text-[#F3F4F6]'
                    }`}
                  >
                    {formatPlaybackRate(rate)}
                  </button>
                );
              })}
            </div>
          </div>
        )}

        {/* Scrollable Drawer Body */}
        <div className="flex-1 overflow-y-auto px-4 py-6 sm:px-8 sm:py-8">
          {isSideBySide ? (
            <div data-testid="drawer-side-by-side" className="space-y-6">
              {/* Column Labels (Desktop) */}
              <div className="hidden grid-cols-2 border-b border-[#E6E4DF] pb-2.5 md:grid dark:border-[#232832]">
                <span className="font-mono text-[10px] font-medium uppercase tracking-[0.07em] text-[#5B6168] md:pr-8 dark:text-[#8A929E]">
                  Original Text · {article.originalLanguageCode}
                </span>
                <span className="border-l border-[#E6E4DF] pl-8 font-mono text-[10px] font-medium uppercase tracking-[0.07em] text-[#2563EB] dark:border-[#232832] dark:text-[#60A5FA]">
                  Translated Text · {targetLanguage}
                </span>
              </div>

              {/* Headlines aligned side-by-side */}
              <div className="grid grid-cols-1 gap-5 border-b border-[#E6E4DF] pb-6 md:grid-cols-2 md:gap-0 dark:border-[#232832]">
                <div
                  className={`md:pr-8 ${
                    article.originalDirection === 'rtl' ? 'text-right' : 'text-left'
                  }`}
                >
                  <p className="mb-1.5 font-mono text-[10px] font-medium uppercase tracking-[0.07em] text-[#5B6168] md:hidden dark:text-[#8A929E]">
                    Original Text · {article.originalLanguageCode}
                  </p>
                  <p
                    dir={article.originalDirection}
                    lang={article.originalLanguageCode.toLowerCase()}
                    className={`font-serif ${sbsOrigHeadlineClass} font-normal leading-[1.28] tracking-[-0.01em] text-[#4B5158] dark:text-[#C0C6D0]`}
                  >
                    {article.originalHeadline}
                  </p>
                </div>

                <div
                  className={`border-t border-[#E6E4DF]/75 pt-5 md:border-t-0 md:border-l md:border-[#E6E4DF] md:pt-0 md:pl-8 dark:border-[#232832] ${
                    translation.direction === 'rtl' ? 'text-right' : 'text-left'
                  }`}
                >
                  <p className="mb-1.5 font-mono text-[10px] font-medium uppercase tracking-[0.07em] text-[#2563EB] md:hidden dark:text-[#60A5FA]">
                    Translated Text · {targetLanguage}
                  </p>
                  <h2
                    id="drawer-headline"
                    dir={translation.direction}
                    className={`font-serif ${sbsTransHeadlineClass} font-medium tracking-[-0.02em] text-[#111315] dark:text-[#F3F4F6] ${
                      isTeluguOrHindi ? 'leading-[1.32]' : 'leading-[1.18]'
                    }`}
                  >
                    {translation.headline}
                  </h2>
                  {translation.isFallback && translation.fallbackLabel && (
                    <p className="mt-2 font-mono text-[11px] text-[#5B6168] dark:text-[#9CA3AF]">
                      {translation.fallbackLabel}
                    </p>
                  )}
                </div>
              </div>

              {/* Row-by-row synchronized paragraphs */}
              <div className="space-y-5">
                {Array.from({ length: rowCount }).map((_, idx) => {
                  const origPara = article.originalBody[idx] ?? '';
                  const transPara = translation.body[idx] ?? '';
                  return (
                    <div
                      key={idx}
                      className="grid grid-cols-1 gap-3 border-b border-[#E6E4DF]/60 pb-5 last:border-b-0 last:pb-0 md:grid-cols-2 md:gap-0 dark:border-[#232832]/80"
                    >
                      <p
                        dir={article.originalDirection}
                        lang={article.originalLanguageCode.toLowerCase()}
                        className={`${sbsOrigBodyClass} leading-[1.72] text-[#5B6168] md:pr-8 dark:text-[#9CA3AF] ${
                          article.originalDirection === 'rtl'
                            ? 'text-right'
                            : 'text-left'
                        }`}
                      >
                        {origPara}
                      </p>
                      <p
                        dir={translation.direction}
                        className={`${sbsTransBodyClass} leading-[1.72] text-[#111315] md:border-l md:border-[#E6E4DF] md:pl-8 dark:border-[#232832] dark:text-[#E5E7EB] ${
                          translation.direction === 'rtl'
                            ? 'text-right'
                            : 'text-left'
                        }`}
                      >
                        {transPara}
                      </p>
                    </div>
                  );
                })}
              </div>
            </div>
          ) : (
            <div
              data-testid="drawer-translated-only"
              className="mx-auto max-w-2xl"
            >
              <p className="mb-2 font-mono text-[10px] font-medium uppercase tracking-[0.07em] text-[#2563EB] dark:text-[#60A5FA]">
                Translated Text · {targetLanguage}
              </p>
              <h2
                id="drawer-headline"
                dir={translation.direction}
                className={`font-serif ${soloHeadlineClass} font-medium tracking-[-0.02em] text-[#111315] dark:text-[#F3F4F6] ${
                  isTeluguOrHindi ? 'leading-[1.32]' : 'leading-[1.16]'
                }`}
              >
                {translation.headline}
              </h2>

              {translation.isFallback && translation.fallbackLabel && (
                <p className="mt-2 font-mono text-[11px] text-[#5B6168] dark:text-[#9CA3AF]">
                  {translation.fallbackLabel}
                </p>
              )}

              <p
                dir={translation.direction}
                className={`mt-4 border-b border-[#E6E4DF] pb-5 ${soloSummaryClass} leading-relaxed text-[#5B6168] dark:border-[#232832] dark:text-[#A3AAB5]`}
              >
                {translation.summary}
              </p>

              <div className="mt-6 space-y-4">
                {translation.body.map((para, idx) => (
                  <p
                    key={idx}
                    dir={translation.direction}
                    className={`${soloBodyClass} leading-[1.75] text-[#111315] dark:text-[#E5E7EB] ${
                      translation.direction === 'rtl' ? 'text-right' : 'text-left'
                    }`}
                  >
                    {para}
                  </p>
                ))}
              </div>
            </div>
          )}

          {/* Key Takeaways */}
          <section
            aria-label="Key takeaways"
            className={`mt-8 rounded-[4px] border border-[#E6E4DF] bg-white p-5 dark:border-[#232832] dark:bg-[#14171D] ${
              isSideBySide ? '' : 'mx-auto max-w-2xl'
            }`}
          >
            <h3 className="mb-3 font-mono text-[10px] font-medium uppercase tracking-[0.07em] text-[#111315] dark:text-[#E5E7EB]">
              Key Takeaways
            </h3>
            <ul className="divide-y divide-[#E6E4DF]/75 dark:divide-[#232832]">
              {translation.takeaways.map((point, idx) => (
                <li
                  key={point}
                  className="grid grid-cols-[20px_1fr] gap-2.5 py-2 text-[13.5px] leading-relaxed text-[#4B5158] first:pt-0 last:pb-0 dark:text-[#B5BBC5]"
                >
                  <span className="font-mono text-[10.5px] font-medium tabular-nums text-[#2563EB] pt-[2px] dark:text-[#60A5FA]">
                    0{idx + 1}
                  </span>
                  <span>{point}</span>
                </li>
              ))}
            </ul>
          </section>
        </div>

        {/* Sticky Drawer Footer */}
        <footer className="shrink-0 border-t border-[#E6E4DF] bg-white px-4 py-3.5 sm:px-6 dark:border-[#232832] dark:bg-[#14171D]">
          <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
            {feedMode === 'qaoa' ? (
              <div
                data-testid="qaoa-selection-signal"
                className="flex flex-col gap-1 rounded-[3px] border border-[#2563EB]/25 bg-[#2563EB]/[0.05] px-3 py-2 dark:border-[#3B82F6]/35 dark:bg-[#2563EB]/10"
              >
                <div className="flex flex-wrap items-center gap-x-3 gap-y-1 font-mono text-[10.5px] tabular-nums">
                  <span className="font-medium uppercase tracking-[0.05em] text-[#2563EB] dark:text-[#60A5FA]">
                    QAOA Selection Signal · {formatQaoaScore(article.diversityContribution)}
                  </span>
                  <span className="text-[#4B5158] dark:text-[#C0C6D0]">
                    REL {article.qaoaSignal.relevance.toFixed(2)}
                  </span>
                  <span className="text-[#4B5158] dark:text-[#C0C6D0]">
                    NOV {article.qaoaSignal.novelty.toFixed(2)}
                  </span>
                  <span className="text-[#4B5158] dark:text-[#C0C6D0]">
                    PEN {article.qaoaSignal.redundancyPenalty.toFixed(2)}
                  </span>
                </div>
                <p className="text-[11.5px] leading-snug text-[#5B6168] dark:text-[#9CA3AF]">
                  {article.qaoaSignal.rationale}
                </p>
              </div>
            ) : (
              <p className="font-mono text-[10.5px] uppercase tracking-[0.04em] text-[#5B6168] dark:text-[#8A929E]">
                {article.category} · {article.topicCluster.replace(/-/g, ' ')}
              </p>
            )}

            <a
              href={article.sourceUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex h-9 shrink-0 items-center justify-center gap-1.5 rounded-[4px] border border-[#E6E4DF] bg-[#FAF9F6] px-3.5 text-[12.5px] font-medium text-[#111315] whitespace-nowrap transition-colors hover:border-[#2563EB] hover:text-[#2563EB] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2563EB] dark:border-[#232832] dark:bg-[#0C0E12] dark:text-[#F3F4F6] dark:hover:border-[#3B82F6] dark:hover:text-[#60A5FA]"
            >
              Open Original Outlet
              <ArrowUpRight aria-hidden="true" className="h-3.5 w-3.5" />
            </a>
          </div>
        </footer>
      </div>
    </div>
  );
}
