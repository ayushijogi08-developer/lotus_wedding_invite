import { useEffect, useRef, useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { POND_ASSETS } from '../../data/assets';
import { INVITE_CONTENT, type Language } from '../../data/invite';
import { LOTUS_EASE } from '../../utils/motion';
import { PageScrollArrow } from '../PageScrollArrow';
import { PondSectionBackdrop } from '../PondSectionBackdrop';

interface HeroLotusSectionProps {
  lang: Language;
  isOpened: boolean;
}

const MARIGOLD_PETALS = Array.from({ length: 14 }, (_, i) => ({
  id: i,
  left: `${8 + ((i * 7) % 84)}%`,
  delay: (i % 5) * 0.14,
  duration: 2.0 + (i % 3) * 0.4,
  rotate: i % 2 === 0 ? 140 : -140,
  driftX: (i % 2 === 0 ? 1 : -1) * (14 + (i % 4) * 6),
  color: i % 2 === 0 ? '#E87A1E' : '#F4A922',
}));

export function HeroLotusSection({ lang, isOpened }: HeroLotusSectionProps) {
  const prefersReducedMotion = useReducedMotion();
  const content = INVITE_CONTENT[lang];
  const active = isOpened;

  const [showMarigoldShower, setShowMarigoldShower] = useState(false);
  const showeredRef = useRef(false);

  useEffect(() => {
    if (active && !showeredRef.current && !prefersReducedMotion) {
      showeredRef.current = true;
      setShowMarigoldShower(true);
      const timer = window.setTimeout(() => setShowMarigoldShower(false), 3000);
      return () => window.clearTimeout(timer);
    }
  }, [active, prefersReducedMotion]);

  return (
    <section
      id="hero"
      className="snap-page relative flex w-full shrink-0 flex-col items-center justify-center overflow-hidden px-8 pt-[22svh] pb-[22svh] text-center"
    >
      {/* Full hero-bg.webp background */}
      <PondSectionBackdrop
        src={POND_ASSETS.heroBg}
        eager
        overlayClassName="bg-gradient-to-b from-transparent via-transparent via-82% to-[#FFF1E0]/45"
      />

      {/* Warm diya glow pulses over bottom steps */}
      {!prefersReducedMotion && active && (
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 bottom-[clamp(24px,5svh,48px)] z-[5] flex justify-between px-4"
        >
          <motion.span
            className="h-20 w-20 rounded-full"
            style={{
              background:
                'radial-gradient(circle, rgba(244,185,66,0.55) 0%, rgba(244,185,66,0) 70%)',
            }}
            animate={{ opacity: [0.4, 0.85, 0.4], scale: [0.95, 1.08, 0.95] }}
            transition={{ duration: 3.2, repeat: Infinity, ease: 'easeInOut' }}
          />
          <motion.span
            className="h-20 w-20 rounded-full"
            style={{
              background:
                'radial-gradient(circle, rgba(244,185,66,0.55) 0%, rgba(244,185,66,0) 70%)',
            }}
            animate={{ opacity: [0.45, 0.85, 0.45], scale: [0.96, 1.08, 0.96] }}
            transition={{
              duration: 3.4,
              delay: 0.7,
              repeat: Infinity,
              ease: 'easeInOut',
            }}
          />
        </div>
      )}

      {/* One-time short marigold petal shower */}
      {showMarigoldShower && !prefersReducedMotion && (
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 z-20 overflow-hidden"
        >
          {MARIGOLD_PETALS.map((petal) => (
            <motion.svg
              key={petal.id}
              viewBox="0 0 20 28"
              className="absolute -top-6 h-5 w-4"
              style={{ left: petal.left }}
              initial={{ y: -10, x: 0, opacity: 0, rotate: 0 }}
              animate={{
                y: 420,
                x: petal.driftX,
                opacity: [0, 0.92, 0.85, 0],
                rotate: petal.rotate,
              }}
              transition={{
                duration: petal.duration,
                delay: petal.delay,
                ease: 'easeIn',
              }}
            >
              <path
                d="M10 1 C15 7, 18 15, 14 23 C12 26, 8 26, 6 23 C2 15, 5 7, 10 1 Z"
                fill={petal.color}
              />
            </motion.svg>
          ))}
        </div>
      )}

      {/* Logo in the top arch */}
      <motion.img
        src={POND_ASSETS.monogramBilingual}
        alt=""
        className="absolute inset-x-0 top-[12svh] z-10 mx-auto h-[16svh] w-[16svh] object-contain drop-shadow-[0_6px_14px_rgba(110,16,34,0.3)]"
        initial={{ opacity: 0, y: -16 }}
        animate={{ opacity: active ? 1 : 0, y: active ? 0 : -16 }}
        transition={{ duration: 0.9, ease: LOTUS_EASE }}
      />

      {/* Centre content inside the arch */}
      <motion.div
        initial="hidden"
        animate={active ? 'show' : 'hidden'}
        variants={{ hidden: {}, show: { transition: { staggerChildren: 0.18 } } }}
        className="relative z-10 flex w-full max-w-[270px] flex-col items-center bg-[radial-gradient(closest-side,rgba(255,241,224,0.9)_55%,rgba(255,241,224,0))]"
      >
        {[
          <p className="mt-[2.4svh] font-marathi text-[clamp(19px,2.9svh,26px)] text-[#8A6420]">
            {content.heroShubhVivah}
          </p>,
          <p className="mt-[0.8svh] text-[clamp(13.5px,2svh,17px)] text-[#4A2A20]">
            {content.heroTogetherLine}
          </p>,
          <p className={`mt-[2.8svh] leading-none text-[#8E1B2F] ${lang === 'mr' ? 'font-marathi text-[clamp(36px,6svh,54px)]' : 'font-script text-[clamp(52px,8.4svh,76px)]'}`}>
            {content.groom}
          </p>,
          <div className="my-[1.8svh] flex items-center gap-3">
            <span className="h-px w-10 bg-[#C9982F]" />
            <span className="font-heading text-[clamp(12px,1.7svh,15px)] italic text-[#8A6420]">{content.heroWeds}</span>
            <span className="h-px w-10 bg-[#C9982F]" />
          </div>,
          <p className={`leading-none text-[#8E1B2F] ${lang === 'mr' ? 'font-marathi text-[clamp(36px,6svh,54px)]' : 'font-script text-[clamp(52px,8.4svh,76px)]'}`}>
            {content.bride}
          </p>,
        ].map((item, i) => (
          <motion.div
            key={i}
            variants={{
              hidden: { opacity: 0, y: prefersReducedMotion ? 0 : 14 },
              show: { opacity: 1, y: 0, transition: { duration: 0.8, ease: LOTUS_EASE } },
            }}
            className="flex justify-center"
          >
            {item}
          </motion.div>
        ))}
      </motion.div>

      <PageScrollArrow lang={lang} />
    </section>
  );
}
