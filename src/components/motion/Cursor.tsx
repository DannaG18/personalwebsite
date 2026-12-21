import { useEffect } from 'react';
import { gsap, prefersReducedMotion } from '../../lib/motion';

export const Cursor: React.FC = () => {
  // Sin cursor propio: solo se conserva el efecto magnético de los botones
  useEffect(() => {
    const fine = window.matchMedia('(hover: hover) and (pointer: fine)').matches;
    if (!fine || prefersReducedMotion()) return;

    let magnet: HTMLElement | null = null;

    const onMove = (e: MouseEvent) => {
      if (!magnet) return;
      const r = magnet.getBoundingClientRect();
      const strength = parseFloat(magnet.dataset.magnetic || '0.3');
      gsap.to(magnet, {
        x: (e.clientX - (r.left + r.width / 2)) * strength,
        y: (e.clientY - (r.top + r.height / 2)) * strength,
        duration: 0.6,
        ease: 'power3.out',
      });
    };

    const onOver = (e: MouseEvent) => {
      const next = (e.target as HTMLElement).closest<HTMLElement>('[data-magnetic]');
      if (next === magnet) return;
      if (magnet) gsap.to(magnet, { x: 0, y: 0, duration: 0.8, ease: 'elastic.out(1, 0.4)' });
      magnet = next;
    };

    window.addEventListener('mousemove', onMove);
    document.addEventListener('mouseover', onOver);
    return () => {
      window.removeEventListener('mousemove', onMove);
      document.removeEventListener('mouseover', onOver);
    };
  }, []);

  return null;
};
