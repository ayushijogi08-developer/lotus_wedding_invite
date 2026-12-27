import { motion, useReducedMotion } from 'framer-motion';
import { POND_ASSETS } from '../../data/assets';
import { INVITE_CONTENT, type Language } from '../../data/invite';
import { LOTUS_EASE, REVEAL_DURATION, VIEWPORT_ONCE } from '../../utils/motion';
import { HeadingDivider } from '../HeadingDivider';
import { PageScrollArrow } from '../PageScrollArrow';
import { PondSectionBackdrop } from '../PondSectionBackdrop';

interface SectionProps {
  lang: Language;
}

export function FamilyBlessingsSection({ lang }: SectionProps) {
  const prefersReducedMotion = useReducedMotion();
  const content = INVITE_CONTENT[lang];

  const fadeUp = (index: number) => ({
    initial: prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: 12 },
    whileInView: { opacity: 1, y: 0 },
    viewport: VIEWPORT_ONCE,
    transition: {
      duration: 0.45,
      delay: prefersReducedMotion ? 0 : index * 0.05,
      ease: LOTUS_EASE,
    },
  });

  return (
    <section
      id="invitation"
      className="snap-page relative flex w-full shrink-0 flex-col items-center justify-center overflow-hidden px-5 pt-[clamp(56px,9svh,76px)] pb-[clamp(44px,7svh,60px)]"
    >
      {/* Full invite-bg blended with soft warm gradients */}
      <PondSectionBackdrop
        src={POND_ASSETS.inviteBg}
        overlayClassName="bg-gradient-to-b from-[#FFF1E0]/75 via-transparent via-18% to-[#FFF1E0]/75"
      />

      {/* Text directly on the background, no box */}
      <motion.div
        initial={{ opacity: 0, y: prefersReducedMotion ? 0 : 18 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={VIEWPORT_ONCE}
        transition={{ duration: REVEAL_DURATION, ease: LOTUS_EASE }}
        className="relative z-10 w-full px-2"
      >
        {/* Soft glow with no edges, to keep the text readable */}
        <span
          aria-hidden="true"
          className="pointer-events-none absolute -inset-x-8 -inset-y-12 bg-[radial-gradient(closest-side,rgba(255,241,224,0.95)_55%,rgba(255,241,224,0))]"
        />

        <div className="relative z-10 flex flex-col items-center text-center">
          <div className="heading-glow rounded-full px-4 py-1">
            <motion.h2
              {...fadeUp(0)}
              className="font-heading text-[clamp(16px,2.4svh,20px)] uppercase tracking-[0.14em] text-[#8E1B2F]"
            >
              {content.ui.familyHeading}
            </motion.h2>
          </div>

          <motion.div {...fadeUp(1)}>
            <HeadingDivider />
          </motion.div>

          <motion.p
            {...fadeUp(2)}
            className="mt-[clamp(10px,1.8svh,18px)] text-[clamp(13.5px,2svh,16px)] leading-relaxed text-[#4A2A20]"
          >
            {content.introLine}
          </motion.p>

          <motion.p
            {...fadeUp(3)}
            className="mt-[clamp(10px,2svh,20px)] text-[clamp(14px,2.1svh,16px)] font-medium leading-snug text-[#4A2A20]"
          >
            {content.groomFamilyText}
          </motion.p>

          <motion.span
            {...fadeUp(4)}
            className="my-[clamp(4px,0.8svh,8px)] font-heading text-[clamp(11px,1.6svh,13px)] uppercase tracking-[0.18em] text-[#C2185B]"
          >
            {content.ui.withDivider}
          </motion.span>

          <motion.p
            {...fadeUp(5)}
            className="text-[clamp(14px,2.1svh,16px)] font-medium leading-snug text-[#4A2A20]"
          >
            {content.brideFamilyText}
          </motion.p>

          <motion.blockquote
            {...fadeUp(6)}
            className="mt-[clamp(10px,2svh,20px)] border-t border-[#C9982F]/35 pt-[clamp(10px,1.8svh,16px)] text-[clamp(13.5px,2svh,16px)] italic leading-relaxed text-[#4A2A20]"
          >
            “{content.quote}”
          </motion.blockquote>
        </div>
      </motion.div>

      <PageScrollArrow lang={lang} />
    </section>
  );
}
