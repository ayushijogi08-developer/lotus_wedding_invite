import { motion, useReducedMotion } from 'framer-motion';
import { POND_ASSETS } from '../../data/assets';
import { INVITE_CONTENT, type Language } from '../../data/invite';
import { LOTUS_EASE } from '../../utils/motion';
import { HeadingDivider } from '../HeadingDivider';
import { PageScrollArrow } from '../PageScrollArrow';
import { PondSectionBackdrop } from '../PondSectionBackdrop';

export function StorySection({ lang }: { lang: Language }) {
  const still = useReducedMotion();
  const content = INVITE_CONTENT[lang];

  return (
    <section
      id="story"
      className="snap-page relative flex w-full shrink-0 flex-col items-center justify-center overflow-hidden px-5 pt-[clamp(60px,10svh,90px)] pb-[clamp(44px,7svh,60px)]"
    >
      <PondSectionBackdrop src={POND_ASSETS.inviteBg} overlayClassName="bg-[#FFF1E0]/65" />

      <div className="relative z-10 text-center">
        <p className="text-xs uppercase tracking-[0.2em] text-[#C2185B]">{content.ui.storySubheading}</p>
        <h2 className="font-heading text-[clamp(21px,3.2svh,28px)] text-[#8E1B2F]">{content.ui.storyHeading}</h2>
        <HeadingDivider />
      </div>

      <div className="relative z-10 mt-[clamp(10px,2svh,20px)] w-full">
        <motion.span
          aria-hidden="true"
          className="absolute bottom-2 left-1/2 top-2 w-0.5 origin-top -translate-x-1/2 bg-[#C9982F]"
          initial={{ scaleY: still ? 1 : 0 }}
          whileInView={{ scaleY: 1 }}
          viewport={{ amount: 0.5 }}
          transition={{ duration: 2.2, ease: 'easeInOut' }}
        />

        {content.story.map((chapter, i) => {
          const left = i % 2 === 0;
          return (
            <motion.article
              key={chapter.id}
              initial={{ opacity: 0, x: still ? 0 : left ? -50 : 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ amount: 0.5 }}
              transition={{ duration: 0.8, delay: 0.3 + i * 0.6, ease: LOTUS_EASE }}
              className={`relative flex py-[clamp(8px,1.8svh,18px)] ${left ? 'justify-start' : 'justify-end'}`}
            >
              <span
                aria-hidden="true"
                className="absolute left-1/2 top-1/2 h-4 w-4 -translate-x-1/2 -translate-y-1/2 rotate-45 border-2 border-[#C9982F] bg-[#8E1B2F]"
              />
              <div className={`w-[44%] ${left ? 'text-right' : 'text-left'}`}>
                <p className="text-[10px] uppercase tracking-[0.16em] text-[#C2185B]">{chapter.year}</p>
                <h3 className="font-heading text-[clamp(16px,2.4svh,20px)] leading-tight text-[#8E1B2F]">{chapter.title}</h3>
                <p className="mt-1 text-[clamp(11.5px,1.65svh,13.5px)] leading-snug text-[#4A2A20]">{chapter.caption}</p>
              </div>
            </motion.article>
          );
        })}
      </div>

      <PageScrollArrow lang={lang} />
    </section>
  );
}
