import React, { useCallback, useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft, ArrowRight, Check, Heart, Star, TrendingUp } from 'lucide-react';
import { CardData, FloatingCardsCarouselProps } from './types';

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

const ServiceCard: React.FC<{ card: CardData }> = ({ card }) => {
  const isPopular = card.title.includes('Marca Personal y Portafolios');

  return (
    <article className="panel relative flex w-[85vw] max-w-[23rem] flex-shrink-0 snap-start flex-col p-7 sm:w-[23rem]">
      <div className="flex items-start justify-between gap-4">
        <span className="flex h-14 w-14 items-center justify-center rounded-2xl bg-cobalt-600 text-white [&_svg]:h-7 [&_svg]:w-7 dark:bg-cobalt-500">
          {card.icon}
        </span>
        {isPopular && (
          <span className="inline-flex items-center gap-1 rounded-full bg-marigold-400 px-3 py-1 text-sm font-semibold text-ink-900">
            <Star className="h-3.5 w-3.5" aria-hidden="true" />
            Popular
          </span>
        )}
      </div>

      <h3 className="mt-6 text-[1.6rem] font-bold leading-tight tracking-tight">{card.title}</h3>

      <p className="mt-3 flex items-start gap-2 text-[0.95rem] font-semibold text-cobalt-700 dark:text-cobalt-300">
        <TrendingUp className="mt-0.5 h-4 w-4 flex-shrink-0" aria-hidden="true" />
        {card.shortBenefit}
      </p>

      <p className="mt-4 text-ink-600 dark:text-ink-200">{card.description}</p>

      <div className="mt-6 flex-1">
        <p className="text-sm font-semibold text-ink-900 dark:text-white">Incluye:</p>
        <ul className="mt-3 space-y-2">
          {card.features.map((feature) => (
            <li key={feature} className="flex items-start gap-2.5 text-[0.95rem] text-ink-700 dark:text-ink-200">
              <Check className="mt-1 h-4 w-4 flex-shrink-0 text-cobalt-600 dark:text-cobalt-300" aria-hidden="true" />
              {feature}
            </li>
          ))}
        </ul>
      </div>

      <div className="mt-8 border-t border-ink-100 pt-6 dark:border-ink-700">
        <p className="text-sm text-ink-500 dark:text-ink-300">Desde:</p>
        <p className="font-display text-3xl font-bold tracking-tight">{card.priceRange}</p>
        <Link to={card.linkTo} className="btn-primary mt-5 w-full">
          {card.callToActionText}
          <ArrowRight className="h-4 w-4" aria-hidden="true" />
        </Link>
        <p className="mt-3 text-center text-xs text-ink-500 dark:text-ink-300">
          Consulta gratuita • Garantía de satisfacción
        </p>
      </div>
    </article>
  );
};

const FloatingCardsCarousel: React.FC<FloatingCardsCarouselProps> = ({ cards, className = '' }) => {
  const railRef = useRef<HTMLDivElement>(null);
  const [canPrev, setCanPrev] = useState(false);
  const [canNext, setCanNext] = useState(true);

  const updateButtons = useCallback(() => {
    const rail = railRef.current;
    if (!rail) return;
    setCanPrev(rail.scrollLeft > 8);
    setCanNext(rail.scrollLeft + rail.clientWidth < rail.scrollWidth - 8);
  }, []);

  useEffect(() => {
    updateButtons();
    window.addEventListener('resize', updateButtons);
    return () => window.removeEventListener('resize', updateButtons);
  }, [updateButtons]);

  const scrollByCard = (direction: 1 | -1) => {
    const rail = railRef.current;
    if (!rail) return;
    const card = rail.querySelector('article');
    const step = card ? card.getBoundingClientRect().width + 20 : rail.clientWidth * 0.8;
    rail.scrollBy({ left: direction * step, behavior: 'smooth' });
  };

  if (!cards || cards.length === 0) return null;

  return (
    <section id="services" className={`section overflow-hidden ${className}`}>
      <div className="wrap">
        <div className="flex flex-col gap-8 md:flex-row md:items-end md:justify-between">
          <div className="max-w-2xl">
            <h2 className="t-h2">¿Qué tipo de web necesitas?</h2>
            <p className="t-lead mt-6">
              Selecciona tu industria para ver las soluciones web específicas que pueden transformar tu negocio y multiplicar tus ventas.
            </p>
          </div>
          <div className="flex gap-2">
            <button
              type="button"
              onClick={() => scrollByCard(-1)}
              disabled={!canPrev}
              className="flex h-12 w-12 items-center justify-center rounded-full border border-ink-200 text-ink-900 transition-colors hover:bg-ink-900 hover:text-white disabled:pointer-events-none disabled:opacity-30 dark:border-ink-600 dark:text-white dark:hover:bg-white dark:hover:text-ink-900"
              aria-label="Servicios anteriores"
            >
              <ArrowLeft className="h-5 w-5" />
            </button>
            <button
              type="button"
              onClick={() => scrollByCard(1)}
              disabled={!canNext}
              className="flex h-12 w-12 items-center justify-center rounded-full border border-ink-200 text-ink-900 transition-colors hover:bg-ink-900 hover:text-white disabled:pointer-events-none disabled:opacity-30 dark:border-ink-600 dark:text-white dark:hover:bg-white dark:hover:text-ink-900"
              aria-label="Más servicios"
            >
              <ArrowRight className="h-5 w-5" />
            </button>
          </div>
        </div>
      </div>

      {/* Carril horizontal: alineado con el contenedor a la izquierda, sangra a la derecha */}
      <div
        ref={railRef}
        onScroll={updateButtons}
        className="no-scrollbar mt-12 flex snap-x snap-mandatory scroll-px-5 gap-5 overflow-x-auto px-5 pb-4 sm:scroll-px-8 sm:px-8 xl:scroll-px-[calc((100vw-80rem)/2+2rem)] xl:px-[calc((100vw-80rem)/2+2rem)]"
        role="region"
        aria-label="Servicios"
        tabIndex={0}
      >
        {cards.map((card) => (
          <ServiceCard key={card.id} card={card} />
        ))}
      </div>

      {/* Proceso */}
      <div className="wrap mt-24">
        <div className="rounded-4xl bg-ink-900 p-8 text-white sm:p-12 dark:bg-ink-800">
          <h3 className="t-h3 text-white">Mi Proceso de Trabajo</h3>
          <ol className="relative mt-10 grid gap-10 md:grid-cols-4 md:gap-6 md:before:absolute md:before:inset-x-0 md:before:top-6 md:before:h-px md:before:bg-ink-500 md:before:content-['']">
            {process.map((phase) => (
              <li key={phase.step} className="relative">
                <span className="relative flex h-12 w-12 items-center justify-center rounded-full bg-cobalt-500 font-display text-lg font-bold text-white ring-8 ring-ink-900 dark:ring-ink-800">
                  {phase.step}
                </span>
                <h4 className="mt-5 text-xl font-semibold text-white">{phase.title}</h4>
                <p className="mt-2 text-ink-200">{phase.description}</p>
              </li>
            ))}
          </ol>
          <a href="#contact" className="btn-light mt-12">
            <Heart className="h-5 w-5 text-cobalt-600" aria-hidden="true" />
            ¿Listo para transformar tu negocio?
          </a>
        </div>
      </div>
    </section>
  );
};

export default FloatingCardsCarousel;
