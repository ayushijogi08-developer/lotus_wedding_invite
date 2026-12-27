import { useEffect, useRef } from 'react';
import { useReducedMotion } from 'framer-motion';
import { POND_ASSETS } from '../data/assets';

interface FallingPetalsCanvasProps {
  active?: boolean;
}

interface PetalParticle {
  x: number;
  y: number;
  size: number;
  speedY: number;
  speedX: number;
  angle: number;
  spin: number;
  swayPhase: number;
  opacity: number;
}

function getMaxPetalCount(): number {
  if (typeof navigator === 'undefined') return 5;
  const cores = navigator.hardwareConcurrency ?? 8;
  const mem = (navigator as Navigator & { deviceMemory?: number }).deviceMemory ?? 8;
  if (cores <= 4 || mem <= 4) {
    return 3;
  }
  return 5;
}

export function FallingPetalsCanvas({ active = true }: FallingPetalsCanvasProps) {
  const prefersReducedMotion = useReducedMotion();
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    if (!active || prefersReducedMotion) return;
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const petalCount = getMaxPetalCount();
    const img = new Image();
    img.src = POND_ASSETS.petal;

    let width = 0;
    let height = 0;
    let rafId = 0;
    let isTabHidden = document.hidden;
    let isVisible = true;
    let lastTime = performance.now();

    const resize = () => {
      const rect = canvas.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = rect.width || 430;
      height = rect.height || window.innerHeight;
      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    resize();

    const createPetal = (startY?: number): PetalParticle => ({
      x: Math.random() * width,
      y: startY ?? -30 - Math.random() * height * 0.5,
      size: 20 + Math.random() * 12,
      speedY: 20 + Math.random() * 14,
      speedX: (Math.random() - 0.5) * 12,
      angle: Math.random() * Math.PI * 2,
      spin: (Math.random() - 0.5) * 0.7,
      swayPhase: Math.random() * Math.PI * 2,
      opacity: 0.45 + Math.random() * 0.3,
    });

    const petals: PetalParticle[] = Array.from({ length: petalCount }, () =>
      createPetal(Math.random() * height)
    );

    const tick = (now: number) => {
      if (isTabHidden || !isVisible) {
        rafId = 0;
        return;
      }

      const dt = Math.min((now - lastTime) / 1000, 0.05);
      lastTime = now;

      ctx.clearRect(0, 0, width, height);

      if (img.complete && img.naturalWidth > 0) {
        for (const p of petals) {
          p.y += p.speedY * dt;
          p.swayPhase += dt * 1.4;
          p.x += (p.speedX + Math.sin(p.swayPhase) * 10) * dt;
          p.angle += p.spin * dt;

          if (p.y > height + 36) {
            Object.assign(p, createPetal(-30));
          }
          if (p.x < -30) p.x = width + 20;
          if (p.x > width + 30) p.x = -20;

          ctx.save();
          ctx.globalAlpha = p.opacity;
          ctx.translate(p.x, p.y);
          ctx.rotate(p.angle);
          ctx.drawImage(img, -p.size / 2, -p.size / 2, p.size, p.size);
          ctx.restore();
        }
      }

      rafId = window.requestAnimationFrame(tick);
    };

    const startLoop = () => {
      if (!rafId && !isTabHidden && isVisible) {
        lastTime = performance.now();
        rafId = window.requestAnimationFrame(tick);
      }
    };

    const stopLoop = () => {
      if (rafId) {
        window.cancelAnimationFrame(rafId);
        rafId = 0;
      }
    };

    const onVisibilityChange = () => {
      isTabHidden = document.hidden;
      if (isTabHidden) {
        stopLoop();
      } else {
        startLoop();
      }
    };

    const observer = new IntersectionObserver(
      (entries) => {
        isVisible = entries[0]?.isIntersecting ?? true;
        if (isVisible) {
          startLoop();
        } else {
          stopLoop();
        }
      },
      { threshold: 0.01 }
    );

    observer.observe(canvas);
    window.addEventListener('resize', resize);
    document.addEventListener('visibilitychange', onVisibilityChange);
    startLoop();

    return () => {
      stopLoop();
      observer.disconnect();
      window.removeEventListener('resize', resize);
      document.removeEventListener('visibilitychange', onVisibilityChange);
    };
  }, [active, prefersReducedMotion]);

  if (!active || prefersReducedMotion) return null;

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 z-[5] h-full w-full"
    />
  );
}
