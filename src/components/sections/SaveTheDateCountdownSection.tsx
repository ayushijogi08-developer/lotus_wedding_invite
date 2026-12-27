import { useEffect, useRef, useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { POND_ASSETS } from '../../data/assets';
import { INVITE_CONTENT, INVITE_META, type Language } from '../../data/invite';
import { useCountdown } from '../../hooks/useCountdown';
import { HeadingDivider } from '../HeadingDivider';
import { PageScrollArrow } from '../PageScrollArrow';
import { PondSectionBackdrop } from '../PondSectionBackdrop';

interface SectionProps {
  lang: Language;
}

type BudStage = 'bud' | 'half' | 'bloom';

const SHOWER_PETALS = Array.from({ length: 14 }, (_, i) => ({
  id: i,
  left: `${6 + ((i * 7) % 86)}%`,
  delay: (i % 5) * 0.16,
  duration: 2.2 + (i % 3) * 0.45,
  rotate: i % 2 === 0 ? 110 : -110,
  driftX: (i % 2 === 0 ? 1 : -1) * (16 + (i % 4) * 8),
}));

export function SaveTheDateCountdownSection({ lang }: SectionProps) {
  const prefersReducedMotion = useReducedMotion();
  const content = INVITE_CONTENT[lang];
  const timeLeft = useCountdown(INVITE_META.countdownTargetIso);

  const [stages, setStages] = useState<[BudStage, BudStage, BudStage]>([
    'bud',
    'bud',
    'bud',
  ]);
  const [showShower, setShowShower] = useState(false);
  const hasShoweredRef = useRef(false);
  const timersRef = useRef<number[]>([]);

  useEffect(() => {
    return () => {
      timersRef.current.forEach((id) => window.clearTimeout(id));
    };
  }, []);

  const allBloomed = stages.every((s) => s === 'bloom');

  useEffect(() => {
    if (allBloomed && !hasShoweredRef.current) {
      hasShoweredRef.current = true;
      if (!prefersReducedMotion) {
        setShowShower(true);
        const timer = window.setTimeout(() => setShowShower(false), 3200);
        timersRef.current.push(timer);
      }
    }
  }, [allBloomed, prefersReducedMotion]);

  const bloomLotus = (index: number) => {
    if (stages[index] !== 'bud') return;

    if (prefersReducedMotion) {
      setStages((prev) => {
        const next: [BudStage, BudStage, BudStage] = [...prev];
        next[index] = 'bloom';
        return next;
      });
      return;
    }

    setStages((prev) => {
      const next: [BudStage, BudStage, BudStage] = [...prev];
      next[index] = 'half';
      return next;
    });

    const timer = window.setTimeout(() => {
      setStages((prev) => {
        const next: [BudStage, BudStage, BudStage] = [...prev];
        next[index] = 'bloom';
        return next;
      });
    }, 360);
    timersRef.current.push(timer);
  };

  const handleRevealAll = () => {
    if (allBloomed) return;
    if (prefersReducedMotion) {
      setStages(['bloom', 'bloom', 'bloom']);
      return;
    }

    [0, 1, 2].forEach((idx) => {
      if (stages[idx] === 'bud') {
        const t1 = window.setTimeout(() => bloomLotus(idx), idx * 140);
        timersRef.current.push(t1);
      }
    });
  };

  const units = [
    { key: 'days', value: timeLeft.days, label: content.ui.daysLabel },
    { key: 'hours', value: timeLeft.hours, label: content.ui.hoursLabel },
    { key: 'minutes', value: timeLeft.minutes, label: content.ui.minutesLabel },
    { key: 'seconds', value: timeLeft.seconds, label: content.ui.secondsLabel },
  ];

  return (
    <section
      id="save-the-date"
      className="snap-page relative flex w-full shrink-0 flex-col items-center justify-center overflow-hidden px-4 pt-[clamp(60px,10.5svh,90px)] pb-[clamp(44px,7svh,60px)] text-center"
    >
      {/* Full events-bg blended with soft warm gradients */}
      <PondSectionBackdrop
        src={POND_ASSETS.eventsBg}
        overlayClassName="bg-gradient-to-b from-[#FFF1E0]/75 via-transparent via-18% to-[#FFF1E0]/75"
      />

      {/* One-time soft petal shower after all 3 lotuses bloom */}
      {showShower && !prefersReducedMotion && (
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 z-20 overflow-hidden"
        >
          {SHOWER_PETALS.map((petal) => (
            <motion.img
              key={petal.id}
              src={POND_ASSETS.petal}
              alt=""
              loading="lazy"
              decoding="async"
              className="absolute -top-8 h-5 w-5 object-contain opacity-90"
              style={{ left: petal.left }}
              initial={{ y: -20, x: 0, opacity: 0, rotate: 0 }}
              animate={{
                y: 380,
                x: petal.driftX,
                opacity: [0, 0.95, 0.85, 0],
                rotate: petal.rotate,
              }}
              transition={{
                duration: petal.duration,
                delay: petal.delay,
                ease: 'easeIn',
              }}
            />
          ))}
        </div>
      )}

      <div className="relative z-10 flex w-full flex-col items-center">
        <div className="heading-glow rounded-3xl px-5 py-1.5">
          <p className="font-heading text-[clamp(10px,1.4svh,12px)] uppercase tracking-[0.2em] text-[#C2185B]">
            {content.ui.saveTheDateTitle}
          </p>
          <h2 className="mt-0.5 font-heading text-[clamp(18px,2.8svh,24px)] text-[#8E1B2F]">
            {content.ui.countdownHeading}
          </h2>
          <HeadingDivider />
        </div>

        <p className="heading-glow mt-[clamp(4px,0.8svh,10px)] rounded-full px-3 py-0.5 text-[clamp(12px,1.7svh,14px)] text-[#4A2A20]">
          {content.ui.dateRevealHint}
        </p>

        {/* Three small interactive lotuses */}
        <div className="mt-[clamp(8px,1.5svh,16px)] grid w-full max-w-[330px] grid-cols-3 gap-1.5">
          {content.ui.dateParts.map((part, index) => {
            const stage = stages[index];
            const isBloomed = stage === 'bloom';
            const isHalf = stage === 'half';

            return (
              <div key={index} className="flex flex-col items-center">
                <button
                  type="button"
                  onClick={() => bloomLotus(index)}
                  aria-label={`${content.ui.saveTheDateTitle}: ${part}`}
                  aria-pressed={isBloomed}
                  className="relative flex h-[clamp(66px,11svh,94px)] w-[clamp(66px,11svh,94px)] cursor-pointer items-center justify-center rounded-full focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C9982F] disabled:cursor-default"
                >
                  <motion.img
                    src={POND_ASSETS.bud}
                    alt=""
                    loading="lazy"
                    decoding="async"
                    className="pointer-events-none absolute h-full w-full object-contain drop-shadow-[0_6px_12px_rgba(74,42,32,0.18)]"
                    animate={{
                      opacity: stage === 'bud' ? 1 : 0,
                      scale: stage === 'bud' ? 1 : 1.05,
                    }}
                    transition={{ duration: 0.3 }}
                  />

                  <motion.img
                    src={POND_ASSETS.half}
                    alt=""
                    loading="lazy"
                    decoding="async"
                    className="pointer-events-none absolute h-full w-full object-contain drop-shadow-[0_6px_12px_rgba(74,42,32,0.18)]"
                    animate={{
                      opacity: isHalf ? 1 : 0,
                      scale: isHalf ? 1.04 : 0.96,
                    }}
                    transition={{ duration: 0.3 }}
                  />

                  <motion.img
                    src={POND_ASSETS.bloom}
                    alt=""
                    loading="lazy"
                    decoding="async"
                    className="pointer-events-none absolute h-full w-full object-contain drop-shadow-[0_8px_16px_rgba(74,42,32,0.2)]"
                    animate={{
                      opacity: isBloomed ? 1 : 0,
                      scale: isBloomed ? 1 : 0.9,
                    }}
                    transition={{ duration: 0.4, ease: 'easeOut' }}
                  />
                </button>

                <motion.span
                  initial={false}
                  animate={{
                    opacity: isBloomed ? 1 : 0.45,
                    y: isBloomed ? 0 : 3,
                  }}
                  transition={{ duration: 0.35 }}
                  className="heading-glow mt-[clamp(2px,0.5svh,6px)] rounded-full px-2 font-heading text-[clamp(14px,2.1svh,18px)] font-medium text-[#8E1B2F]"
                >
                  {isBloomed ? part : '•'}
                </motion.span>
              </div>
            );
          })}
        </div>

        <div className="mt-[clamp(6px,1.2svh,12px)] min-h-[clamp(30px,4.5svh,38px)] flex items-center justify-center">
          {!allBloomed ? (
            <button
              type="button"
              onClick={handleRevealAll}
              className="rounded-full border border-[#C9982F] bg-[#8E1B2F] px-5 py-[clamp(5px,0.9svh,8px)] font-heading text-[clamp(10px,1.4svh,12px)] uppercase tracking-[0.16em] text-[#FFF1E0] shadow-[var(--shadow-paper-sm)] transition hover:bg-[#7A1628] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C9982F]"
            >
              {content.ui.revealAll}
            </button>
          ) : (
            <p className="heading-glow rounded-full px-3 py-0.5 text-[clamp(12px,1.7svh,14px)] font-medium text-[#4A2A20]">
              {timeLeft.passed ? content.ui.countdownPassed : content.ui.countdownLead}
            </p>
          )}
        </div>

        {/* Countdown: large days, slim time line */}
        <div className="mx-auto mt-[clamp(14px,3svh,30px)] flex w-full max-w-[290px] flex-col items-center">
          <div className="flex w-full items-center gap-3">
            <span className="h-px flex-1 bg-gradient-to-r from-transparent to-[#C9982F]" />
            <span className="font-heading text-[clamp(56px,10svh,84px)] leading-none text-[#8E1B2F] tabular-nums">
              {units[0]?.value}
            </span>
            <span className="h-px flex-1 bg-gradient-to-l from-transparent to-[#C9982F]" />
          </div>
          <p className="mt-1 text-xs font-semibold uppercase tracking-[0.3em] text-[#C2185B]">
            {units[0]?.label}
          </p>

          <div className="mt-[clamp(10px,2svh,18px)] grid w-full grid-cols-3 divide-x divide-[#C9982F]/60 border-y border-[#C9982F]/60 py-[clamp(6px,1.2svh,10px)]">
            {units.slice(1).map((unit) => (
              <div key={unit.key} className="flex flex-col items-center">
                <span className="font-heading text-[clamp(22px,3.4svh,30px)] leading-none text-[#8E1B2F] tabular-nums">
                  {String(unit.value).padStart(2, '0')}
                </span>
                <span className="mt-1 text-[10px] uppercase tracking-[0.14em] text-[#4A2A20]">
                  {unit.label}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>

      <PageScrollArrow lang={lang} />
    </section>
  );
}
