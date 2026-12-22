import React, { useLayoutEffect, useRef } from 'react';
import { ArrowUpRight } from 'lucide-react';
import { processSteps } from '../../data/digital';
import { useScrollAnimations } from '../../lib/useScrollAnimations';
import { gsap, prefersReducedMotion } from '../../lib/motion';

export const Process: React.FC = () => {
  const ref = useRef<HTMLElement>(null);
  const steps = useRef<HTMLOListElement>(null);
  useScrollAnimations(ref);

  // La línea se llena a medida que bajas
  useLayoutEffect(() => {
    if (prefersReducedMotion() || !steps.current) return;
    const ctx = gsap.context(() => {
      gsap.from(steps.current, {
        '--fill': 0,
        ease: 'none',
        scrollTrigger: { trigger: steps.current, start: 'top 75%', end: 'bottom 55%', scrub: true },
      });
    });
    return () => ctx.revert();
  }, []);

  return (
    <section ref={ref} id="process" className="section">
      <div className="wrap grid gap-12 lg:grid-cols-12">
        <div className="lg:col-span-4">
          <div className="lg:sticky lg:top-32">
            <h2 className="t-h2 !text-[clamp(2.4rem,4.4vw,4.4rem)]" data-split>Cómo trabajamos</h2>
            <p className="t-lead mt-6" data-fade>Cinco pasos, sin tecnicismos y con fechas claras.</p>
            <div className="cta-row mt-10" data-fade>
              <a href="#contact" className="btn-primary btn-lg" data-magnetic="0.25">
                Empieza con el diagnóstico
                <ArrowUpRight className="h-5 w-5" aria-hidden="true" />
              </a>
            </div>
          </div>
        </div>
        <ol
          ref={steps}
          className="relative lg:col-span-7 lg:col-start-6 [--fill:1] before:absolute before:bottom-0 before:left-[1.4rem] before:top-0 before:w-px before:bg-line after:absolute after:left-[1.4rem] after:top-0 after:h-[calc(var(--fill)*100%)] after:w-px after:bg-electric-400 sm:before:left-[2rem] sm:after:left-[2rem]"
        >
          {processSteps.map((phase) => (
            <li key={phase.step} className="relative grid grid-cols-[2.8rem_1fr] gap-6 pb-14 last:pb-0 sm:grid-cols-[4rem_1fr] sm:gap-10" data-fade>
              <span className="relative z-10 flex h-11 w-11 items-center justify-center rounded-full border border-electric-400/60 bg-night-950 font-serif text-lg italic text-white sm:h-16 sm:w-16 sm:text-2xl">
                {phase.step}
              </span>
              <div className="pt-1 sm:pt-3">
                <h3 className="text-3xl font-medium tracking-tight sm:text-4xl">{phase.title}</h3>
                <p className="mt-3 max-w-lg text-lg text-mute">{phase.description}</p>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
};
