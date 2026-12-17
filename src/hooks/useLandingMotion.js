import { useEffect } from 'react';

export default function useLandingMotion(rootRef, cursorRef, paused = false) {
  useEffect(() => {
    if (paused) return;
    let disposed = false;
    let media;
    Promise.all([import('gsap'), import('gsap/ScrollTrigger'), import('lenis')]).then(([gsapModule, triggerModule, lenisModule]) => {
      if (disposed || !rootRef.current) return;
      const gsap = gsapModule.gsap;
      const ScrollTrigger = triggerModule.ScrollTrigger;
      gsap.registerPlugin(ScrollTrigger);
      const root = rootRef.current;
      media = gsap.matchMedia();
      media.add({ motion: '(prefers-reduced-motion: no-preference)', desktop: '(min-width: 1024px) and (hover: hover) and (pointer: fine)' }, matchContext => {
        if (!matchContext.conditions.motion) return;
        const desktop = matchContext.conditions.desktop;
        const context = gsap.context(() => {
          root.querySelectorAll('[data-reveal]').forEach(element => gsap.from(element, {
            opacity: 0, y: 32, duration: 0.85, ease: 'power2.out',
            scrollTrigger: { trigger: element, start: 'top 94%', once: true },
          }));
          if (desktop) root.querySelectorAll('[data-parallax]').forEach(element => gsap.fromTo(element, { yPercent: -4 }, {
            yPercent: 4, ease: 'none', scrollTrigger: { trigger: element.parentElement, start: 'top bottom', end: 'bottom top', scrub: 0.7 },
          }));
        }, root);
        let lenis;
        let tick;
        if (desktop) {
          lenis = new lenisModule.default({ duration: 1.05, smoothWheel: true, anchors: { offset: -100 } });
          lenis.on('scroll', ScrollTrigger.update);
          tick = time => lenis.raf(time * 1000);
          gsap.ticker.add(tick);
          document.documentElement.classList.add('df-smooth');
        }
        const cursor = cursorRef.current;
        let move, over, leave;
        if (desktop && cursor) {
          root.dataset.cursorReady = 'true';
          const xTo = gsap.quickTo(cursor, 'x', { duration: 0.25, ease: 'power3.out' });
          const yTo = gsap.quickTo(cursor, 'y', { duration: 0.25, ease: 'power3.out' });
          move = event => { xTo(event.clientX); yTo(event.clientY); };
          over = event => {
            const target = event.target.closest('[data-cursor]');
            gsap.to(cursor, { opacity: target ? 1 : 0, scale: target ? 1 : 0.7, duration: 0.2, overwrite: true });
          };
          leave = () => gsap.to(cursor, { opacity: 0, duration: 0.15 });
          root.addEventListener('pointermove', move, { passive: true });
          root.addEventListener('pointerover', over);
          root.addEventListener('pointerleave', leave);
        }
        document.fonts.ready.then(() => { if (!disposed) ScrollTrigger.refresh(); });
        return () => {
          context.revert();
          if (tick) gsap.ticker.remove(tick);
          lenis?.destroy();
          document.documentElement.classList.remove('df-smooth');
          delete root.dataset.cursorReady;
          if (move) root.removeEventListener('pointermove', move);
          if (over) root.removeEventListener('pointerover', over);
          if (leave) root.removeEventListener('pointerleave', leave);
          if (cursor) gsap.set(cursor, { opacity: 0 });
        };
      });
    }).catch(() => { /* Content and native scrolling remain usable if motion cannot load. */ });
    return () => { disposed = true; media?.revert(); };
  }, [rootRef, cursorRef, paused]);
}
