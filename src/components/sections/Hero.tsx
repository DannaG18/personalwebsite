import React, { useRef } from 'react';
import { ArrowDown, ArrowDownRight, ArrowUpRight } from 'lucide-react';
import { SilkBackground } from '../motion/SilkBackground';
import { useScrollAnimations } from '../../lib/useScrollAnimations';

const stats = [
  { value: '24/7', label: 'Atención automática para tus clientes' },
  { value: '24h', label: 'Tiempo de respuesta' },
  { value: '100%', label: 'Proyectos entregados' },
];

/** Insignia circular con texto que gira */
const RotatingBadge: React.FC = () => (
  <a
    href="#contact"
    className="group relative flex h-32 w-32 items-center justify-center rounded-full bg-night-900/60 backdrop-blur-md sm:h-36 sm:w-36"
    data-magnetic="0.4"
    aria-label="Diagnóstico gratuito"
  >
    <svg viewBox="0 0 100 100" className="absolute inset-0 h-full w-full animate-spin-slow" aria-hidden="true">
      <defs>
        <path id="badge-circle" d="M50,50 m-38,0 a38,38 0 1,1 76,0 a38,38 0 1,1 -76,0" />
      </defs>
      <text className="fill-ice text-[9.5px] uppercase tracking-[0.25em]">
        <textPath href="#badge-circle">Diagnóstico gratuito ✦ Diagnóstico gratuito ✦</textPath>
      </text>
    </svg>
    <span className="flex h-14 w-14 items-center justify-center rounded-full bg-electric-500 text-white transition-transform duration-500 group-hover:rotate-45">
      <ArrowUpRight className="h-6 w-6" aria-hidden="true" />
    </span>
  </a>
);

export const Hero: React.FC = () => {
  const ref = useRef<HTMLElement>(null);
  useScrollAnimations(ref);

  return (
    <section ref={ref} id="home" className="grain relative isolate min-h-[100svh] overflow-hidden pb-20 pt-32 sm:pt-40">
      <SilkBackground className="-z-10" />
      <div className="pointer-events-none absolute inset-x-0 bottom-0 -z-10 h-1/2 bg-gradient-to-b from-transparent to-night-950" aria-hidden="true" />

      <div className="wrap">
        <div className="flex flex-wrap items-center justify-between gap-4" data-fade="intro">
          <p className="glass inline-flex items-center gap-3 rounded-full px-4 py-2 text-sm text-ice">
            <span className="h-2 w-2 rounded-full bg-electric-400 animate-pulse-dot" aria-hidden="true" />
            Digitalización para negocios
          </p>
          <a href="#services" className="hidden items-center gap-2 text-sm text-ice/70 transition-colors hover:text-white sm:inline-flex">
            Conoce lo que hacemos
            <ArrowDown className="h-4 w-4" aria-hidden="true" />
          </a>
        </div>

        <h1 className="t-mega mt-10 sm:mt-14">
          <span className="block lg:whitespace-nowrap" data-split="intro">Digitalizamos</span>
          <span className="block lg:whitespace-nowrap lg:pl-[7vw]" data-split="intro" data-delay="0.1">tu negocio de</span>
          <span className="block lg:whitespace-nowrap lg:text-right" data-split="intro" data-delay="0.2">
            punta a punta
          </span>
        </h1>

        <div className="mt-14 grid gap-12 lg:mt-20 lg:grid-cols-12 lg:gap-8">
          <div className="lg:col-span-5" data-fade="intro" data-delay="0.35">
            <p className="text-lg leading-relaxed text-ice/80 sm:text-xl">
              Sitios web, WhatsApp con chatbots e inteligencia artificial, y automatizaciones que trabajan por ti mientras te enfocas en crecer.
            </p>
            <p className="mt-6 font-serif text-2xl italic text-white sm:text-[1.7rem]">
              Todo adaptado a cómo funciona tu negocio.
            </p>
            <div className="mt-9 flex flex-col gap-3 sm:flex-row">
              <a href="#contact" className="btn-primary" data-magnetic="0.25">
                Pide tu diagnóstico gratuito
                <ArrowDownRight className="h-4 w-4" aria-hidden="true" />
              </a>
              <a href="#packages" className="btn-ghost" data-magnetic="0.25">
                Ver paquetes
              </a>
            </div>
          </div>

          <dl className="grid grid-cols-3 gap-4 self-end border-t border-line pt-6 lg:col-span-3 lg:grid-cols-1 lg:gap-6 lg:border-l lg:border-t-0 lg:pl-8 lg:pt-0" data-fade="intro" data-delay="0.5">
            {stats.map((stat) => (
              <div key={stat.label}>
                <dt className="sr-only">{stat.label}</dt>
                <dd className="text-4xl font-medium tracking-tightest text-white sm:text-5xl" data-count={stat.value} data-count-intro>
                  {stat.value}
                </dd>
                <dd className="mt-1 text-sm text-mute">{stat.label}</dd>
              </div>
            ))}
          </dl>

          <div className="relative mx-auto w-full max-w-sm lg:col-span-4 lg:max-w-none">
            <div className="overflow-hidden rounded-5xl" data-clip="intro">
              <img src="/me.jpg" alt="Danna Alvarez, fundadora" className="aspect-[4/5] w-full object-cover object-top" />
            </div>
            <div className="absolute -bottom-10 -left-10 hidden sm:block">
              <RotatingBadge />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
