import React, { useLayoutEffect, useRef } from 'react';
import { ArrowLeft, ArrowRight, ArrowUpRight, Check } from 'lucide-react';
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

  const slide = (dir: 1 | -1) => {
    const el = track.current;
    if (!el) return;
    const card = el.querySelector('article');
    el.scrollBy({ left: dir * ((card?.getBoundingClientRect().width ?? 400) + 16), behavior: 'smooth' });
  };

  // Escritorio: la sección se fija y las áreas avanzan en horizontal
  useLayoutEffect(() => {
    if (prefersReducedMotion()) return;
    const mm = gsap.matchMedia();
    mm.add('(min-width: 1024px) and (min-height: 820px)', () => {
      const el = track.current!;
      const distance = () => Math.max(0, el.scrollWidth - window.innerWidth + 96);
      gsap.to(el, {
        x: () => -distance(),
        ease: 'none',
        scrollTrigger: {
          trigger: pin.current,
          start: 'top top',
          end: () => `+=${distance()}`,
          pin: true,
          scrub: 0.8,
          invalidateOnRefresh: true,
          onUpdate: (self) => gsap.set(progress.current, { scaleX: self.progress }),
        },
      });
    });
    return () => mm.revert();
  }, []);

  return (
    <section ref={section} id="services" className="relative">
      <div ref={pin} className="relative overflow-hidden py-28 sm:py-32 pin:flex pin:h-screen pin:flex-col pin:justify-start pin:pb-8 pin:pt-32">
        <div className="pointer-events-none absolute -right-40 top-1/4 h-[40rem] w-[40rem] rounded-full bg-electric-600/20 blur-[140px]" aria-hidden="true" />
        <div className="wrap flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <h2 className="t-h2 max-w-3xl pin:!text-[clamp(2.6rem,min(6vw,9vh),6rem)]" data-split>Lo que hacemos</h2>
          <div className="max-w-md" data-fade>
            <p className="t-lead">Cuatro áreas que puedes contratar por separado o combinar en un paquete.</p>
            <div className="mt-6 flex items-center gap-2">
              <a href="#packages" className="btn-ghost" data-magnetic="0.25">
                Ver paquetes
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </a>
              <span className="ml-auto hidden gap-2 lg:flex pin:hidden">
                <button type="button" onClick={() => slide(-1)} className="flex h-14 w-14 items-center justify-center rounded-full border border-electric-400/70 bg-electric-500/20 text-white hover:bg-electric-500/35" aria-label="Áreas anteriores">
                  <ArrowLeft className="h-5 w-5" />
                </button>
                <button type="button" onClick={() => slide(1)} className="flex h-14 w-14 items-center justify-center rounded-full border border-electric-400/70 bg-electric-500/20 text-white hover:bg-electric-500/35" aria-label="Más áreas">
                  <ArrowRight className="h-5 w-5" />
                </button>
              </span>
            </div>
          </div>
        </div>

        <div
          ref={track}
          className="no-scrollbar mt-12 flex snap-x snap-mandatory scroll-px-5 gap-4 overflow-x-auto px-5 sm:scroll-px-8 sm:px-8 lg:scroll-px-12 lg:px-12 pin:mt-8 pin:w-max pin:snap-none pin:overflow-visible"
        >
          {areas.map((area) => (
            <GlowCard
              as="article"
              key={area.id}
              className="w-[85vw] max-w-[30rem] shrink-0 snap-start p-8 sm:w-[26rem] sm:p-10 pin:min-h-[min(27rem,52vh)]"
            >
              <div className="flex h-full flex-col">
                <span className="flex h-14 w-14 items-center justify-center rounded-2xl bg-electric-500 text-white shadow-[0_0_30px_-6px_rgba(74,116,255,0.8)]">
                  {area.icon}
                </span>
                <h3 className="mt-8 text-[2rem] font-medium leading-tight tracking-tight sm:text-[2.2rem]">{area.title}</h3>
                <p className="mt-3 font-serif text-xl italic text-electric-300 sm:text-2xl">{area.promise}</p>
                <ul className="mt-auto space-y-2.5 border-t border-line pt-6 pin:mt-10">
                  {area.includes.map((item) => (
                    <li key={item} className="flex items-start gap-2.5 text-ice/85">
                      <Check className="mt-1 h-4 w-4 shrink-0 text-electric-400" aria-hidden="true" />
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            </GlowCard>
          ))}
        </div>

        <div className="wrap mt-6 hidden pin:block">
          <div className="h-px w-full bg-line">
            <div ref={progress} className="h-px origin-left scale-x-0 bg-electric-400" />
          </div>
        </div>
      </div>
    </section>
  );
};
