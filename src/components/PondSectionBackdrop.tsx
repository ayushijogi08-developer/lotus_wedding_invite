import { motion, useReducedMotion } from 'framer-motion';

interface PondSectionBackdropProps {
  src: string;
  overlayClassName?: string;
  eager?: boolean;
}

export function PondSectionBackdrop({
  src,
  overlayClassName = 'bg-transparent',
  eager = false,
}: PondSectionBackdropProps) {
  const prefersReducedMotion = useReducedMotion();

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 overflow-hidden"
    >
      <motion.img
        src={src}
        alt=""
        loading={eager ? 'eager' : 'lazy'}
        decoding="async"
        animate={
          prefersReducedMotion
            ? { scale: 1 }
            : { scale: [1.0, 1.05, 1.0] }
        }
        transition={
          prefersReducedMotion
            ? undefined
            : { duration: 24, repeat: Infinity, ease: 'easeInOut' }
        }
        className="h-full w-full object-cover"
      />
      <div className={`absolute inset-0 ${overlayClassName}`} />
    </div>
  );
}
