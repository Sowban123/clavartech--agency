import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export const useGsapReveal = <T extends HTMLElement>() => {
  const scope = useRef<T | null>(null);

  useEffect(() => {
    if (!scope.current) return;

    const ctx = gsap.context(() => {
      gsap.from('[data-reveal]', {
        y: 34,
        autoAlpha: 0,
        duration: 0.9,
        ease: 'power3.out',
        stagger: 0.08,
        scrollTrigger: {
          trigger: scope.current,
          start: 'top 78%',
        },
      });
    }, scope);

    return () => ctx.revert();
  }, []);

  return scope;
};
