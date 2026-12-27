import { useEffect, useState, type FocusEvent, type FormEvent } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { Check, Send } from 'lucide-react';
import { POND_ASSETS } from '../../data/assets';
import { INVITE_CONTENT, INVITE_META, type Language } from '../../data/invite';
import { LOTUS_EASE, REVEAL_DURATION, VIEWPORT_ONCE } from '../../utils/motion';
import { HeadingDivider } from '../HeadingDivider';
import { PageScrollArrow } from '../PageScrollArrow';
import { PondSectionBackdrop } from '../PondSectionBackdrop';

interface SectionProps {
  lang: Language;
}

export function RsvpSection({ lang }: SectionProps) {
  const prefersReducedMotion = useReducedMotion();
  const content = INVITE_CONTENT[lang];

  const [name, setName] = useState('');
  const [attending, setAttending] = useState<boolean>(true);
  const [guests, setGuests] = useState<number>(2);
  const [selectedEvents, setSelectedEvents] = useState<string[]>(() =>
    content.events.map((e) => e.id)
  );
  const [submitted, setSubmitted] = useState(false);
  const [keyboardOpen, setKeyboardOpen] = useState(false);

  useEffect(() => {
    const vv = window.visualViewport;
    if (!vv) return;
    const onResize = () => {
      setKeyboardOpen(vv.height < window.innerHeight * 0.78);
    };
    vv.addEventListener('resize', onResize);
    return () => vv.removeEventListener('resize', onResize);
  }, []);

  const handleFocusCapture = (e: FocusEvent<HTMLElement>) => {
    const tag = e.target.tagName;
    if (tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT') {
      setKeyboardOpen(true);
    }
  };

  const handleBlurCapture = () => {
    window.setTimeout(() => {
      const activeTag = document.activeElement?.tagName;
      if (activeTag !== 'INPUT' && activeTag !== 'TEXTAREA' && activeTag !== 'SELECT') {
        const vv = window.visualViewport;
        if (!vv || vv.height >= window.innerHeight * 0.78) {
          setKeyboardOpen(false);
        }
      }
    }, 120);
  };

  const toggleEvent = (id: string) => {
    setSelectedEvents((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const guestName = name.trim() || 'Guest';
    const attendingText = attending
      ? 'Yes, joyfully attending'
      : 'Regretfully unable to attend';
    const eventNames = content.events
      .filter((ev) => selectedEvents.includes(ev.id))
      .map((ev) => ev.name)
      .join(', ');

    const lines = [
      `Hello! RSVP for ${INVITE_META.brand} (${content.coupleDisplay})`,
      `Name: ${guestName}`,
      `Attending: ${attendingText}`,
      ...(attending
        ? [
            `Guests: ${guests}`,
            `Functions: ${eventNames || 'All celebrations'}`,
          ]
        : []),
    ];

    const waUrl = `https://wa.me/${INVITE_META.rsvpPhone}?text=${encodeURIComponent(
      lines.join('\n')
    )}`;
    window.open(waUrl, '_blank', 'noopener,noreferrer');
    setSubmitted(true);
  };

  return (
    <section
      id="rsvp"
      onFocusCapture={handleFocusCapture}
      onBlurCapture={handleBlurCapture}
      className={`snap-page relative flex w-full shrink-0 flex-col items-center px-4 pt-[clamp(52px,8.5svh,76px)] pb-[clamp(40px,6.5svh,54px)] ${
        keyboardOpen
          ? 'justify-start overflow-y-auto'
          : 'justify-center overflow-hidden'
      }`}
    >
      {/* Full events-bg blended smoothly into dusk maroon closing */}
      <PondSectionBackdrop
        src={POND_ASSETS.eventsBg}
        overlayClassName="bg-gradient-to-b from-[#FFF1E0]/75 via-transparent via-18% to-[#8E1B2F]/55"
      />

      <motion.div
        initial={{ opacity: 0, y: prefersReducedMotion ? 0 : 16 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={VIEWPORT_ONCE}
        transition={{ duration: REVEAL_DURATION, ease: LOTUS_EASE }}
        className="relative z-10 w-full rounded-2xl border border-[#C9982F]/70 bg-[#FFF1E0]/95 p-[clamp(14px,2.4svh,24px)] shadow-[var(--shadow-paper-lg)]"
      >
        <span
          aria-hidden="true"
          className="pointer-events-none absolute inset-[5px] rounded-[11px] border border-[#C9982F]/45"
        />

        <div className="heading-glow relative z-10 rounded-2xl px-3 py-0.5 text-center">
          <p className="font-heading text-[clamp(10px,1.35svh,12px)] uppercase tracking-[0.2em] text-[#C2185B]">
            {content.ui.rsvpSubheading}
          </p>
          <h2 className="mt-0.5 font-heading text-[clamp(18px,2.7svh,22px)] text-[#8E1B2F]">
            {content.ui.rsvpHeading}
          </h2>
          <HeadingDivider />
        </div>

        <form
          onSubmit={handleSubmit}
          className="relative z-10 mt-[clamp(8px,1.4svh,16px)] flex flex-col gap-[clamp(7px,1.3svh,14px)]"
        >
          <div>
            <label
              htmlFor="rsvp-name"
              className="block font-heading text-[clamp(10px,1.4svh,12px)] uppercase tracking-wider text-[#4A2A20]"
            >
              {content.ui.rsvpNameLabel}
            </label>
            <input
              id="rsvp-name"
              type="text"
              required
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder={content.ui.rsvpNamePlaceholder}
              className="mt-1 w-full rounded-xl border border-[#C9982F]/60 bg-white/80 px-3 py-[clamp(6px,1svh,9px)] text-[clamp(13px,1.85svh,15px)] text-[#4A2A20] placeholder:text-[#4A2A20]/45 focus:border-[#8E1B2F] focus:outline-none focus:ring-2 focus:ring-[#C9982F]/35"
            />
          </div>

          <div>
            <span className="block font-heading text-[clamp(10px,1.4svh,12px)] uppercase tracking-wider text-[#4A2A20]">
              {content.ui.rsvpAttendingLabel}
            </span>
            <div className="mt-1 grid grid-cols-2 gap-2">
              <button
                type="button"
                onClick={() => setAttending(true)}
                className={`rounded-xl border px-2.5 py-[clamp(6px,1svh,9px)] text-[clamp(12px,1.65svh,14px)] font-medium transition ${
                  attending
                    ? 'border-[#C9982F] bg-[#8E1B2F] text-[#FFF1E0] shadow-[var(--shadow-paper-sm)]'
                    : 'border-[#C9982F]/55 bg-[#FFF1E0] text-[#4A2A20] hover:bg-[#F4A11D]/15'
                }`}
              >
                {content.ui.rsvpYes}
              </button>
              <button
                type="button"
                onClick={() => setAttending(false)}
                className={`rounded-xl border px-2.5 py-[clamp(6px,1svh,9px)] text-[clamp(12px,1.65svh,14px)] font-medium transition ${
                  !attending
                    ? 'border-[#C9982F] bg-[#8E1B2F] text-[#FFF1E0] shadow-[var(--shadow-paper-sm)]'
                    : 'border-[#C9982F]/55 bg-[#FFF1E0] text-[#4A2A20] hover:bg-[#F4A11D]/15'
                }`}
              >
                {content.ui.rsvpNo}
              </button>
            </div>
          </div>

          {attending && (
            <>
              <div className="flex items-center justify-between rounded-xl border border-[#C9982F]/50 bg-white/65 px-3 py-[clamp(5px,0.9svh,8px)]">
                <label
                  htmlFor="rsvp-guests"
                  className="font-heading text-[clamp(10px,1.4svh,12px)] uppercase tracking-wider text-[#4A2A20]"
                >
                  {content.ui.rsvpGuestsLabel}
                </label>
                <select
                  id="rsvp-guests"
                  value={guests}
                  onChange={(e) => setGuests(Number(e.target.value))}
                  className="rounded-lg border border-[#C9982F]/60 bg-[#FFF1E0] px-2.5 py-0.5 text-[clamp(13px,1.85svh,15px)] font-medium text-[#8E1B2F] focus:border-[#8E1B2F] focus:outline-none"
                >
                  {[1, 2, 3, 4, 5, 6, 7, 8].map((num) => (
                    <option key={num} value={num}>
                      {num}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <span className="block font-heading text-[clamp(10px,1.4svh,12px)] uppercase tracking-wider text-[#4A2A20]">
                  {content.ui.rsvpFunctionsLabel}
                </span>
                <div className="mt-1 flex flex-wrap gap-1.5">
                  {content.events.map((ev) => {
                    const active = selectedEvents.includes(ev.id);
                    return (
                      <button
                        key={ev.id}
                        type="button"
                        onClick={() => toggleEvent(ev.id)}
                        className={`inline-flex items-center gap-1 rounded-full border px-2.5 py-[clamp(3px,0.6svh,6px)] text-[clamp(11px,1.5svh,13px)] font-medium transition ${
                          active
                            ? 'border-[#C9982F] bg-[#C2185B] text-[#FFF1E0] shadow-[var(--shadow-paper-sm)]'
                            : 'border-[#C9982F]/50 bg-[#FFF1E0] text-[#4A2A20] hover:bg-[#F4A11D]/15'
                        }`}
                      >
                        {active && (
                          <Check className="h-3 w-3 text-[#FFF1E0]" aria-hidden="true" />
                        )}
                        <span>{ev.name}</span>
                      </button>
                    );
                  })}
                </div>
              </div>
            </>
          )}

          <button
            type="submit"
            className="mt-0.5 inline-flex w-full items-center justify-center gap-2 rounded-full border border-[#C9982F] bg-[#8E1B2F] px-4 py-[clamp(8px,1.35svh,11px)] font-heading text-[clamp(11px,1.5svh,12px)] uppercase tracking-[0.16em] text-[#FFF1E0] shadow-[var(--shadow-paper-sm)] transition hover:bg-[#7A1628] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C9982F]"
          >
            <Send className="h-3.5 w-3.5 text-[#F4A11D]" aria-hidden="true" />
            {content.ui.rsvpSubmit}
          </button>
        </form>

        {submitted && (
          <div className="relative z-10 mt-2.5 overflow-hidden rounded-xl border border-[#C9982F]/55 bg-[#F4A11D]/15 px-3 py-2 text-center">
            <p className="relative z-10 text-[clamp(12px,1.7svh,14px)] font-medium text-[#4A2A20]">
              {content.ui.rsvpConfirmation}
            </p>
          </div>
        )}
      </motion.div>

      <PageScrollArrow lang={lang} />
    </section>
  );
}
