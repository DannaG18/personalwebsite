import { useLayoutEffect, useRef } from 'react';
import { gsap, ScrollTrigger, prefersReducedMotion } from '../../lib/motion';

/** Franja que se desplaza sin fin; acelera y cambia de sentido con el scroll. */
export const Marquee: React.FC<{ items: string[]; className?: string }> = ({ items, className = '' }) => {
  const track = useRef<HTMLDivElement>(null);

  useLayoutEffect(() => {
    if (!track.current || prefersReducedMotion()) return;
    const ctx = gsap.context(() => {
      const tween = gsap.to(track.current, { xPercent: -50, duration: 38, ease: 'none', repeat: -1 });
      ScrollTrigger.create({
        onUpdate: (self) => {
          const dir = self.direction;
          const boost = 1 + Math.min(Math.abs(self.getVelocity()) / 300, 4);
          gsap.to(tween, {
            timeScale: dir * boost,
            duration: 0.2,
            overwrite: true,
            onComplete: () => {
              gsap.to(tween, { timeScale: dir, duration: 1.2 });
            },
          });
        },
      });
    });
    return () => ctx.revert();
  }, []);

  const row = (hidden: boolean) => (
    <div className="flex shrink-0 items-center" aria-hidden={hidden || undefined}>
      {items.map((item) => (
        <span key={item} className="flex items-center">
          <span className="whitespace-nowrap px-6 text-[clamp(2rem,5vw,4.5rem)] font-medium tracking-tightest text-white sm:px-10">
            {item}
          </span>
          <svg viewBox="0 0 24 24" className="h-6 w-6 shrink-0 text-electric-400 sm:h-9 sm:w-9" aria-hidden="true">
            <path fill="currentColor" d="M12 0c.6 6.4 5.6 11.4 12 12-6.4.6-11.4 5.6-12 12-.6-6.4-5.6-11.4-12-12C6.4 11.4 11.4 6.4 12 0Z" />
          </svg>
        </span>
      ))}
    </div>
  );

  return (
    <div className={`overflow-hidden ${className}`}>
      <div ref={track} className="flex w-max">
        {row(false)}
        {row(true)}
      </div>
    </div>
  );
};
