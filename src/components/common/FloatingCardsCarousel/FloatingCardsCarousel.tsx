import React, { useLayoutEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight, Check, Heart, TrendingUp } from 'lucide-react';
import { CardData, FloatingCardsCarouselProps } from './types';
import { GlowCard } from '../../ui/GlowCard';
import { useScrollAnimations } from '../../../lib/useScrollAnimations';
import { gsap, prefersReducedMotion } from '../../../lib/motion';

const process = [
  {
    step: '01',
    title: 'Descubrimiento',
    description: 'Entendemos tu visión, objetivos y necesidades específicas',
  },
  {
    step: '02',
    title: 'Planificación',
    description: 'Diseñamos la arquitectura y definimos el roadmap del proyecto',
  },
  {
    step: '03',
    title: 'Desarrollo',
    description: 'Construimos con código limpio, siguiendo las mejores prácticas',
  },
  {
    step: '04',
    title: 'Entrega',
    description: 'Lanzamos tu proyecto con soporte y documentación completa',
  },
];

const ServiceCard: React.FC<{ card: CardData; index: number }> = ({ card, index }) => {
  const isPopular = card.title.includes('Marca Personal y Portafolios');

  return (
    <GlowCard
      as="article"
      className={`flex w-[85vw] max-w-[26rem] shrink-0 snap-start flex-col p-8 sm:w-[26rem] lg:h-[min(40rem,74vh)] ${
        isPopular ? 'border-electric-400/50 bg-electric-500/[0.08]' : ''
      }`}
    >
      <div className="flex h-full flex-col">
        <div className="flex items-start justify-between">
          <span className="flex h-14 w-14 items-center justify-center rounded-2xl bg-electric-500 text-white shadow-[0_0_30px_-6px_rgba(74,116,255,0.8)] [&_svg]:h-7 [&_svg]:w-7">
            {card.icon}
          </span>
          {isPopular ? (
            <span className="rounded-full bg-white px-3 py-1 text-sm font-medium text-night-900">Popular</span>
          ) : (
            <span className="font-serif text-2xl italic text-mute">{String(index + 1).padStart(2, '0')}</span>
          )}
        </div>

        <h3 className="mt-8 text-[1.75rem] font-medium leading-tight tracking-tight">{card.title}</h3>
        <p className="mt-3 flex items-start gap-2 text-[0.95rem] text-electric-300">
          <TrendingUp className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
          {card.shortBenefit}
        </p>
        <p className="mt-4 text-mute">{card.description}</p>

        <div className="mt-6 flex-1">
          <p className="text-sm font-medium text-white">Incluye:</p>
          <ul className="mt-3 space-y-2">
            {card.features.map((feature) => (
              <li key={feature} className="flex items-start gap-2.5 text-[0.95rem] text-ice/80">
                <Check className="mt-1 h-4 w-4 shrink-0 text-electric-400" aria-hidden="true" />
                {feature}
              </li>
            ))}
          </ul>
        </div>

        <div className="mt-8 flex items-end justify-between gap-4 border-t border-line pt-6">
          <div>
            <p className="text-sm text-mute">Desde:</p>
            <p className="text-2xl font-medium tracking-tight text-white sm:text-[1.7rem]">{card.priceRange}</p>
          </div>
          <Link
            to={card.linkTo}
            className="flex h-14 w-14 shrink-0 items-center justify-center rounded-full bg-white text-night-900 transition-transform duration-500 hover:rotate-45"
            aria-label={card.callToActionText}
            title={card.callToActionText}
            data-magnetic="0.4"
          >
            <ArrowUpRight className="h-6 w-6" aria-hidden="true" />
          </Link>
        </div>
        <Link to={card.linkTo} className="mt-4 text-sm font-medium text-electric-300 underline-offset-4 hover:underline">
          {card.callToActionText}
        </Link>
        <p className="mt-2 text-xs text-mute">Consulta gratuita • Garantía de satisfacción</p>
      </div>
    </GlowCard>
  );
};

