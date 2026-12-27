import { motion, useReducedMotion } from 'framer-motion';
import { ChevronDown } from 'lucide-react';
import { INVITE_CONTENT, type Language } from '../data/invite';

interface PageScrollArrowProps {
  lang: Language;
  light?: boolean;
}

export function PageScrollArrow({ lang, light = false }: PageScrollArrowProps) {
  const prefersReducedMotion = useReducedMotion();
  const label = INVITE_CONTENT[lang].ui.scrollUpAria;

  const handleNext = (e: React.MouseEvent<HTMLButtonElement>) => {
    const currentPage = e.currentTarget.closest('section, footer');
    const nextPage = currentPage?.nextElementSibling as HTMLElement | null;
    if (nextPage) {
      nextPage.scrollIntoView({ behavior: prefersReducedMotion ? 'auto' : 'smooth' });
    }
  };

  return (
    <motion.button
      type="button"
      onClick={handleNext}
      aria-label={label}
      animate={prefersReducedMotion ? undefined : { y: [0, 3, 0] }}
      transition={
        prefersReducedMotion
          ? undefined
          : { duration: 2.2, repeat: Infinity, ease: 'easeInOut' }
      }
      className={`absolute bottom-[clamp(6px,1.2svh,14px)] left-1/2 z-20 flex h-7 w-7 -translate-x-1/2 items-center justify-center rounded-full border backdrop-blur-sm transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C9982F] ${
        light
          ? 'border-[#F4D27A]/60 bg-[#5A0E1B]/55 text-[#FFF1E0] hover:bg-[#5A0E1B]/80'
          : 'border-[#C9982F]/60 bg-[#FFF1E0]/85 text-[#8E1B2F] shadow-[var(--shadow-paper-sm)] hover:bg-[#F4A11D]/20'
      }`}
    >
      <ChevronDown className="h-4 w-4" aria-hidden="true" />
    </motion.button>
  );
}
