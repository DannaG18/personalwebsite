import { useEffect, useRef, useState } from 'react';
import { gsap, prefersReducedMotion } from '../../lib/motion';

/**
 * Cursor propio (solo con mouse): punto + aro que se agranda sobre enlaces
 * y muestra una etiqueta sobre elementos con data-cursor="Texto".
 * También da efecto magnético a los elementos con data-magnetic.
 */
export const Cursor: React.FC = () => {
  const dot = useRef<HTMLDivElement>(null);
  const ring = useRef<HTMLDivElement>(null);
  const [label, setLabel] = useState('');
  const [enabled, setEnabled] = useState(false);

  useEffect(() => {
    const fine = window.matchMedia('(hover: hover) and (pointer: fine)').matches;
    if (!fine || prefersReducedMotion()) return;
    setEnabled(true);
  }, []);

  useEffect(() => {
    if (!enabled || !dot.current || !ring.current) return;
    document.documentElement.classList.add('has-cursor');
    gsap.set([dot.current, ring.current], { xPercent: -50, yPercent: -50, x: -100, y: -100 });

    const xDot = gsap.quickTo(dot.current, 'x', { duration: 0.12, ease: 'power3' });
    const yDot = gsap.quickTo(dot.current, 'y', { duration: 0.12, ease: 'power3' });
    const xRing = gsap.quickTo(ring.current, 'x', { duration: 0.5, ease: 'power3' });
    const yRing = gsap.quickTo(ring.current, 'y', { duration: 0.5, ease: 'power3' });

    let magnet: HTMLElement | null = null;

    const onMove = (e: MouseEvent) => {
      xDot(e.clientX);
      yDot(e.clientY);
      xRing(e.clientX);
      yRing(e.clientY);

      if (magnet) {
        const r = magnet.getBoundingClientRect();
        const strength = parseFloat(magnet.dataset.magnetic || '0.3');
        gsap.to(magnet, {
          x: (e.clientX - (r.left + r.width / 2)) * strength,
          y: (e.clientY - (r.top + r.height / 2)) * strength,
          duration: 0.6,
          ease: 'power3.out',
        });
      }
    };

    const onOver = (e: MouseEvent) => {
      const target = e.target as HTMLElement;
      const labelled = target.closest<HTMLElement>('[data-cursor]');
      const interactive = target.closest('a, button, [role="button"], input, textarea, label');
      const nextMagnet = target.closest<HTMLElement>('[data-magnetic]');

      if (nextMagnet !== magnet) {
        if (magnet) gsap.to(magnet, { x: 0, y: 0, duration: 0.8, ease: 'elastic.out(1, 0.4)' });
        magnet = nextMagnet;
      }

      if (labelled) {
        setLabel(labelled.dataset.cursor || '');
        gsap.to(ring.current, { width: 96, height: 96, backgroundColor: 'rgba(74,116,255,0.92)', borderColor: 'rgba(74,116,255,0)', duration: 0.4, ease: 'power3' });
        gsap.to(dot.current, { scale: 0, duration: 0.2 });
      } else if (interactive) {
        setLabel('');
        gsap.to(ring.current, { width: 56, height: 56, backgroundColor: 'rgba(255,255,255,0.06)', borderColor: 'rgba(220,230,255,0.6)', duration: 0.4, ease: 'power3' });
        gsap.to(dot.current, { scale: 0.5, duration: 0.2 });
      } else {
        setLabel('');
        gsap.to(ring.current, { width: 34, height: 34, backgroundColor: 'rgba(255,255,255,0)', borderColor: 'rgba(220,230,255,0.35)', duration: 0.4, ease: 'power3' });
        gsap.to(dot.current, { scale: 1, duration: 0.2 });
      }
    };

    const onLeave = () => gsap.to([dot.current, ring.current], { autoAlpha: 0, duration: 0.2 });
    const onEnter = () => gsap.to([dot.current, ring.current], { autoAlpha: 1, duration: 0.2 });

    window.addEventListener('mousemove', onMove);
    document.addEventListener('mouseover', onOver);
    document.documentElement.addEventListener('mouseleave', onLeave);
    document.documentElement.addEventListener('mouseenter', onEnter);

    return () => {
      document.documentElement.classList.remove('has-cursor');
      window.removeEventListener('mousemove', onMove);
      document.removeEventListener('mouseover', onOver);
      document.documentElement.removeEventListener('mouseleave', onLeave);
      document.documentElement.removeEventListener('mouseenter', onEnter);
    };
  }, [enabled]);

  if (!enabled) return null;

  return (
    <>
      <div
        ref={ring}
        className="pointer-events-none fixed left-0 top-0 z-90 flex h-[34px] w-[34px] items-center justify-center rounded-full border border-ice/35"
        aria-hidden="true"
      >
        {label && <span className="text-[0.8rem] font-medium text-white">{label}</span>}
      </div>
      <div
        ref={dot}
        className="pointer-events-none fixed left-0 top-0 z-90 h-1.5 w-1.5 rounded-full bg-white"
        aria-hidden="true"
      />
    </>
  );
};
