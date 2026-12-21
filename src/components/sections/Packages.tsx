import React, { useRef } from 'react';
import { ArrowUpRight, Check } from 'lucide-react';
import { extraPackages, packageNote, packages } from '../../data/digital';
import { GlowCard } from '../ui/GlowCard';
import { useScrollAnimations } from '../../lib/useScrollAnimations';

/** Avisa al formulario de contacto qué paquete eligió la persona */
const choosePackage = (name: string) => {
  window.dispatchEvent(new CustomEvent('choose-package', { detail: name }));
};

export const Packages: React.FC = () => {
  const ref = useRef<HTMLElement>(null);
  useScrollAnimations(ref);

  return (
    <section ref={ref} id="packages" className="section">
      <div className="pointer-events-none absolute left-1/2 top-40 h-[30rem] w-[50rem] -translate-x-1/2 rounded-full bg-electric-600/15 blur-[150px]" aria-hidden="true" />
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
                <div className="flex items-center justify-between gap-3">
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
                  className={`${pkg.featured ? 'btn-primary' : 'btn-white'} mt-10 w-full`}
                  data-magnetic="0.2"
                >
                  Quiero este paquete
                  <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                </a>
              </div>
            </GlowCard>
          ))}
        </div>

        <ul className="mt-4 grid gap-px overflow-hidden rounded-4xl border border-line bg-line md:grid-cols-3" data-fade>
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
