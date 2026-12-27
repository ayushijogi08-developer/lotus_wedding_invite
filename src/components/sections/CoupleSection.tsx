import { useState } from 'react';
import { motion, useReducedMotion, type Variants } from 'framer-motion';
import { POND_ASSETS } from '../../data/assets';
import { INVITE_CONTENT, type Language } from '../../data/invite';
import { LOTUS_EASE, VIEWPORT_ONCE } from '../../utils/motion';
import { HeadingDivider } from '../HeadingDivider';
import { PageScrollArrow } from '../PageScrollArrow';
import { PondSectionBackdrop } from '../PondSectionBackdrop';

interface SectionProps {
  lang: Language;
}

interface PortraitCardProps {
  name: string;
  roleLabel: string;
  parentsLines: readonly string[];
  photoSrc: string;
  side: 'left' | 'right';
  portraitDelay: number;
  textDelay: number;
  lang: Language;
  reducedMotion: boolean | null;
}

const SPARKLE_POSITIONS = [
  { x: -20, y: -18, size: 10, delay: 0.52 },
  { x: 20, y: -16, size: 8, delay: 0.6 },
  { x: -18, y: 18, size: 7, delay: 0.66 },
  { x: 19, y: 17, size: 9, delay: 0.56 },
] as const;

function GoldSparkle({
  x,
  y,
  size,
  delay,
  reducedMotion,
}: {
  x: number;
  y: number;
  size: number;
  delay: number;
  reducedMotion: boolean | null;
}) {
  if (reducedMotion) return null;

  return (
    <motion.svg
      aria-hidden="true"
      viewBox="0 0 24 24"
      width={size}
      height={size}
      style={{ left: '50%', top: '50%', marginLeft: -size / 2, marginTop: -size / 2 }}
      className="pointer-events-none absolute text-[#F4D27A] drop-shadow-[0_0_4px_rgba(244,161,29,0.75)]"
      initial={{ opacity: 0, scale: 0, x: 0, y: 0, rotate: 0 }}
      whileInView={{
        opacity: [0, 1, 0.85, 0],
        scale: [0, 1.25, 0.9, 0],
        x,
        y,
        rotate: 45,
      }}
      viewport={VIEWPORT_ONCE}
      transition={{ duration: 1.15, delay, ease: 'easeOut' }}
    >
      <path
        fill="currentColor"
        d="M12 0L14.6 9.4L24 12L14.6 14.6L12 24L9.4 14.6L0 12L9.4 9.4Z"
      />
    </motion.svg>
  );
}

function CouplePortrait({
  photoSrc,
  name,
  side,
  delay,
  reducedMotion,
}: {
  photoSrc: string;
  name: string;
  side: 'left' | 'right';
  delay: number;
  reducedMotion: boolean | null;
}) {
  const [missing, setMissing] = useState(false);

  if (missing) return null;

  const variants: Variants = {
    hidden: reducedMotion
      ? { opacity: 0 }
      : { opacity: 0, x: side === 'left' ? -24 : 24, y: 28 },
    visible: {
      opacity: 1,
      x: 0,
      y: 0,
      transition: { duration: 0.75, delay, ease: LOTUS_EASE },
    },
  };

  return (
    <motion.div
      variants={variants}
      initial="hidden"
      whileInView="visible"
      viewport={VIEWPORT_ONCE}
      className="w-[45%] shrink-0"
    >
      {/* Arched-top dome with double gold border and soft shadow */}
      <div className="rounded-t-full rounded-b-2xl border-[1.5px] border-[#C9982F] bg-[#FFF1E0]/55 p-[3px] shadow-[0_12px_28px_-8px_rgba(74,42,32,0.24),0_4px_10px_-2px_rgba(201,152,47,0.22)]">
        <div className="aspect-[3/4] w-full overflow-hidden rounded-t-full rounded-b-[13px] border border-[#C9982F]/85 bg-[#F7E5CE]">
          <img
            src={photoSrc}
            alt={name}
            loading="lazy"
            decoding="async"
            onError={() => setMissing(true)}
            className="h-full w-full object-cover object-top"
          />
        </div>
      </div>
    </motion.div>
  );
}

