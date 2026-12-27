import { useCallback, useEffect, useRef, useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { POND_ASSETS } from '../data/assets';
import { INVITE_CONTENT, type Language } from '../data/invite';
import { ambientAudio } from '../utils/ambientMusic';

type OpeningPhase =
  | 'idle'
  | 'ripples'
  | 'half'
  | 'bloom'
  | 'monogram'
  | 'dissolve';

interface OpeningScreenProps {
  lang: Language;
  onToggleLanguage: () => void;
  onComplete: () => void;
}

const PETALS = Array.from({ length: 12 }, (_, index) => {
  const angleRad = ((index * 30 - 90) * Math.PI) / 180;
  const distance = 115 + (index % 3) * 22;
  return {
    id: index,
    x: Math.cos(angleRad) * distance,
    y: Math.sin(angleRad) * distance,
    rotate: index * 30 + (index % 2 === 0 ? 25 : -25),
    scale: 0.72 + (index % 3) * 0.14,
    delay: (index % 4) * 0.05,
  };
});

function preloadImage(src: string): Promise<void> {
  return new Promise((resolve) => {
    const img = new Image();
    img.onload = () => {
      if (typeof img.decode === 'function') {
        img.decode().then(resolve).catch(resolve);
      } else {
        resolve();
      }
    };
    img.onerror = () => resolve();
    img.src = src;
  });
}

export function OpeningScreen({
  lang,
  onToggleLanguage,
  onComplete,
}: OpeningScreenProps) {
  const prefersReducedMotion = useReducedMotion();
  const [phase, setPhase] = useState<OpeningPhase>('idle');
  const [imagesReady, setImagesReady] = useState(false);

  const timersRef = useRef<number[]>([]);
  const startedRef = useRef(false);
  const completedRef = useRef(false);
  const onCompleteRef = useRef(onComplete);
  onCompleteRef.current = onComplete;

  const content = INVITE_CONTENT[lang];
  const ui = content.ui;

  const clearTimers = useCallback(() => {
    timersRef.current.forEach((id) => window.clearTimeout(id));
    timersRef.current = [];
  }, []);

  const finishOpening = useCallback(() => {
    if (completedRef.current) return;
    completedRef.current = true;
    clearTimers();
    onCompleteRef.current();
  }, [clearTimers]);

  const handleSkip = useCallback(() => {
    startedRef.current = true;
    ambientAudio.start(2000);
    finishOpening();
  }, [finishOpening]);

  // Preload bud, half, bloom, and monogram before enabling the tap
  useEffect(() => {
    let cancelled = false;
    const safetyTimer = window.setTimeout(() => {
      if (!cancelled) setImagesReady(true);
    }, 2500);

    Promise.all([
      preloadImage(POND_ASSETS.bud),
      preloadImage(POND_ASSETS.half),
      preloadImage(POND_ASSETS.bloom),
      preloadImage(POND_ASSETS.monogram),
    ]).then(() => {
      window.clearTimeout(safetyTimer);
      if (!cancelled) setImagesReady(true);
    });

    return () => {
      cancelled = true;
      window.clearTimeout(safetyTimer);
    };
  }, []);

  const handleTap = useCallback(() => {
    if (!imagesReady || startedRef.current) return;
    startedRef.current = true;

    // 0.0s: start music with 2s fade-in and trigger ripples while keeping bud visible
    ambientAudio.start(2000);

    // 4.0s hard fallback that opens the hero no matter what
    timersRef.current.push(window.setTimeout(finishOpening, 4000));

    if (prefersReducedMotion) {
      setPhase('bloom');
      timersRef.current.push(
        window.setTimeout(() => setPhase('monogram'), 400),
        window.setTimeout(() => setPhase('dissolve'), 1100),
        window.setTimeout(finishOpening, 1650)
      );
      return;
    }

    setPhase('ripples');
    timersRef.current.push(
      window.setTimeout(() => setPhase('half'), 300),
      window.setTimeout(() => setPhase('bloom'), 1000),
      window.setTimeout(() => setPhase('monogram'), 1800),
      // Hold monogram for 1 second (1800ms -> 2800ms) before dissolving into hero
      window.setTimeout(() => setPhase('dissolve'), 2800),
      window.setTimeout(finishOpening, 3500)
    );
  }, [finishOpening, imagesReady, prefersReducedMotion]);

  // Lock page scrolling while opening screen is mounted
  useEffect(() => {
    const prevHtmlOverflow = document.documentElement.style.overflow;
    const prevBodyOverflow = document.body.style.overflow;
    document.documentElement.style.overflow = 'hidden';
    document.body.style.overflow = 'hidden';

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        handleSkip();
      }
    };
    window.addEventListener('keydown', onKeyDown);

    return () => {
      clearTimers();
      window.removeEventListener('keydown', onKeyDown);
      document.documentElement.style.overflow = prevHtmlOverflow;
      document.body.style.overflow = prevBodyOverflow;
    };
  }, [clearTimers, handleSkip]);

  const isIdle = phase === 'idle';
  // Keep each stage overlapping with the next so there is never a blank frame
  const showBud = phase === 'idle' || phase === 'ripples';
  const showHalf = phase === 'half';
  const showBloom =
    phase === 'bloom' || phase === 'monogram' || phase === 'dissolve';
  const showMonogram = phase === 'monogram' || phase === 'dissolve';
  const isDissolving = phase === 'dissolve';

  return (
    <motion.div
      role="dialog"
      aria-modal="true"
      aria-label={content.title}
      className="fixed inset-0 z-50 mx-auto flex w-full max-w-[430px] flex-col justify-between overflow-hidden bg-[#FFF1E0]"
      initial={{ opacity: 1 }}
      animate={{ opacity: isDissolving ? 0 : 1 }}
      transition={{ duration: prefersReducedMotion ? 0.5 : 0.8, ease: 'easeInOut' }}
    >
      {/* Full-screen pond background with warm festive tint */}
      <img
        src={POND_ASSETS.pondBg}
        alt=""
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 h-full w-full object-cover"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-gradient-to-b from-[#FFF1E0]/30 via-transparent to-[#8E1B2F]/18"
      />

      {/* Top bar: language toggle + visible skip link kept inside 430px with 16px margins */}
      <div className="relative z-20 flex w-full items-center justify-between gap-3 px-4 pt-4">
        <button
          type="button"
          onClick={onToggleLanguage}
          className="shrink-0 rounded-full border border-[#C9982F]/75 bg-[#FFF1E0]/95 px-3.5 py-1.5 text-xs font-medium text-[#8E1B2F] shadow-[var(--shadow-paper-sm)] backdrop-blur-sm transition hover:bg-[#F4A11D]/20 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C9982F]"
        >
          {ui.languageToggle}
        </button>

        <button
          type="button"
          onClick={handleSkip}
          className="shrink-0 rounded-full border border-[#C9982F]/75 bg-[#FFF1E0]/95 px-3.5 py-1.5 text-xs font-medium text-[#8E1B2F] underline decoration-[#C9982F]/70 underline-offset-2 shadow-[var(--shadow-paper-sm)] backdrop-blur-sm transition hover:bg-[#F4A11D]/20 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C9982F]"
        >
          {ui.skipOpening}
        </button>
      </div>

      {/* Center lotus stage */}
      <div className="relative z-10 flex flex-1 flex-col items-center justify-center px-6">
        <motion.div
          className="mb-[2svh] text-center"
          initial={{ opacity: 0, y: -12 }}
          animate={{ opacity: isIdle ? 1 : 0, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          <p className="font-marathi text-[clamp(24px,4svh,34px)] text-[#8E1B2F]">{content.heroShubhVivah}</p>
          <p className="mt-1 text-sm text-[#4A2A20]">{content.heroTogetherLine}</p>
        </motion.div>

        <motion.button
          type="button"
          onClick={handleTap}
          disabled={!isIdle || !imagesReady}
          aria-label={ui.tapLotusAria}
          className="group relative flex h-64 w-64 cursor-pointer items-center justify-center rounded-full focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C9982F] focus-visible:ring-offset-4 focus-visible:ring-offset-[#FFF1E0] disabled:cursor-default"
          animate={
            isDissolving && !prefersReducedMotion
              ? { scale: 1.35, opacity: 0 }
              : { scale: 1, opacity: 1 }
          }
          transition={{ duration: 0.8, ease: 'easeInOut' }}
        >
          {/* Gold mandala halo */}
          {isIdle && (
            <>
              <motion.span
                aria-hidden="true"
                className="pointer-events-none absolute h-56 w-56 rounded-full bg-[radial-gradient(circle,rgba(255,214,120,0.85)_0%,rgba(255,214,120,0)_68%)]"
                animate={prefersReducedMotion ? undefined : { scale: [0.9, 1.15, 0.9], opacity: [0.7, 1, 0.7] }}
                transition={{ duration: 3.2, repeat: Infinity, ease: 'easeInOut' }}
              />
            </>
          )}

          {/* 0.0s Tap-triggered expanding gold ripples */}
          {!isIdle && !prefersReducedMotion && (
            <>
              {[0, 0.16, 0.32].map((delay, idx) => (
                <motion.span
                  key={idx}
                  aria-hidden="true"
                  className="pointer-events-none absolute h-40 w-40 rounded-full border-[1.5px] border-[#C9982F]/85"
                  initial={{ scale: 0.7, opacity: 0.95 }}
                  animate={{ scale: 2.4, opacity: 0 }}
                  transition={{ duration: 1.5, delay, ease: 'easeOut' }}
                />
              ))}
            </>
          )}

          {/* 1.0s Golden glow behind bloom */}
          <motion.div
            aria-hidden="true"
            className="pointer-events-none absolute h-56 w-56 rounded-full"
            style={{
              background:
                'radial-gradient(circle, rgba(198,161,91,0.48) 0%, rgba(242,196,196,0.22) 45%, rgba(198,161,91,0) 72%)',
            }}
            initial={{ opacity: 0, scale: 0.75 }}
            animate={{
              opacity: showBloom ? 1 : 0,
              scale: showBloom ? 1.15 : 0.75,
            }}
            transition={{ duration: 0.7, ease: 'easeOut' }}
          />

          {/* 1.0s 12 petals drifting outward */}
          {showBloom &&
            !prefersReducedMotion &&
            PETALS.map((petal) => (
              <motion.img
                key={petal.id}
                src={POND_ASSETS.petal}
                alt=""
                aria-hidden="true"
                className="pointer-events-none absolute h-12 w-12 object-contain drop-shadow-sm"
                initial={{ x: 0, y: 0, scale: 0.35, opacity: 0, rotate: 0 }}
                animate={{
                  x: petal.x,
                  y: petal.y,
                  scale: petal.scale,
                  opacity: [0, 0.95, 0],
                  rotate: petal.rotate,
                }}
                transition={{
                  duration: 1.4,
                  delay: petal.delay,
                  ease: 'easeOut',
                }}
              />
            ))}

          {/* Stacked centred lotus layers: bud -> half (0.3s) -> bloom (1.0s) */}
          <div className="pointer-events-none relative flex h-48 w-48 items-center justify-center">
            <motion.img
              src={POND_ASSETS.bud}
              alt=""
              className="absolute inset-0 m-auto h-56 w-56 object-contain drop-shadow-[0_10px_18px_rgba(110,16,34,0.22)]"
              initial={{ opacity: 1, y: 0, scale: 1 }}
              animate={
                isIdle
                  ? prefersReducedMotion
                    ? { opacity: 1, y: 0, scale: 1 }
                    : { opacity: 1, y: [0, -6, 0], scale: 1 }
                  : showBud
                    ? { opacity: 1, y: 0, scale: 1.02 }
                    : { opacity: 0, y: 0, scale: 1.06 }
              }
              transition={
                isIdle && !prefersReducedMotion
                  ? {
                      y: { duration: 4, repeat: Infinity, ease: 'easeInOut' },
                      opacity: { duration: 0.35 },
                    }
                  : { duration: 0.45, ease: 'easeInOut' }
              }
            />

            {!prefersReducedMotion && (
              <motion.img
                src={POND_ASSETS.half}
                alt=""
                className="absolute inset-0 m-auto h-48 w-48 object-contain drop-shadow-[0_12px_22px_rgba(110,16,34,0.22)]"
                initial={{ opacity: 0, scale: 0.98 }}
                animate={{
                  opacity: showHalf ? 1 : 0,
                  scale: showHalf ? 1.05 : showBloom ? 1.1 : 0.98,
                }}
                transition={{ duration: 0.45, ease: 'easeInOut' }}
              />
            )}

            <motion.img
              src={POND_ASSETS.bloom}
              alt=""
              className="absolute inset-0 m-auto h-48 w-48 object-contain drop-shadow-[0_14px_26px_rgba(110,16,34,0.25)]"
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{
                opacity: showBloom ? 1 : 0,
                scale: showBloom ? 1.05 : 0.96,
              }}
              transition={{ duration: 0.5, ease: 'easeOut' }}
            />
          </div>

          {/* 1.8s monogram.webp (150px) centred on bloomed lotus with soft gold glow */}
          <motion.img
            src={POND_ASSETS.monogram}
            alt=""
            aria-hidden="true"
            className="pointer-events-none absolute z-10 h-[150px] w-[150px] select-none object-contain drop-shadow-[0_0_24px_rgba(198,161,91,0.7)]"
            initial={{ opacity: 0, scale: prefersReducedMotion ? 1 : 0.85 }}
            animate={{
              opacity: showMonogram ? 1 : 0,
              scale: showMonogram ? 1 : prefersReducedMotion ? 1 : 0.85,
            }}
            transition={{ duration: 0.45, ease: 'easeOut' }}
          />
        </motion.button>

        {/* Prompt button */}
        <motion.button
          type="button"
          onClick={handleTap}
          tabIndex={-1}
          className="mt-[1.5svh] rounded-full border border-[#F4D27A] bg-[#8E1B2F] px-7 py-2.5 font-heading text-sm tracking-wide text-[#FFE3A3] shadow-[0_8px_22px_rgba(110,16,34,0.4)]"
          animate={{
            opacity: isIdle && imagesReady ? 1 : 0,
            scale: prefersReducedMotion ? 1 : [1, 1.05, 1],
          }}
          transition={{ scale: { duration: 2.4, repeat: Infinity, ease: 'easeInOut' } }}
        >
          {ui.tapToOpen}
        </motion.button>
      </div>

      {/* Bottom spacer (no LOTUS SAROVAR text) */}
      <div className="relative z-10 pb-8" aria-hidden="true" />
    </motion.div>
  );
}
