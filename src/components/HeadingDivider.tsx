import { motion, useReducedMotion } from 'framer-motion';
import { POND_ASSETS } from '../data/assets';
import { LOTUS_EASE, VIEWPORT_ONCE } from '../utils/motion';

interface HeadingDividerProps {
  light?: boolean;
}

export function HeadingDivider({ light = false }: HeadingDividerProps) {
  const prefersReducedMotion = useReducedMotion();

  return (
    <div className="mx-auto mt-[clamp(3px,0.6svh,8px)] flex flex-col items-center">
      <svg
        aria-hidden="true"
        viewBox="0 0 180 8"
        className="h-1.5 w-36 overflow-visible"
      >
        <motion.path
          d="M 6 4 Q 90 1 174 4"
          fill="none"
          stroke={light ? '#F4D27A' : '#C9982F'}
          strokeWidth="1.5"
          strokeLinecap="round"
          initial={{ pathLength: prefersReducedMotion ? 1 : 0, opacity: 0.4 }}
          whileInView={{ pathLength: 1, opacity: 0.95 }}
          viewport={VIEWPORT_ONCE}
          transition={{ duration: 0.9, ease: LOTUS_EASE }}
        />
      </svg>

      <img
        src={POND_ASSETS.divider}
        alt=""
        aria-hidden="true"
        loading="lazy"
        decoding="async"
        className={`mt-0.5 h-[clamp(18px,2.8svh,28px)] w-40 select-none object-contain ${
          light ? 'opacity-90 brightness-110' : 'opacity-90'
        }`}
      />
    </div>
  );
}
