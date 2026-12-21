import React from 'react';
import { ArrowDown, Sparkles } from 'lucide-react';

const stats = [
  { value: '15+', label: 'Proyectos creados' },
  { value: '100%', label: 'Proyectos entregados' },
  { value: '24h', label: 'Tiempo de respuesta' },
];

export const Hero: React.FC = () => {
  return (
    <section id="home" className="relative overflow-hidden pb-16 pt-32 sm:pt-40 lg:pb-24">
      {/* Trama de puntos suave */}
      <div
        className="pointer-events-none absolute inset-0 opacity-60 [background-image:radial-gradient(theme(colors.ink.100)_1px,transparent_1px)] [background-size:22px_22px] [mask-image:linear-gradient(to_bottom,black,transparent_85%)] dark:opacity-25 dark:[background-image:radial-gradient(theme(colors.ink.600)_1px,transparent_1px)]"
        aria-hidden="true"
      />

      <div className="wrap relative grid items-center gap-16 lg:grid-cols-12 lg:gap-10">
        <div className="lg:col-span-7">
          <p className="inline-flex items-center gap-2 rounded-full bg-white px-4 py-2 text-sm font-semibold text-cobalt-700 ring-1 ring-ink-100 dark:bg-ink-900 dark:text-cobalt-300 dark:ring-ink-700">
            <Sparkles className="h-4 w-4" aria-hidden="true" />
            Desarrollo Web para PyMEs
          </p>

          <h1 className="t-display mt-7">
            Hago crecer tu EMPRESA con sitios web que venden
          </h1>

          <p className="t-lead mt-7 max-w-xl">
            Soy Danna Alvarez. Ayudo a emprendedores y negocios a aumentar sus ventas con páginas web estratégicas, optimizadas para conversión y crecimiento online.
          </p>

          <p className="mt-6 max-w-xl border-l-4 border-marigold-400 pl-4 font-display text-lg font-semibold text-ink-900 dark:text-white">
            Diseño enfocado en resultados reales, no solo en estética.
          </p>

          <div className="mt-9 flex flex-col gap-3 sm:flex-row">
            <a href="#projects" className="btn-primary px-7 py-4">
              Ver proyectos exitosos
            </a>
            <a href="#contact" className="btn-outline px-7 py-4">
              Cotización gratuita
            </a>
          </div>

          <dl className="mt-14 grid max-w-xl grid-cols-3 divide-x divide-ink-100 border-t border-ink-100 pt-6 dark:divide-ink-700 dark:border-ink-700">
            {stats.map((stat) => (
              <div key={stat.label} className="px-4 first:pl-0">
                <dt className="sr-only">{stat.label}</dt>
                <dd className="font-display text-3xl font-bold tracking-tight text-ink-900 dark:text-white sm:text-4xl">
                  {stat.value}
                </dd>
                <dd className="mt-1 text-sm leading-snug text-ink-500 dark:text-ink-300">{stat.label}</dd>
              </div>
            ))}
          </dl>
        </div>

        {/* Retrato en arco */}
        <div className="relative mx-auto w-full max-w-[19rem] sm:max-w-[22rem] lg:col-span-5 lg:max-w-[26rem]">
          <div className="arch absolute inset-0 translate-x-3 translate-y-3 sm:translate-x-5 sm:translate-y-5 bg-cobalt-600 dark:bg-cobalt-500" aria-hidden="true" />
          <div className="arch relative aspect-[4/5] bg-mist ring-1 ring-ink-100 dark:ring-ink-700">
            <img
              src="/me.jpg"
              alt="Danna Alvarez"
              className="h-full w-full object-cover object-top"
            />
          </div>
          <div
            className="absolute -left-3 bottom-16 h-14 w-14 rounded-full bg-marigold-400 sm:-left-8 sm:h-20 sm:w-20"
            aria-hidden="true"
          />
        </div>
      </div>

      <div className="wrap relative mt-16 hidden justify-center lg:flex">
        <a
          href="#about"
          className="inline-flex items-center gap-2 text-sm font-medium text-ink-500 transition-colors hover:text-cobalt-600 dark:text-ink-300 dark:hover:text-cobalt-300"
        >
          Conoce mi historia
          <ArrowDown className="h-4 w-4" aria-hidden="true" />
        </a>
      </div>
    </section>
  );
};
