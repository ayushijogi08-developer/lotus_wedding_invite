import { useEffect, useRef, useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { POND_ASSETS } from '../../data/assets';
import { INVITE_CONTENT, INVITE_META, type Language } from '../../data/invite';
import { useCountdown } from '../../hooks/useCountdown';
import { HeadingDivider } from '../HeadingDivider';
import { PondSectionBackdrop } from '../PondSectionBackdrop';

interface SectionProps {
  lang: Language;
}

export function CountdownSection({ lang }: SectionProps) {
  const prefersReducedMotion = useReducedMotion();
  const timeLeft = useCountdown(INVITE_META.countdownTargetIso);
  const content = INVITE_CONTENT[lang];

  const prevMinuteRef = useRef<number>(timeLeft.minutes);
  const [minuteRippleKey, setMinuteRippleKey] = useState(0);

  useEffect(() => {
    if (prevMinuteRef.current !== timeLeft.minutes) {
      prevMinuteRef.current = timeLeft.minutes;
      setMinuteRippleKey((k) => k + 1);
    }
  }, [timeLeft.minutes]);

  const units = [
    { key: 'days', value: timeLeft.days, label: content.ui.daysLabel, isMinute: false },
    { key: 'hours', value: timeLeft.hours, label: content.ui.hoursLabel, isMinute: false },
    { key: 'minutes', value: timeLeft.minutes, label: content.ui.minutesLabel, isMinute: true },
    { key: 'seconds', value: timeLeft.seconds, label: content.ui.secondsLabel, isMinute: false },
  ];

  return (
    <section
      id="countdown"
      className="relative overflow-hidden px-6 py-14 text-center"
    >
      {/* Full events-bg blended with soft warm gradients */}
      <PondSectionBackdrop
        src={POND_ASSETS.eventsBg}
        overlayClassName="bg-gradient-to-b from-[#FFF1E0]/90 via-transparent via-18% to-[#FFF1E0]/90"
      />

      <div className="relative z-10">
        <p className="font-heading text-xs uppercase tracking-[0.2em] text-[#C2185B]">
          {content.ui.countdownHeading}
        </p>
        <HeadingDivider />
        <p className="mt-3 text-base text-[#4A2A20]">
          {timeLeft.passed ? content.ui.countdownPassed : content.ui.countdownLead}
        </p>

        {/* 2x2 grid of gold-bordered circles */}
        <div className="mx-auto mt-8 grid max-w-[290px] grid-cols-2 gap-5">
          {units.map((unit) => (
            <div
              key={unit.key}
              className="relative flex aspect-square flex-col items-center justify-center"
            >
              {unit.isMinute && minuteRippleKey > 0 && !prefersReducedMotion && (
                <motion.span
                  key={minuteRippleKey}
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 rounded-full border-2 border-[#C9982F]"
                  initial={{ scale: 0.9, opacity: 0.85 }}
                  animate={{ scale: 1.25, opacity: 0 }}
                  transition={{ duration: 1.1, ease: 'easeOut' }}
                />
              )}

              <div className="relative flex h-full w-full flex-col items-center justify-center rounded-full border-2 border-[#C9982F] bg-[#FFF1E0]/95 shadow-[var(--shadow-paper-md)]">
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-[5px] rounded-full border border-[#C9982F]/45"
                />
                <span className="relative z-10 font-heading text-3xl font-medium leading-none text-[#8E1B2F] tabular-nums">
                  {String(unit.value).padStart(2, '0')}
                </span>
                <span className="relative z-10 mt-1.5 text-xs font-semibold uppercase tracking-wider text-[#C2185B]">
                  {unit.label}
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
