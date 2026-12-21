import { RefObject, useLayoutEffect } from 'react';
import { gsap, ScrollTrigger, SplitText, EASE, introDelay, prefersReducedMotion } from './motion';

/**
 * Activa las animaciones declaradas con atributos data-* dentro de `scope`:
 *  data-split            títulos que suben línea por línea (al entrar en pantalla)
 *  data-split="intro"    igual, pero al cargar la página (tras el loader)
 *  data-fade             aparece desde abajo; data-fade="intro" al cargar
 *  data-stagger          sus hijos directos aparecen en cascada
 *  data-clip             imagen que se descubre de abajo hacia arriba
 *  data-parallax="0.15"  se desplaza más lento/rápido que el scroll
 *  data-words            las palabras se iluminan mientras haces scroll
 *  data-count            cuenta el número desde 0
 *  data-line             línea que se dibuja de izquierda a derecha
 */
export function useScrollAnimations(scope: RefObject<HTMLElement>, deps: unknown[] = []) {
  useLayoutEffect(() => {
    const root = scope.current;
    if (!root || prefersReducedMotion()) return;

    let ctx: gsap.Context | null = null;
    let cancelled = false;

    const build = () => {
      if (cancelled) return;
      ctx = gsap.context(() => {
        const q = <T extends Element = HTMLElement>(sel: string) => gsap.utils.toArray<T>(root.querySelectorAll(sel));

        q('[data-split]').forEach((el) => {
          const isIntro = el.dataset.split === 'intro';
          const extra = parseFloat(el.dataset.delay || '0');
          SplitText.create(el, {
            type: 'lines',
            mask: 'lines',
            linesClass: 'split-line',
            autoSplit: true,
            onSplit(self) {
              return gsap.from(self.lines, {
                yPercent: 115,
                rotate: 2,
                duration: 1.25,
                ease: EASE,
                stagger: 0.09,
                delay: isIntro ? introDelay() + extra : extra,
                scrollTrigger: isIntro ? undefined : { trigger: el, start: 'top 88%', once: true },
              });
            },
          });
        });

        q('[data-fade]').forEach((el) => {
          const isIntro = el.dataset.fade === 'intro';
          gsap.from(el, {
            y: 40,
            autoAlpha: 0,
            duration: 1.2,
            ease: EASE,
            delay: (isIntro ? introDelay() : 0) + parseFloat(el.dataset.delay || '0'),
            scrollTrigger: isIntro ? undefined : { trigger: el, start: 'top 90%', once: true },
          });
        });

        q('[data-stagger]').forEach((el) => {
          gsap.from(el.children, {
            y: 50,
            autoAlpha: 0,
            duration: 1.1,
            ease: EASE,
            stagger: 0.1,
            scrollTrigger: { trigger: el, start: 'top 88%', once: true },
          });
        });

        q('[data-clip]').forEach((el) => {
          const img = el.querySelector('img');
          const isIntro = el.dataset.clip === 'intro';
          const tl = gsap.timeline({
            delay: isIntro ? introDelay() + 0.2 : 0,
            scrollTrigger: isIntro ? undefined : { trigger: el, start: 'top 85%', once: true },
          });
          tl.fromTo(el, { clipPath: 'inset(100% 0% 0% 0%)' }, { clipPath: 'inset(0% 0% 0% 0%)', duration: 1.5, ease: 'expo.inOut' });
          if (img) tl.from(img, { scale: 1.35, duration: 1.8, ease: EASE }, 0);
        });

        q('[data-parallax]').forEach((el) => {
          const amount = parseFloat(el.dataset.parallax || '0.15');
          gsap.fromTo(
            el,
            { yPercent: amount * 100 },
            {
              yPercent: -amount * 100,
              ease: 'none',
              scrollTrigger: { trigger: el, start: 'top bottom', end: 'bottom top', scrub: true },
            }
          );
        });

        q('[data-words]').forEach((el) => {
          SplitText.create(el, {
            type: 'words',
            autoSplit: true,
            onSplit(self) {
              return gsap.fromTo(
                self.words,
                { opacity: 0.14 },
                {
                  opacity: 1,
                  stagger: 0.08,
                  ease: 'none',
                  scrollTrigger: { trigger: el, start: 'top 80%', end: 'bottom 45%', scrub: true },
                }
              );
            },
          });
        });

        q('[data-count]').forEach((el) => {
          const raw = el.dataset.count || el.textContent || '';
          const match = raw.match(/^(\D*)(\d+)(.*)$/);
          if (!match) return;
          const [, prefix, num, suffix] = match;
          const counter = { v: 0 };
          const isIntro = el.dataset.countIntro !== undefined;
          gsap.to(counter, {
            v: parseInt(num, 10),
            duration: 2,
            ease: 'power3.out',
            delay: isIntro ? introDelay() + 0.6 : 0,
            scrollTrigger: isIntro ? undefined : { trigger: el, start: 'top 92%', once: true },
            onUpdate: () => {
              el.textContent = `${prefix}${Math.round(counter.v)}${suffix}`;
            },
          });
        });

        q('[data-line]').forEach((el) => {
          gsap.from(el, {
            scaleX: 0,
            transformOrigin: 'left center',
            duration: 1.4,
            ease: 'expo.inOut',
            scrollTrigger: { trigger: el, start: 'top 92%', once: true },
          });
        });
      }, root);

      requestAnimationFrame(() => ScrollTrigger.refresh());
    };

    // Las líneas se calculan bien solo con las fuentes ya cargadas
    if (document.fonts?.status === 'loaded') build();
    else document.fonts.ready.then(build);

    return () => {
      cancelled = true;
      ctx?.revert();
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, deps);
}
