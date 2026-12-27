import React, { useRef, useState } from 'react';
import { ArrowUpRight, BarChart3, Check, Megaphone } from 'lucide-react';
import { extraPackages, formatCop, landingPackage, packageNote, packages } from '../../data/digital';
import { GlowCard } from '../ui/GlowCard';
import { useScrollAnimations } from '../../lib/useScrollAnimations';
import { choosePackage } from '../../lib/choosePackage';

const LandingCard: React.FC = () => {
  const [withAddon, setWithAddon] = useState(false);
  const { addon } = landingPackage;
  const total = landingPackage.price + (withAddon ? addon.price : 0);
  const chosen = withAddon ? `${landingPackage.name} + ${addon.name.toLowerCase()}` : landingPackage.name;

  return (
    <GlowCard as="article" className="mt-4 p-6 sm:p-10" data-fade>
      <div className="grid gap-10 lg:grid-cols-12 lg:gap-12">
        <div className="lg:col-span-7">
          <span className="inline-flex items-center gap-2 text-electric-300">
            <Megaphone className="h-5 w-5" aria-hidden="true" />
            <span className="text-sm">Nuevo</span>
          </span>
          <h3 className="mt-4 text-2xl font-medium tracking-tight sm:text-[1.9rem]">{landingPackage.name}</h3>
          <p className="mt-2 text-mute">{landingPackage.forWho}</p>
          <ul className="mt-8 grid gap-3 border-t border-line pt-6 sm:grid-cols-2 sm:gap-x-8">
            {landingPackage.includes.map((item) => (
              <li key={item} className="flex items-start gap-2.5 text-ice/85">
                <Check className="mt-1 h-4 w-4 shrink-0 text-electric-400" aria-hidden="true" />
                {item}
              </li>
            ))}
          </ul>
        </div>

        <div className="flex flex-col lg:col-span-5">
          <p className="text-sm text-mute">{withAddon ? 'Total desde' : 'Desde'}</p>
          <p className="whitespace-nowrap text-[2.3rem] font-medium leading-none tracking-tightest text-white sm:text-[2.6rem]" aria-live="polite">
            <span key={total} className="inline-block animate-[priceIn_.5s_cubic-bezier(.2,.8,.2,1)]">{formatCop(total)}</span>
            <span className="ml-2 text-base font-normal tracking-normal text-mute">COP</span>
          </p>

          <button
            type="button"
            role="switch"
            aria-checked={withAddon}
            onClick={() => setWithAddon((v) => !v)}
            className={`mt-6 flex w-full rounded-3xl border p-5 text-left transition-colors duration-300 ${
              withAddon ? 'border-electric-400/60 bg-electric-500/[0.09]' : 'border-line hover:border-white/25'
            }`}
          >
            <span className="block min-w-0 flex-1">
              <span className="flex items-center gap-3">
                <BarChart3 className="h-5 w-5 shrink-0 text-electric-300" aria-hidden="true" />
                <span className="flex-1 font-medium leading-snug text-white">Agregar {addon.name.toLowerCase()}</span>
                <span
                  className={`relative h-6 w-11 shrink-0 rounded-full transition-colors duration-300 ${withAddon ? 'bg-electric-500' : 'bg-white/15'}`}
                  aria-hidden="true"
                >
                  <span
                    className={`absolute left-0.5 top-0.5 h-5 w-5 rounded-full bg-white shadow transition-transform duration-300 ease-[cubic-bezier(.2,.8,.2,1)] ${withAddon ? 'translate-x-5' : ''}`}
                  />
                </span>
              </span>
              <span className="mt-2 block text-ice/85">+ {formatCop(addon.price)} COP</span>
              <span className="mt-1.5 block text-sm leading-relaxed text-mute">{addon.detail}</span>
            </span>
          </button>

          <div className="min-h-6 flex-1" aria-hidden="true" />
          <a
            href="#contact"
            onClick={() => choosePackage(chosen)}
            className="btn-primary btn-lg w-full"
            data-magnetic="0.2"
          >
            Quiero esta landing
            <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
          </a>
        </div>
      </div>
    </GlowCard>
  );
};

