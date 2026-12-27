import React, { useLayoutEffect, useRef } from 'react';
import { ArrowUpRight, Check } from 'lucide-react';
import { areas } from '../../data/digital';
import { GlowCard } from '../ui/GlowCard';
import { useScrollAnimations } from '../../lib/useScrollAnimations';
import { gsap, prefersReducedMotion } from '../../lib/motion';

export const Areas: React.FC = () => {
  const section = useRef<HTMLElement>(null);
  const pin = useRef<HTMLDivElement>(null);
  const track = useRef<HTMLDivElement>(null);
  const progress = useRef<HTMLDivElement>(null);
  useScrollAnimations(section);

  // Escritorio: la sección se fija y las áreas avanzan en horizontal
  useLayoutEffect(() => {
    if (prefersReducedMotion()) return;
    const mm = gsap.matchMedia();
    // Escritorio, y también celular/tablet vertical con alto suficiente
    mm.add({ desktop: '(min-width: 1024px)', mobile: '(max-width: 1023.98px) and (min-height: 560px)' }, (ctx) => {
      const el = track.current!;
      const extra = ctx.conditions?.desktop ? 96 : 40;
      const distance = () => Math.max(0, el.scrollWidth - window.innerWidth + extra);
      gsap.to(el, {
        x: () => -distance(),
        ease: 'none',
        scrollTrigger: {
          trigger: pin.current,
          start: 'top top',
          end: () => `+=${distance()}`,
          pin: true,
          scrub: 0.8,
          anticipatePin: 1,
          invalidateOnRefresh: true,
          onUpdate: (self) => gsap.set(progress.current, { scaleX: self.progress }),
        },
      });
    });
    return () => mm.revert();
  }, []);

  return (
    <section ref={section} id="services" className="relative">
      <div ref={pin} className="relative overflow-hidden py-28 sm:py-32 pin:flex pin:h-screen pin:flex-col pin:pb-6 pin:pt-24 pin:[justify-content:safe_center] short:pb-3 short:pt-[5.5rem] mpin:flex mpin:h-[100svh] mpin:flex-col mpin:pb-5 mpin:pt-[5.5rem] mpin:[justify-content:safe_center]">
        <div className="pointer-events-none absolute -right-40 top-1/4 h-[40rem] w-[40rem] rounded-full bg-electric-600/20 blur-[140px]" aria-hidden="true" />
        <div className="wrap flex flex-col gap-6 mpin:flex-row mpin:flex-wrap mpin:items-center mpin:justify-between mpin:gap-3 lg:flex-row lg:items-end lg:justify-between">
          <h2 className="t-h2 max-w-3xl short:!text-[clamp(2.2rem,8vh,3.4rem)] mpin:!text-[clamp(2.2rem,10vw,3.4rem)] mtiny:!text-[2rem]" data-split>Lo que hacemos</h2>
          <div className="max-w-md mpin:contents" data-fade>
            <p className="t-lead mpin:order-3 mpin:w-full mpin:!text-base mtiny:hidden">Cuatro áreas que puedes contratar por separado o combinar en un paquete.</p>
            <a href="#packages" className="btn-ghost mt-6 mpin:order-2 mpin:mt-0 mpin:min-h-[2.75rem] mpin:px-5 mpin:py-2 mpin:text-sm" data-magnetic="0.25">
              Ver paquetes
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </a>
          </div>
        </div>

        <div
          ref={track}
          className="no-scrollbar mt-12 flex snap-x snap-mandatory gap-4 overflow-x-auto px-5 sm:px-8 pin:mt-8 pin:w-max pin:snap-none pin:overflow-visible lg:px-12 short:mt-4 mpin:mt-6 mpin:w-max mpin:snap-none mpin:overflow-visible"
        >
          {areas.map((area) => (
            <GlowCard
              as="article"
              key={area.id}
              className="w-[85vw] max-w-[30rem] shrink-0 snap-start p-8 sm:w-[26rem] sm:p-10 lg:p-8 pin:min-h-[min(30rem,50vh)] short:min-h-0 short:p-6 mpin:w-[84vw] mpin:max-w-[26rem] mpin:p-6 mtiny:p-5"
            >
              <div className="flex h-full flex-col mpin:grid mpin:grid-cols-[auto_1fr] mpin:content-start mpin:items-center mpin:gap-x-4">
                <span className="flex h-14 w-14 items-center justify-center rounded-2xl short:h-11 short:w-11 mpin:h-11 mpin:w-11 bg-electric-500 text-white shadow-[0_0_30px_-6px_rgba(74,116,255,0.8)]">
                  {area.icon}
                </span>
                <h3 className="mt-10 text-[2rem] lg:mt-6 short:mt-4 font-medium leading-tight tracking-tight sm:text-[2.2rem] short:!text-[1.75rem] mpin:mt-0 mpin:!text-[1.6rem] mtiny:!text-[1.35rem]">{area.title}</h3>
                <p className="mt-3 font-serif text-xl italic text-electric-300 sm:text-2xl short:mt-2 short:!text-lg mpin:col-span-2 mpin:mt-4 mpin:!text-lg mtiny:mt-3 mtiny:!text-base">{area.promise}</p>
                <ul className="mt-auto space-y-2.5 border-t border-line pt-6 lg:mt-8 short:mt-4 short:space-y-1.5 short:pt-4 mpin:col-span-2 mpin:mt-4 mpin:space-y-1.5 mpin:pt-4 mtiny:mt-3 mtiny:space-y-1 mtiny:pt-3">
                  {area.includes.map((item) => (
                    <li key={item} className="flex items-start gap-2.5 text-ice/85 mpin:text-[0.95rem]">
                      <Check className="mt-1 h-4 w-4 shrink-0 text-electric-400" aria-hidden="true" />
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            </GlowCard>
          ))}
        </div>

        <div className="wrap mt-6 hidden pin:block short:mt-3 mpin:mt-4 mpin:block">
          <div className="h-px w-full bg-line">
            <div ref={progress} className="h-px origin-left scale-x-0 bg-electric-400" />
          </div>
        </div>
      </div>
    </section>
  );
};