function CoupleDetails({
  name,
  roleLabel,
  parentsLines,
  delay,
  lang,
  reducedMotion,
}: Pick<
  PortraitCardProps,
  'name' | 'roleLabel' | 'parentsLines' | 'lang' | 'reducedMotion'
> & { delay: number }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: reducedMotion ? 0 : 12 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={VIEWPORT_ONCE}
      transition={{ duration: 0.65, delay, ease: LOTUS_EASE }}
      className="w-[45%] shrink-0 text-center"
    >
      <p className="font-heading text-[11px] uppercase tracking-[0.18em] text-[#C2185B]">
        {roleLabel}
      </p>
      <h3
        className={
          lang === 'mr'
            ? 'mt-1 font-marathi text-[36px] font-normal leading-[1.15] text-[#8E1B2F]'
            : 'mt-0.5 font-script text-[40px] leading-[1.05] text-[#8E1B2F]'
        }
      >
        {name}
      </h3>
      <p className="mt-1.5 text-[13px] leading-[1.35] text-[#4A2A20]/90">
        {parentsLines.map((line) => (
          <span key={line} className="block">
            {line}
          </span>
        ))}
      </p>
    </motion.div>
  );
}

export function CoupleSection({ lang }: SectionProps) {
  const prefersReducedMotion = useReducedMotion();
  const content = INVITE_CONTENT[lang];

  return (
    <section
      id="couple"
      className="snap-page relative flex w-full shrink-0 flex-col items-center justify-between overflow-hidden px-3 pt-[clamp(66px,11.5svh,94px)] pb-[clamp(52px,8.5svh,76px)]"
    >
      {/* Full couple-bg with no white washed-out overlay */}
      <PondSectionBackdrop
        src={POND_ASSETS.coupleBg}
        overlayClassName="bg-transparent"
      />

      {/* Heading clearly below the toran */}
      <motion.div
        initial={{ opacity: 0, y: prefersReducedMotion ? 0 : 10 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={VIEWPORT_ONCE}
        transition={{ duration: 0.7, ease: LOTUS_EASE }}
        className="relative z-10 text-center"
      >
        <h2 className="font-heading text-[clamp(22px,3.6svh,28px)] font-normal text-[#8E1B2F]">
          {content.ui.coupleHeading}
        </h2>
        <HeadingDivider />
      </motion.div>

      {/* Main couple showcase: portraits + overlapping "&" + names & parents */}
      <div className="relative z-10 my-auto flex w-full flex-col items-center py-1">
        {/* Portraits row with overlapping "&" gold circle */}
        <div className="relative flex w-full items-center justify-center gap-3">
          <CouplePortrait
            photoSrc={POND_ASSETS.groom}
            name={content.groom}
            side="left"
            delay={0.08}
            reducedMotion={prefersReducedMotion}
          />

          <CouplePortrait
            photoSrc={POND_ASSETS.bride}
            name={content.bride}
            side="right"
            delay={0.16}
            reducedMotion={prefersReducedMotion}
          />

          {/* Small gold circle with "&" + gold sparkle */}
          <div className="pointer-events-none absolute left-1/2 top-1/2 z-20 -translate-x-1/2 -translate-y-1/2">
            {SPARKLE_POSITIONS.map((s, idx) => (
              <GoldSparkle
                key={idx}
                x={s.x}
                y={s.y}
                size={s.size}
                delay={s.delay}
                reducedMotion={prefersReducedMotion}
              />
            ))}
            <motion.div
              initial={{ opacity: 0, scale: prefersReducedMotion ? 1 : 0.6 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={VIEWPORT_ONCE}
              transition={{ duration: 0.55, delay: 0.5, ease: LOTUS_EASE }}
              aria-hidden="true"
              className="flex h-9 w-9 items-center justify-center rounded-full border border-[#F4D27A] bg-gradient-to-br from-[#F4D27A] via-[#C9982F] to-[#A6791E] font-heading text-base font-semibold text-[#5A0E1B] ring-2 ring-[#FFF1E0]/90 shadow-[0_4px_12px_rgba(74,42,32,0.28)]"
            >
              &amp;
            </motion.div>
          </div>
        </div>

        {/* Details row aligned under each portrait */}
        <div className="mt-[clamp(10px,1.8svh,16px)] flex w-full items-start justify-center gap-3">
          <CoupleDetails
            name={content.groom}
            roleLabel={content.ui.groomLabel}
            parentsLines={content.groomParentsLines}
            delay={0.72}
            lang={lang}
            reducedMotion={prefersReducedMotion}
          />

          <CoupleDetails
            name={content.bride}
            roleLabel={content.ui.brideLabel}
            parentsLines={content.brideParentsLines}
            delay={0.8}
            lang={lang}
            reducedMotion={prefersReducedMotion}
          />
        </div>
      </div>

      <PageScrollArrow lang={lang} />
    </section>
  );
}
