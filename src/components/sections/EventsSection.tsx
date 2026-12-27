import { motion, useReducedMotion, type Variants } from 'framer-motion';
import { CalendarPlus, MapPin } from 'lucide-react';
import { POND_ASSETS } from '../../data/assets';
import { INVITE_CONTENT, type Language } from '../../data/invite';
import { downloadWeddingIcs } from '../../utils/calendar';
import { LOTUS_EASE } from '../../utils/motion';
import { PageScrollArrow } from '../PageScrollArrow';
import { PondSectionBackdrop } from '../PondSectionBackdrop';

const IMAGES: Record<string, string> = {
  'haldi-sangeet': '/images/event-haldi.webp',
  wedding: '/images/event-wedding.webp',
  reception: '/images/event-reception.webp',
};

const group: Variants = { hidden: {}, show: { transition: { staggerChildren: 0.18 } } };
const rise: Variants = {
  hidden: { opacity: 0, y: 34 },
  show: { opacity: 1, y: 0, transition: { duration: 0.9, ease: LOTUS_EASE } },
};

export function EventsSection({ lang }: { lang: Language }) {
  const still = useReducedMotion();
  const content = INVITE_CONTENT[lang];
  const dates = Array.from(new Set(content.events.map((e) => e.date)));

  return (
    <>
      {dates.map((date, day) => {
        const events = content.events.filter((e) => e.date === date);
        const dark = day % 2 === 1;
        const single = events.length === 1;
        const title = dark ? 'text-[#FFE3A3]' : 'text-[#8E1B2F]';
        const body = dark ? 'text-[#FFF1E0]' : 'text-[#4A2A20]';
        const dayLabel = lang === 'mr' ? `दिवस ${day === 0 ? '१' : '२'}` : `Day ${day + 1}`;

        return (
          <section
            key={date}
            id={day === 0 ? 'events' : `events-day-${day + 1}`}
            className="snap-page relative flex w-full shrink-0 flex-col items-center justify-center overflow-hidden px-5 pt-[clamp(56px,9svh,80px)] pb-[clamp(40px,6svh,56px)] text-center"
          >
            <PondSectionBackdrop
              src={dark ? POND_ASSETS.duskBg : POND_ASSETS.eventsBg}
              overlayClassName={dark ? 'bg-[#5A0E1B]/80' : 'bg-[#FFF1E0]/70'}
            />

            {!still &&
              Array.from({ length: 7 }, (_, i) => (
                <motion.span
                  key={i}
                  aria-hidden="true"
                  className="pointer-events-none absolute -top-4 z-[5] h-3 w-2 rounded-full bg-[#F4A11D]/80"
                  style={{ left: i < 4 ? `${2 + i * 3}%` : `${86 + (i - 4) * 4}%` }}
                  animate={{ y: ['0svh', '105svh'], x: [0, 14, -10, 0], rotate: [0, 360] }}
                  transition={{ duration: 7 + (i % 3) * 2, delay: i * 0.9, repeat: Infinity, ease: 'linear' }}
                />
              ))}

            <motion.div
              variants={group}
              initial={still ? 'show' : 'hidden'}
              whileInView="show"
              viewport={{ amount: 0.5 }}
              className="relative z-10 flex w-full flex-col items-center"
            >
              <motion.p variants={rise} className={`font-heading text-xs uppercase tracking-[0.3em] ${body}`}>
                {dayLabel}
              </motion.p>
              <motion.h2 variants={rise} className={`font-heading text-[clamp(24px,3.8svh,34px)] ${title}`}>
                {date}
              </motion.h2>
              <motion.span variants={rise} className="my-[clamp(6px,1.2svh,12px)] h-px w-24 bg-gradient-to-r from-transparent via-[#C9982F] to-transparent" />

              <div className="flex w-full flex-col gap-[clamp(14px,3svh,30px)]">
                {events.map((ev, i) => (
                  <motion.article
                    key={ev.id}
                    variants={rise}
                    className={
                      single
                        ? 'flex flex-col items-center'
                        : `flex items-center gap-3 ${i % 2 ? 'flex-row-reverse' : ''}`
                    }
                  >
                    <motion.div
                      animate={
                        still
                          ? undefined
                          : {
                              boxShadow: [
                                '0 0 8px rgba(244,210,122,0.3)',
                                '0 0 28px rgba(244,210,122,0.85)',
                                '0 0 8px rgba(244,210,122,0.3)',
                              ],
                            }
                      }
                      transition={{ duration: 3.5, repeat: Infinity }}
                      className={`shrink-0 overflow-hidden rounded-t-full rounded-b-2xl border-2 border-[#C9982F] bg-[#FFF1E0] p-1 ${
                        single ? 'h-[36svh] w-[27svh] max-w-full' : 'h-[clamp(128px,21svh,188px)] w-[clamp(92px,15svh,134px)]'
                      }`}
                    >
                      <div className="h-full w-full overflow-hidden rounded-t-full rounded-b-xl">
                        <motion.img
                          src={IMAGES[ev.id]}
                          alt=""
                          animate={still ? undefined : { scale: [1, 1.14, 1] }}
                          transition={{ duration: 14, repeat: Infinity, ease: 'easeInOut' }}
                          className="h-full w-full object-cover"
                        />
                      </div>
                    </motion.div>

                    <div className={single ? 'mt-[clamp(8px,1.6svh,16px)]' : 'min-w-0 flex-1'}>
                      <h3 className={`font-heading leading-tight ${title} ${single ? 'text-[clamp(20px,3.2svh,28px)]' : 'text-[clamp(18px,2.7svh,23px)]'}`}>
                        {ev.name}
                      </h3>
                      <p className={`mt-1 text-[clamp(13px,1.9svh,15px)] font-semibold ${body}`}>{ev.time}</p>
                      <p className={`text-[clamp(12px,1.7svh,14px)] ${body}`}>{ev.venue}</p>
                      {ev.note && (
                        <p className={`mt-1 text-[clamp(11px,1.5svh,13px)] italic ${body}`}>{ev.note}</p>
                      )}
                      <div className="mt-2 flex flex-wrap justify-center gap-1.5">
                        <a
                          href={ev.mapUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1 rounded-full border border-[#C9982F] bg-[#8E1B2F] px-3 py-1 text-[11px] text-[#FFF1E0]"
                        >
                          <MapPin className="h-3 w-3" aria-hidden="true" />
                          {content.ui.viewOnMap}
                        </a>
                        <button
                          type="button"
                          onClick={() => downloadWeddingIcs(ev)}
                          className="inline-flex items-center gap-1 rounded-full border border-[#C9982F] bg-[#FFF1E0] px-3 py-1 text-[11px] text-[#8E1B2F]"
                        >
                          <CalendarPlus className="h-3 w-3" aria-hidden="true" />
                          {content.ui.addToCalendar}
                        </button>
                      </div>
                    </div>
                  </motion.article>
                ))}
              </div>
            </motion.div>

            <PageScrollArrow lang={lang} light={dark} />
          </section>
        );
      })}
    </>
  );
}
