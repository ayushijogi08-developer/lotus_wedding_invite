import { motion, useReducedMotion } from 'framer-motion';
import { Share2 } from 'lucide-react';
import { POND_ASSETS } from '../../data/assets';
import { INVITE_CONTENT, INVITE_META, type Language } from '../../data/invite';
import { LOTUS_EASE, REVEAL_DURATION, VIEWPORT_ONCE } from '../../utils/motion';
import { FallingPetalsCanvas } from '../FallingPetalsCanvas';
import { HeadingDivider } from '../HeadingDivider';

interface SectionProps {
  lang: Language;
}

export function ClosingSection({ lang }: SectionProps) {
  const prefersReducedMotion = useReducedMotion();
  const content = INVITE_CONTENT[lang];

  const handleShareWhatsApp = () => {
    const shareUrl = typeof window !== 'undefined' ? window.location.href : '';
    const summaryLine =
      lang === 'mr'
        ? `${content.introLine} · ${content.cityShort}.`
        : `${content.introLine} ${content.coupleDisplay} · ${content.cityShort}.`;
    const text = [
      `${content.coupleDisplay} — ${content.title}`,
      `${content.weddingDateFull} · ${content.cityShort}`,
      INVITE_META.hashtag,
      `${content.coupleDisplay} | ${content.title}`,
      summaryLine,
      shareUrl,
    ]
      .filter(Boolean)
      .join('\n');

    window.open(
      `https://wa.me/?text=${encodeURIComponent(text)}`,
      '_blank',
      'noopener,noreferrer'
    );
  };

  return (
    <footer
      id="closing"
      className="snap-page relative flex w-full shrink-0 flex-col items-center justify-center overflow-hidden bg-[#8E1B2F] px-5 pt-[clamp(56px,9svh,76px)] pb-[clamp(24px,4svh,40px)] text-center"
    >
      {/* Dusk-bg with maroon overlay */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
        <motion.img
          src={POND_ASSETS.duskBg}
          alt=""
          loading="lazy"
          decoding="async"
          animate={
            prefersReducedMotion ? { scale: 1 } : { scale: [1.0, 1.05, 1.0] }
          }
          transition={
            prefersReducedMotion
              ? undefined
              : { duration: 24, repeat: Infinity, ease: 'easeInOut' }
          }
          className="h-full w-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-[#8E1B2F]/72 via-[#8E1B2F]/78 to-[#5A0E1B]/90" />
      </div>

      {/* Max 5 falling petals behind text (z-[5]) */}
      <FallingPetalsCanvas active />

      {/* Lotus lamps floating at the bottom, away from the text */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-x-0 bottom-0 z-[6] h-[16svh]">
        {[
          { left: '4%', bottom: '18%', size: 'w-16', delay: 0 },
          { left: '24%', bottom: '48%', size: 'w-10', delay: 1.2 },
          { left: '66%', bottom: '46%', size: 'w-11', delay: 0.6 },
          { left: '80%', bottom: '14%', size: 'w-16', delay: 1.8 },
        ].map((lamp) => (
          <motion.img
            key={lamp.left}
            src={POND_ASSETS.diya}
            alt=""
            className={`absolute ${lamp.size} drop-shadow-[0_0_16px_rgba(244,161,29,0.85)]`}
            style={{ left: lamp.left, bottom: lamp.bottom }}
            animate={
              prefersReducedMotion ? undefined : { y: [0, -7, 0], x: [0, 6, 0], rotate: [-2, 2, -2] }
            }
            transition={{ duration: 5, delay: lamp.delay, repeat: Infinity, ease: 'easeInOut' }}
          />
        ))}
      </div>

      {/* Ivory and gold text over maroon dusk overlay */}
      <motion.div
        initial={{ opacity: 0, y: prefersReducedMotion ? 0 : 18 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={VIEWPORT_ONCE}
        transition={{ duration: REVEAL_DURATION, ease: LOTUS_EASE }}
        className="relative z-10 w-full p-[clamp(18px,3svh,28px)] text-[#FFF1E0]"
      >
        <h2 className="font-heading text-[clamp(20px,3svh,26px)] text-[#FFF1E0]">
          {content.ui.thankYouTitle}
        </h2>
        <HeadingDivider light />
        <p className="mt-[clamp(10px,1.8svh,16px)] text-[clamp(14px,2.05svh,16px)] leading-relaxed text-[#FFF1E0]">
          {content.closing}
        </p>

        <div className="mx-auto my-[clamp(10px,1.8svh,18px)] h-px w-16 bg-gradient-to-r from-transparent via-[#F4D27A]/80 to-transparent" />

        <p className="font-heading text-[clamp(10px,1.4svh,12px)] uppercase tracking-[0.18em] text-[#F4D27A]">
          {content.ui.warmlyWelcomedBy}
        </p>
        <p className="mt-[clamp(4px,0.8svh,8px)] text-[clamp(13.5px,1.95svh,16px)] leading-relaxed text-[#FFF1E0]/95">
          {content.familyList}
        </p>

        <button
          type="button"
          onClick={handleShareWhatsApp}
          className="mt-[clamp(12px,2.2svh,22px)] inline-flex items-center justify-center gap-2 rounded-full border border-[#F4D27A] bg-[#8E1B2F] px-5 py-[clamp(8px,1.35svh,11px)] font-heading text-[clamp(11px,1.5svh,12px)] uppercase tracking-[0.15em] text-[#FFF1E0] shadow-[var(--shadow-paper-sm)] transition hover:bg-[#7A1628] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F4D27A]"
        >
          <Share2 className="h-4 w-4 text-[#F4D27A]" aria-hidden="true" />
          {content.ui.shareOnWhatsApp}
        </button>

        <div className="mt-[clamp(14px,2.5svh,24px)] flex flex-col items-center">
          <span className="font-heading text-[clamp(10px,1.4svh,12px)] uppercase tracking-[0.2em] text-[#FFF1E0]/85">
            {lang === 'mr' ? 'सस्नेह,' : 'With love,'}
          </span>
          <p
            className={
              lang === 'mr'
                ? 'mt-1 font-marathi text-[clamp(24px,3.6svh,30px)] text-[#F4D27A]'
                : 'mt-1 whitespace-nowrap font-script text-[clamp(34px,5.2svh,46px)] leading-none text-[#F4D27A]'
            }
          >
            {content.coupleDisplay}
          </p>
        </div>
        <p className="mt-1.5 font-heading text-[clamp(10px,1.4svh,12px)] tracking-[0.18em] text-[#FFF1E0]/90">
          {INVITE_META.hashtag}
        </p>
      </motion.div>
    </footer>
  );
}
