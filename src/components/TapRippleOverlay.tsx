import { useEffect, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';

interface Ripple {
  id: number;
  x: number;
  y: number;
}

export function TapRippleOverlay() {
  const prefersReducedMotion = useReducedMotion();
  const [ripples, setRipples] = useState<Ripple[]>([]);

  useEffect(() => {
    if (prefersReducedMotion) return;

    let nextId = 1;
    const onPointerDown = (e: PointerEvent) => {
      const id = nextId++;
      setRipples((prev) => [...prev.slice(-4), { id, x: e.clientX, y: e.clientY }]);
      window.setTimeout(() => {
        setRipples((prev) => prev.filter((r) => r.id !== id));
      }, 750);
    };

    window.addEventListener('pointerdown', onPointerDown, { passive: true });
    return () => window.removeEventListener('pointerdown', onPointerDown);
  }, [prefersReducedMotion]);

  if (prefersReducedMotion) return null;

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-50 overflow-hidden"
    >
      <AnimatePresence>
        {ripples.map((r) => (
          <motion.span
            key={r.id}
            className="absolute -translate-x-1/2 -translate-y-1/2 rounded-full border border-[#C9982F]/70"
            style={{ left: r.x, top: r.y, width: 56, height: 56 }}
            initial={{ scale: 0.25, opacity: 0.65 }}
            animate={{ scale: 1.85, opacity: 0 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.7, ease: 'easeOut' }}
          />
        ))}
      </AnimatePresence>
    </div>
  );
}
