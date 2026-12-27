import { useEffect, useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { POND_ASSETS } from '../../data/assets';
import { INVITE_CONTENT, type Language } from '../../data/invite';
import { PageScrollArrow } from '../PageScrollArrow';
import { PondSectionBackdrop } from '../PondSectionBackdrop';

export function GallerySection({ lang }: { lang: Language }) {
  const still = useReducedMotion();
  const content = INVITE_CONTENT[lang];
  const total = Math.min(content.gallery.length, POND_ASSETS.gallery.length);
  const [top, setTop] = useState(0);
  const next = () => setTop((t) => (t + 1) % total);

  useEffect(() => {
    if (still) return;
    const timer = window.setTimeout(() => setTop((t) => (t + 1) % total), 3500);
    return () => window.clearTimeout(timer);
  }, [top, still, total]);

  return (
    <section
      id="gallery"
      className="snap-page relative flex w-full shrink-0 flex-col items-center justify-center overflow-hidden px-5 pt-[clamp(60px,10svh,90px)] pb-[clamp(44px,7svh,60px)] text-center"
    >
      <PondSectionBackdrop src={POND_ASSETS.duskBg} overlayClassName="bg-[#4A0A18]/80" />

      <div className="relative z-10">
        <p className="text-xs uppercase tracking-[0.3em] text-[#FFF1E0]">{content.ui.gallerySubheading}</p>
        <h2 className="font-heading text-[clamp(22px,3.4svh,30px)] text-[#FFE3A3]">{content.ui.galleryHeading}</h2>
      </div>

      <div className="relative z-10 mt-[clamp(20px,4svh,40px)] h-[50svh] w-[34svh] max-w-[78%]">
        {POND_ASSETS.gallery.slice(0, total).map((src, i) => {
          const place = (i - top + total) % total;
          const isTop = place === 0;
          return (
            <motion.div
              key={src}
              className={`absolute inset-0 flex touch-pan-y select-none flex-col rounded-md bg-[#FFF8EC] p-2.5 pb-0 shadow-[0_18px_34px_rgba(0,0,0,0.45)] ${
                isTop ? 'cursor-grab active:cursor-grabbing' : ''
              }`}
              style={{ zIndex: total - place }}
              animate={{
                rotate: [0, -7, 6, -4][place] ?? 0,
                x: [0, -14, 16, -8][place] ?? 0,
                y: place * 6,
                scale: 1 - place * 0.03,
              }}
              transition={{ type: 'spring', stiffness: 120, damping: 16 }}
              drag={isTop ? 'x' : false}
              dragConstraints={{ left: 0, right: 0 }}
              dragElastic={0.8}
              onDragEnd={(_, info) => {
                if (info.offset.x < -60 || info.velocity.x < -400) next();
                else if (info.offset.x > 60 || info.velocity.x > 400) {
                  setTop((t) => (t - 1 + total) % total);
                }
              }}
              onTap={() => {
                if (isTop) next();
              }}
            >
              <img
                src={src}
                alt={content.gallery[i].caption}
                draggable={false}
                className="pointer-events-none min-h-0 w-full flex-1 rounded-sm object-cover"
              />
              <span className="py-2.5 font-heading text-[clamp(14px,2.1svh,17px)] text-[#8E1B2F]">
                {content.gallery[i].caption}
              </span>
            </motion.div>
          );
        })}
      </div>

      <p className="relative z-10 mt-[clamp(20px,3.5svh,34px)] text-xs tracking-[0.2em] text-[#FFF1E0]/85">
        {top + 1} / {total}
      </p>

      <PageScrollArrow lang={lang} light />
    </section>
  );
}
