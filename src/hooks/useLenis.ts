import { useEffect } from 'react';

export const useLenis = () => {
  useEffect(() => {
    let cleanup: (() => void) | undefined;
    const timer = window.setTimeout(() => {
      import('lenis').then(({ default: Lenis }) => {
        const lenis = new Lenis({
          duration: 1.05,
          easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
          smoothWheel: true,
        });

        let frame = 0;
        const raf = (time: number) => {
          lenis.raf(time);
          frame = requestAnimationFrame(raf);
        };

        frame = requestAnimationFrame(raf);
        cleanup = () => {
          cancelAnimationFrame(frame);
          lenis.destroy();
        };
      });
    }, 900);

    return () => {
      window.clearTimeout(timer);
      cleanup?.();
    };
  }, []);
};