export const Packages: React.FC = () => {
  const ref = useRef<HTMLElement>(null);
  useScrollAnimations(ref);

  return (
    <section ref={ref} id="packages" className="section overflow-x-clip">
      <div className="pointer-events-none absolute left-1/2 top-40 h-[30rem] w-[min(50rem,100%)] -translate-x-1/2 rounded-full bg-electric-600/15 blur-[150px]" aria-hidden="true" />
      <div className="wrap relative">
        <div className="grid gap-8 lg:grid-cols-12 lg:items-end">
          <h2 className="t-h2 lg:col-span-7" data-split>Paquetes</h2>
          <p className="t-lead lg:col-span-5" data-fade>
            Empieza con lo que necesitas hoy y crece por etapas. Todos se ajustan a tu negocio.
          </p>
        </div>

        <div className="mt-14 grid gap-4 lg:grid-cols-3" data-stagger>
          {packages.map((pkg) => (
            <GlowCard
              as="article"
              key={pkg.id}
              className={`p-8 sm:p-10 ${pkg.featured ? 'border-electric-400/60 bg-electric-500/[0.09] shadow-[0_0_80px_-30px_rgba(74,116,255,0.9)]' : ''}`}
            >
              <div className="flex h-full flex-col">
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <h3 className="text-2xl font-medium tracking-tight sm:text-[1.9rem]">{pkg.name}</h3>
                  {pkg.featured && <span className="rounded-full bg-white px-3 py-1 text-sm font-medium text-night-900">Recomendado</span>}
                </div>
                <p className="mt-2 text-mute">{pkg.forWho}</p>

                <p className="mt-8 text-sm text-mute">Desde</p>
                <p className="text-[2.6rem] font-medium leading-none tracking-tightest text-white">
                  {pkg.price}
                  <span className="ml-2 text-base font-normal tracking-normal text-mute">COP</span>
                </p>

                <ul className="mt-8 flex-1 space-y-3 border-t border-line pt-6">
                  {pkg.includes.map((item) => (
                    <li key={item} className="flex items-start gap-2.5 text-ice/85">
                      <Check className="mt-1 h-4 w-4 shrink-0 text-electric-400" aria-hidden="true" />
                      {item}
                    </li>
                  ))}
                </ul>

                <a
                  href="#contact"
                  onClick={() => choosePackage(`Paquete ${pkg.name}`)}
                  className={`${pkg.featured ? 'btn-primary' : 'btn-ghost'} btn-lg mt-10 w-full`}
                  data-magnetic="0.2"
                >
                  Quiero este paquete
                  <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                </a>
              </div>
            </GlowCard>
          ))}
        </div>

        <LandingCard />

        <ul className="mt-4 grid gap-px overflow-hidden rounded-4xl border border-line bg-line sm:grid-cols-2 lg:grid-cols-4" data-fade>
          {extraPackages.map((pkg) => (
            <li key={pkg.id} className="bg-night-900">
              <a
                href="#contact"
                onClick={() => choosePackage(pkg.name)}
                className="group flex h-full flex-col p-7 transition-colors duration-300 hover:bg-white/[0.03]"
              >
                <span className="flex items-center justify-between text-electric-300">
                  {pkg.icon}
                  <ArrowUpRight className="h-5 w-5 text-mute transition-all duration-500 group-hover:rotate-45 group-hover:text-white" aria-hidden="true" />
                </span>
                <span className="mt-6 text-xl font-medium text-white">{pkg.name}</span>
                <span className="mt-1 text-sm text-mute">{pkg.forWho}</span>
                <span className="mt-4 text-ice/80">{pkg.detail}</span>
                <span className="mt-auto pt-6 text-lg font-medium text-white">{pkg.price}</span>
              </a>
            </li>
          ))}
        </ul>

        <p className="mt-6 max-w-3xl text-sm text-mute" data-fade>{packageNote}</p>
      </div>
    </section>
  );
};
