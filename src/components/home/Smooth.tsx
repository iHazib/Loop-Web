import { createContext, useContext, useEffect, type ReactNode } from 'react';
import Lenis from 'lenis';
import 'lenis/dist/lenis.css';
import { motion } from 'motion/react';

/* Lenis smooth scrolling for the page it is mounted on, plus a subtle reveal wrapper.
   Lenis eases the wheel scroll; motion's whileInView reads the real scroll position, so they work together. */

export function useLenis() {
  useEffect(() => {
    const lenis = new Lenis({ lerp: 0.09, smoothWheel: true, wheelMultiplier: 0.9 });
    let raf = 0;
    const loop = (t: number) => { lenis.raf(t); raf = requestAnimationFrame(loop); };
    raf = requestAnimationFrame(loop);
    // in page links (#section) scroll smoothly too
    const onClick = (e: MouseEvent) => {
      const a = (e.target as HTMLElement).closest('a[href^="#"]') as HTMLAnchorElement | null;
      if (!a || a.getAttribute('href') === '#') return;
      const el = document.querySelector(a.getAttribute('href')!);
      if (el) { e.preventDefault(); lenis.scrollTo(el as HTMLElement, { offset: -80 }); }
    };
    document.addEventListener('click', onClick);
    return () => { cancelAnimationFrame(raf); document.removeEventListener('click', onClick); lenis.destroy(); };
  }, []);
}

/* True inside a Reveal, so the site's own section and card animations do not run twice. */
export const RevealCtx = createContext(false);
export const useInReveal = () => useContext(RevealCtx);
export const EASE = [0.16, 1, 0.3, 1] as const;

/* Fades and lifts a block slightly as it scrolls into view, once. */
export function Reveal({ children, delay = 0, y = 32 }: { children: ReactNode; delay?: number; y?: number }) {
  return (
    <RevealCtx.Provider value={true}>
    <motion.div
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.12 }}
      transition={{ duration: 0.9, delay, ease: [0.16, 1, 0.3, 1] }}
    >
      {children}
    </motion.div>
    </RevealCtx.Provider>
  );
}

/* A child of a list that rises in after the ones before it. Skipped inside a Reveal. */
export function Rise({ children, i = 0, className, y = 18 }: { children: ReactNode; i?: number; className?: string; y?: number }) {
  const inside = useInReveal();
  if (inside) return <div className={className}>{children}</div>;
  return (
    <motion.div className={className} initial={{ opacity: 0, y }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.7, delay: Math.min(i, 6) * 0.07, ease: EASE }}>
      {children}
    </motion.div>
  );
}
