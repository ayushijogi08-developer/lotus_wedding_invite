import { useEffect, useRef, useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { POND_ASSETS } from '../../data/assets';
import { INVITE_CONTENT, type Language } from '../../data/invite';
import { HeadingDivider } from '../HeadingDivider';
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

export function SaveTheDateSection({ lang }: SectionProps) {
  const prefersReducedMotion = useReducedMotion();
  const content = INVITE_CONTENT[lang];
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

  return (
    <section
      id="save-the-date"
      className="relative overflow-hidden px-3 py-14 text-center"
    >
      {/* Full events-bg blended with soft warm gradients */}
      <PondSectionBackdrop
        src={POND_ASSETS.eventsBg}
        overlayClassName="bg-gradient-to-b from-[#FFF1E0]/90 via-transparent via-18% to-[#FFF1E0]/90"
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
              className="absolute -top-8 h-9 w-9 object-contain opacity-90"
              style={{ left: petal.left }}
              initial={{ y: -20, x: 0, opacity: 0, rotate: 0 }}
              animate={{
                y: 340,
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

      <div className="relative z-10">
        <p className="font-heading text-xs uppercase tracking-[0.2em] text-[#C2185B]">
          {content.ui.saveTheDateTitle}
        </p>
        <HeadingDivider />
        <p className="mt-3 px-3 text-base text-[#4A2A20]">
          {content.ui.dateRevealHint}
        </p>

        {/* Three interactive lotuses (104px at 360px, 110px at >=390px) */}
        <div className="mt-8 grid grid-cols-3 gap-1">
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
                  className="relative flex h-[104px] w-[104px] cursor-pointer items-center justify-center rounded-full focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C9982F] disabled:cursor-default min-[390px]:h-[110px] min-[390px]:w-[110px]"
                >
                  <motion.img
                    src={POND_ASSETS.bud}
                    alt=""
                    loading="lazy"
                    decoding="async"
                    className="pointer-events-none absolute h-full w-full object-contain drop-shadow-[0_8px_14px_rgba(74,42,32,0.18)]"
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
                    className="pointer-events-none absolute h-full w-full object-contain drop-shadow-[0_8px_14px_rgba(74,42,32,0.18)]"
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
                    className="pointer-events-none absolute h-full w-full object-contain drop-shadow-[0_10px_18px_rgba(74,42,32,0.2)]"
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
                    opacity: isBloomed ? 1 : 0.35,
                    y: isBloomed ? 0 : 4,
                  }}
                  transition={{ duration: 0.35 }}
                  className="mt-2 font-heading text-xl font-medium text-[#8E1B2F]"
                >
                  {isBloomed ? part : '•'}
                </motion.span>
              </div>
            );
          })}
        </div>

        {!allBloomed && (
          <button
            type="button"
            onClick={handleRevealAll}
            className="mt-8 rounded-full border border-[#C9982F] bg-[#8E1B2F] px-6 py-2.5 font-heading text-xs uppercase tracking-[0.16em] text-[#FFF1E0] shadow-[var(--shadow-paper-sm)] transition hover:bg-[#7A1628] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C9982F]"
          >
            {content.ui.revealAll}
          </button>
        )}
      </div>
    </section>
  );
}
