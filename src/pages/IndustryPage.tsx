import React, { useEffect, useRef } from 'react';
import { Link, Navigate, useParams } from 'react-router-dom';
import { ArrowUpRight, Check } from 'lucide-react';
import { areas, extraPackages, industries, industryPages, packages } from '../data/digital';
import { SilkBackground } from '../components/motion/SilkBackground';
import { GlowCard } from '../components/ui/GlowCard';
import { useScrollAnimations } from '../lib/useScrollAnimations';
import { choosePackage } from '../lib/choosePackage';

/** Página de ejemplo por tipo de negocio: problema, solución y paquete recomendado */
export const IndustryPage: React.FC = () => {
  const { id = '' } = useParams();
  const root = useRef<HTMLDivElement>(null);
  const industry = industries.find((i) => i.id === id);
  const page = industryPages[id];
  useScrollAnimations(root, [id]);

  useEffect(() => {
    if (!industry) return;
    const previous = document.title;
    document.title = `${industry.label} | Danna Alvarez`;
    return () => {
      document.title = previous;
    };
  }, [industry]);

  if (!industry || !page) return <Navigate to="/#negocios" replace />;

  const main = packages.find((p) => p.id === page.recommended);
  const extra = extraPackages.find((p) => p.id === page.recommended);
  const packageTitle = main ? `Paquete ${main.name}` : extra?.name ?? '';

  return (
    <div ref={root}>
      {/* Encabezado */}
      <section className="grain relative isolate overflow-hidden pb-24 pt-36 sm:pt-44">
        <SilkBackground className="-z-10" />
        <div className="pointer-events-none absolute inset-x-0 bottom-0 -z-10 h-2/3 bg-gradient-to-b from-transparent to-night-950" aria-hidden="true" />
        <div className="wrap">
          <nav aria-label="Ruta" className="flex flex-wrap items-center gap-2 text-sm text-ice/60" data-fade="intro">
            <Link to="/" className="hover:text-white">Inicio</Link>
            <span aria-hidden="true">/</span>
            <Link to="/#negocios" className="hover:text-white">Tu negocio</Link>
            <span aria-hidden="true">/</span>
            <span className="text-white" aria-current="page">{industry.label}</span>
          </nav>

          <p className="glass mt-10 inline-flex items-center gap-2.5 rounded-full px-4 py-2 text-sm text-ice" data-fade="intro">
            {industry.icon}
            {industry.label}
          </p>

          <h1 className="t-mega mt-8 max-w-[16ch] !text-[clamp(2.6rem,6.6vw,7rem)]" data-split="intro">
            {page.title}
          </h1>

          <div className="mt-10 max-w-2xl" data-fade="intro" data-delay="0.3">
            <p className="text-lg leading-relaxed text-ice/80 sm:text-xl">{page.intro}</p>
            <div className="mt-9 flex flex-col gap-3 sm:flex-row">
              <Link to="/#contact" className="btn-primary" data-magnetic="0.25">Pide tu diagnóstico gratuito</Link>
              <a href="#recomendado" className="btn-ghost" data-magnetic="0.25">Ver paquete recomendado</a>
            </div>
          </div>
        </div>
      </section>

      {/* Problemas */}
      <section className="section pt-12">
        <div className="wrap grid gap-12 lg:grid-cols-12">
          <h2 className="t-h2 lg:col-span-5" data-split>¿Te suena familiar?</h2>
          <ul className="border-t border-line lg:col-span-7">
            {page.pains.map((pain) => (
              <li key={pain} className="border-b border-line py-7" data-fade>
                <p className="font-serif text-[clamp(1.5rem,2.8vw,2.4rem)] leading-tight text-white">{pain}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Solución por área */}
      <section className="section pt-0">
        <div className="wrap">
          <h2 className="t-h2 max-w-3xl" data-split>Cómo lo resolvemos</h2>
          <ul className="mt-14 grid gap-4 md:grid-cols-2" data-stagger>
            {areas.map((area) => (
              <GlowCard as="li" key={area.id} className="p-8 sm:p-10">
                <div className="flex items-center gap-3 text-electric-300">
                  <span className="flex h-11 w-11 items-center justify-center rounded-full bg-electric-500/15 ring-1 ring-electric-400/30 [&_svg]:h-5 [&_svg]:w-5" aria-hidden="true">
                    {area.icon}
                  </span>
                  <span className="text-sm font-medium">{area.title}</span>
                </div>
                <p className="mt-8 text-2xl font-medium leading-snug tracking-tight text-white sm:text-[1.75rem]">
                  {page.solutions[area.id]}
                </p>
              </GlowCard>
            ))}
          </ul>
        </div>
      </section>

      {/* Paquete recomendado */}
      <section id="recomendado" className="section pt-0">
        <div className="wrap">
          <div className="relative overflow-hidden rounded-5xl border border-electric-400/50 bg-electric-500/[0.08] p-8 shadow-[0_0_100px_-40px_rgba(74,116,255,0.9)] sm:p-12" data-fade>
            <div className="pointer-events-none absolute -right-24 -top-24 h-80 w-80 rounded-full bg-electric-500/30 blur-[100px]" aria-hidden="true" />
            <div className="relative grid gap-10 lg:grid-cols-12">
              <div className="lg:col-span-6">
                <p className="text-sm font-medium text-electric-300">Paquete recomendado</p>
                <h2 className="t-h2 mt-4">{main?.name ?? extra?.name}</h2>
                <p className="mt-5 max-w-lg text-lg text-ice/80">{page.why}</p>
                <p className="mt-8 text-sm text-mute">{main ? 'Desde' : ''}</p>
                <p className="text-[2.6rem] font-medium leading-none tracking-tightest text-white">
                  {main ? main.price : extra?.price}
                  {main && <span className="ml-2 text-base font-normal tracking-normal text-mute">COP</span>}
                </p>
              </div>
              <div className="flex flex-col lg:col-span-5 lg:col-start-8">
                <ul className="space-y-3 border-t border-line pt-6 lg:border-t-0 lg:pt-0">
                  {(main ? main.includes : extra ? [extra.detail] : []).map((item) => (
                    <li key={item} className="flex items-start gap-2.5 text-lg text-ice/90">
                      <Check className="mt-1.5 h-4 w-4 shrink-0 text-electric-400" aria-hidden="true" />
                      {item}
                    </li>
                  ))}
                </ul>
                <div className="mt-10 flex flex-col gap-3 sm:flex-row lg:mt-auto lg:pt-10">
                  <Link to="/#contact" onClick={() => choosePackage(packageTitle)} className="btn-primary" data-magnetic="0.25">
                    Quiero este paquete
                    <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                  </Link>
                  <Link to="/#packages" className="btn-ghost" data-magnetic="0.25">Ver todos los paquetes</Link>
                </div>
              </div>
            </div>
          </div>
          <p className="mt-6 text-mute" data-fade>{page.alternative}</p>
        </div>
      </section>

      {/* Cierre */}
      <section className="pb-28 sm:pb-36">
        <div className="wrap">
          <div className="flex flex-col items-start justify-between gap-8 border-t border-line pt-14 lg:flex-row lg:items-end" data-fade>
            <div>
              <h2 className="t-h2 max-w-3xl">¿Tu caso es diferente?</h2>
              <p className="mt-5 max-w-xl text-lg text-mute">
                Cuéntanos cómo trabajas hoy y diseñamos la solución para tu negocio, sin plantillas.
              </p>
            </div>
            <Link to="/#contact" className="btn-white shrink-0" data-magnetic="0.25">
              Pide tu diagnóstico gratuito
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
};
