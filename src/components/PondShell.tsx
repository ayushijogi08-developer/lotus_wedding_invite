import { type ReactNode, type RefObject } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { Volume2, VolumeX } from 'lucide-react';
import { POND_ASSETS } from '../data/assets';
import { INVITE_CONTENT, type Language } from '../data/invite';
import { TapRippleOverlay } from './TapRippleOverlay';

interface PondShellProps {
  lang: Language;
  isOpened: boolean;
  onToggleLanguage: () => void;
  isMuted: boolean;
  onToggleMusic: () => void;
  scrollContainerRef: RefObject<HTMLElement | null>;
  children: ReactNode;
}

export function PondShell({
  lang,
  isOpened: _isOpened,
  onToggleLanguage,
  isMuted,
  onToggleMusic,
  scrollContainerRef,
  children,
}: PondShellProps) {
  const prefersReducedMotion = useReducedMotion();
  const ui = INVITE_CONTENT[lang].ui;

  return (
    <div
      lang={lang}
      className="relative h-[100svh] w-full overflow-hidden bg-[#FFF1E0] text-base text-[#4A2A20] selection:bg-[#F4A11D]/30"
    >
      {/* Desktop warm blurred backdrop */}
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 hidden overflow-hidden md:block"
      >
        <motion.img
          src={POND_ASSETS.heroBg}
          alt=""
          animate={prefersReducedMotion ? undefined : { scale: [1.08, 1.12, 1.08] }}
          transition={
            prefersReducedMotion
              ? undefined
              : { duration: 24, repeat: Infinity, ease: 'easeInOut' }
          }
          className="h-full w-full scale-110 object-cover opacity-70 blur-2xl"
        />
        <div className="absolute inset-0 bg-[#FFF1E0]/55 backdrop-blur-md" />
      </div>

      {/* Water ripples on tap */}
      <TapRippleOverlay />

      {/* Fixed compact floating controls in top safe area */}
      <div className="pointer-events-none fixed top-2.5 left-1/2 z-40 flex w-full max-w-[430px] -translate-x-1/2 items-center justify-between px-4">
        <button
          type="button"
          onClick={onToggleLanguage}
          aria-label="Switch language"
          className="pointer-events-auto rounded-full border border-[#C9982F]/70 bg-[#FFF1E0]/95 px-3 py-1 text-xs font-medium text-[#8E1B2F] shadow-[var(--shadow-paper-sm)] backdrop-blur-sm transition hover:bg-[#F4A11D]/20 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C9982F]"
        >
          {ui.languageToggle}
        </button>

        <button
          type="button"
          onClick={onToggleMusic}
          aria-label={isMuted ? ui.musicOff : ui.musicOn}
          title={isMuted ? ui.musicOff : ui.musicOn}
          className="pointer-events-auto inline-flex h-8 w-8 items-center justify-center rounded-full border border-[#C9982F]/70 bg-[#FFF1E0]/95 text-[#8E1B2F] shadow-[var(--shadow-paper-sm)] backdrop-blur-sm transition hover:bg-[#F4A11D]/20 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C9982F]"
        >
          {isMuted ? (
            <VolumeX className="h-3.5 w-3.5 text-[#4A2A20]/70" aria-hidden="true" />
          ) : (
            <Volume2 className="h-3.5 w-3.5 text-[#8E1B2F]" aria-hidden="true" />
          )}
        </button>
      </div>

      {/* Centered mobile-first single column (max 430px) with vertical scroll-snap */}
      <div className="relative mx-auto h-[100svh] w-full max-w-[430px] overflow-hidden bg-[#FFF1E0] shadow-[var(--shadow-paper-lg)]">
        <main
          ref={scrollContainerRef}
          className="relative flex h-[100svh] w-full snap-y snap-mandatory flex-col overflow-y-auto scroll-smooth [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
        >
          {children}
        </main>
      </div>
    </div>
  );
}