const FloatingCardsCarousel: React.FC<FloatingCardsCarouselProps> = ({ cards, className = '' }) => {
  const section = useRef<HTMLElement>(null);
  const pin = useRef<HTMLDivElement>(null);
  const track = useRef<HTMLDivElement>(null);
  const progress = useRef<HTMLDivElement>(null);
  const steps = useRef<HTMLOListElement>(null);
  useScrollAnimations(section);

  // Escritorio: la sección se fija y las tarjetas avanzan en horizontal con el scroll
  useLayoutEffect(() => {
    if (prefersReducedMotion()) return;
    const mm = gsap.matchMedia();
    mm.add('(min-width: 1024px)', () => {
      const el = track.current!;
      const distance = () => el.scrollWidth - window.innerWidth + 96;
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
    mm.add('(min-width: 0px)', () => {
      gsap.from(steps.current, {
        '--fill': 0,
        ease: 'none',
        scrollTrigger: { trigger: steps.current, start: 'top 75%', end: 'bottom 55%', scrub: true },
      });
    });
    return () => mm.revert();
  }, []);

  if (!cards || cards.length === 0) return null;

  return (
    <section ref={section} id="services" className={`relative ${className}`}>
      <div ref={pin} className="relative overflow-hidden py-28 sm:py-32 lg:flex lg:h-screen lg:flex-col lg:justify-center lg:py-0">
        <div className="pointer-events-none absolute -right-40 top-1/4 h-[40rem] w-[40rem] rounded-full bg-electric-600/20 blur-[140px]" aria-hidden="true" />
        <div className="wrap flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <h2 className="t-h2 max-w-3xl" data-split>¿Qué tipo de web necesitas?</h2>
          <p className="t-lead max-w-md" data-fade>
            Selecciona tu industria para ver las soluciones web específicas que pueden transformar tu negocio y multiplicar tus ventas.
          </p>
        </div>

        <div
          ref={track}
          className="no-scrollbar mt-12 flex snap-x snap-mandatory gap-4 overflow-x-auto px-5 sm:px-8 lg:mt-10 lg:w-max lg:snap-none lg:overflow-visible lg:px-12"
        >
          {cards.map((card, i) => (
            <ServiceCard key={card.id} card={card} index={i} />
          ))}
        </div>

        <div className="wrap mt-8 hidden lg:block">
          <div className="h-px w-full bg-line">
            <div ref={progress} className="h-px origin-left scale-x-0 bg-electric-400" />
          </div>
        </div>
      </div>

      {/* Proceso */}
      <div className="wrap pb-28 pt-8 sm:pb-36 lg:pt-36">
        <div className="grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <h3 className="t-h2 lg:sticky lg:top-32" data-split>Mi Proceso de Trabajo</h3>
          </div>
          <ol
            ref={steps}
            className="relative lg:col-span-7 lg:col-start-6 [--fill:1] before:absolute before:bottom-0 before:left-[1.4rem] before:top-0 before:w-px before:bg-line after:absolute after:left-[1.4rem] after:top-0 after:h-[calc(var(--fill)*100%)] after:w-px after:bg-electric-400 sm:before:left-[2rem] sm:after:left-[2rem]"
          >
            {process.map((phase) => (
              <li key={phase.step} className="relative grid grid-cols-[2.8rem_1fr] gap-6 pb-16 last:pb-0 sm:grid-cols-[4rem_1fr] sm:gap-10" data-fade>
                <span className="relative z-10 flex h-11 w-11 items-center justify-center rounded-full border border-electric-400/60 bg-night-950 font-serif text-lg italic text-white sm:h-16 sm:w-16 sm:text-2xl">
                  {phase.step}
                </span>
                <div className="pt-1 sm:pt-3">
                  <h4 className="text-3xl font-medium tracking-tight sm:text-4xl">{phase.title}</h4>
                  <p className="mt-3 max-w-lg text-lg text-mute">{phase.description}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>

        <div className="mt-24 flex justify-center" data-fade>
          <a href="#contact" className="btn-primary px-8 py-5 text-base" data-magnetic="0.3">
            <Heart className="h-5 w-5" aria-hidden="true" />
            ¿Listo para transformar tu negocio?
          </a>
        </div>
      </div>
    </section>
  );
};

export default FloatingCardsCarousel;
