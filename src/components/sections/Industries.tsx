import React, { useLayoutEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, ArrowUpRight, Check, HelpCircle } from 'lucide-react';
import { industries } from '../../data/digital';
import { useScrollAnimations } from '../../lib/useScrollAnimations';
import { gsap, prefersReducedMotion, scrollToTarget } from '../../lib/motion';

const OTHER = 'otro';

export const Industries: React.FC = () => {
  const ref = useRef<HTMLElement>(null);
  const panel = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(industries[0].id);
  useScrollAnimations(ref);

  // Transición suave al cambiar de negocio
  useLayoutEffect(() => {
    if (!panel.current || prefersReducedMotion()) return;
    const ctx = gsap.context(() => {
      gsap.from('[data-panel-item]', { y: 24, autoAlpha: 0, duration: 0.7, ease: 'expo.out', stagger: 0.05 });
    }, panel);
    return () => ctx.revert();
  }, [active]);

  const current = industries.find((i) => i.id === active);

  const tabs = [
    ...industries.map((i) => ({ id: i.id, label: i.label, icon: i.icon })),
    { id: OTHER, label: 'Otro negocio', icon: <HelpCircle className="h-5 w-5" /> },
  ];

  return (
    <section ref={ref} id="negocios" className="section">
      <div className="wrap">
        <div className="grid gap-8 lg:grid-cols-12 lg:items-end">
          <h2 className="t-h2 lg:col-span-7" data-split>Adaptado a tu negocio</h2>
          <p className="t-lead lg:col-span-5" data-fade>
            Elige tu tipo de negocio y mira cómo se vería en la práctica. Si no está en la lista, también lo hacemos.
          </p>
        </div>

        <div className="mt-12 grid grid-cols-2 gap-2 sm:flex sm:flex-wrap" role="tablist" aria-label="Tipo de negocio o evento" data-fade>
          {tabs.map((tab) => {
            const selected = tab.id === active;
            return (
              <button
                key={tab.id}
                type="button"
                role="tab"
                aria-selected={selected}
                aria-controls="industry-panel"
                onClick={() => {
                  setActive(tab.id);
                  // En celular, llevar al contenido elegido si quedó fuera de la pantalla
                  if (window.innerWidth < 640 && panel.current) {
                    const r = panel.current.getBoundingClientRect();
                    if (r.top > window.innerHeight * 0.6) scrollToTarget(panel.current);
                  }
                }}
                className={`flex min-h-[3.25rem] items-center gap-2.5 rounded-2xl px-4 py-3 text-left text-[0.9rem] leading-tight transition-colors duration-300 sm:inline-flex sm:rounded-full sm:px-5 sm:text-[0.95rem] [&_svg]:shrink-0 ${
                  selected ? 'bg-white text-night-900' : 'border border-line text-ice/80 hover:border-white/40 hover:text-white'
                }`}
              >
                {tab.icon}
                {tab.label}
              </button>
            );
          })}
        </div>

        <div ref={panel} id="industry-panel" role="tabpanel" className="mt-6 overflow-hidden rounded-5xl border border-line bg-night-850">
          {current ? (
            <div className="grid lg:grid-cols-12">
              <div className="grid gap-px bg-line sm:grid-cols-2 lg:col-span-7">
                <div className="bg-night-850 p-8 sm:p-10" data-panel-item>
                  <p className="text-sm text-mute">Antes</p>
                  <p className="mt-4 font-serif text-[1.7rem] leading-tight text-ice/70 sm:text-3xl">{current.before}</p>
                </div>
                <div className="relative bg-electric-500/[0.08] p-8 sm:p-10" data-panel-item>
                  <p className="text-sm text-electric-300">Después</p>
                  <p className="mt-4 font-serif text-[1.7rem] leading-tight text-white sm:text-3xl">{current.after}</p>
                  <ArrowRight className="absolute left-0 top-1/2 hidden h-8 w-8 -translate-x-1/2 -translate-y-1/2 rounded-full bg-electric-500 p-1.5 text-white sm:block" aria-hidden="true" />
                </div>
              </div>
              <div className="border-t border-line p-8 sm:p-10 lg:col-span-5 lg:border-l lg:border-t-0">
                <p className="text-sm text-mute" data-panel-item>Lo que implementaríamos</p>
                <ul className="mt-5 space-y-3">
                  {current.apps.map((app) => (
                    <li key={app} className="flex items-start gap-3 text-lg text-white" data-panel-item>
                      <Check className="mt-1.5 h-4 w-4 shrink-0 text-electric-400" aria-hidden="true" />
                      {app}
                    </li>
                  ))}
                </ul>
                <div className="mt-10 flex flex-col gap-3" data-panel-item>
                  <a href="#contact" className="btn-primary w-full !whitespace-normal" data-magnetic="0.15">
                    Pide tu diagnóstico gratuito
                  </a>
                  <Link to={current.link} className="btn-ghost w-full !whitespace-normal" data-magnetic="0.15">
                    {current.id === 'bodas' ? 'Ver opciones para bodas' : `Ver solución para ${current.label.toLowerCase()}`}
                    <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                  </Link>
                </div>
              </div>
            </div>
          ) : (
            <div className="flex flex-col items-start gap-6 p-8 sm:p-12 lg:flex-row lg:items-end lg:justify-between">
              <div data-panel-item>
                <p className="font-serif text-[clamp(1.8rem,3.4vw,3rem)] leading-tight text-white">
                  ¿Tu negocio no está en la lista? Igual se puede.
                </p>
                <p className="mt-4 max-w-xl text-lg text-mute">
                  Cuéntanos cómo trabajas hoy y diseñamos una solución para tu caso, sin plantillas.
                </p>
              </div>
              <a href="#contact" className="btn-primary btn-lg shrink-0" data-panel-item data-magnetic="0.25">
                Pide tu diagnóstico gratuito
              </a>
            </div>
          )}
        </div>
      </div>
    </section>
  );
};
