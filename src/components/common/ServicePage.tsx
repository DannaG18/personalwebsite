import React, { useEffect, useLayoutEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight, Check, MessageCircle, Star } from 'lucide-react';
import { SilkBackground } from '../motion/SilkBackground';
import { GlowCard } from '../ui/GlowCard';
import { useScrollAnimations } from '../../lib/useScrollAnimations';
import { gsap, prefersReducedMotion } from '../../lib/motion';

export interface ServiceBenefit {
  icon: React.ReactNode;
  title: string;
  description: string;
}

export interface ServiceOffer {
  id: number;
  icon: React.ReactNode;
  title: string;
  shortDescription?: string;
  longDescription: string;
  image: string;
  benefits: ServiceBenefit[];
  features: string[];
  price: string;
  ctaText: string;
  featured?: boolean;
  popular?: boolean;
}

export interface ServiceReason {
  icon: React.ReactNode;
  title: string;
  description: string;
}

export interface ServiceMetric {
  number: string;
  label: string;
}

export interface ServicePageProps {
  pageTitle?: string;
  breadcrumb: string;
  badgeIcon: React.ReactNode;
  badgeText: string;
  title: string;
  intro: string;
  metrics?: ServiceMetric[];
  primaryCtaText: string;
  services: ServiceOffer[];
  featuredLabel?: string;
  benefitsHeading: string;
  whyHeading: string;
  whyChooseUs: ServiceReason[];
  finalTitle: string;
  finalText: string;
  whatsappText: string;
}

export const ServicePage: React.FC<ServicePageProps> = ({
  pageTitle,
  breadcrumb,
  badgeIcon,
  badgeText,
  title,
  intro,
  metrics,
  primaryCtaText,
  services,
  featuredLabel = 'Recomendado',
  benefitsHeading,
  whyHeading,
  whyChooseUs,
  finalTitle,
  finalText,
  whatsappText,
}) => {
  const root = useRef<HTMLDivElement>(null);
  const stack = useRef<HTMLDivElement>(null);
  useScrollAnimations(root, [breadcrumb]);

  useEffect(() => {
    if (!pageTitle) return;
    const previous = document.title;
    document.title = pageTitle;
    return () => {
      document.title = previous;
    };
  }, [pageTitle]);

  // Ofertas apiladas, igual que los proyectos
  useLayoutEffect(() => {
    if (prefersReducedMotion() || !stack.current) return;
    const mm = gsap.matchMedia();
    mm.add('(min-width: 1024px)', () => {
      const cards = gsap.utils.toArray<HTMLElement>(stack.current!.querySelectorAll('[data-stack-card]'));
      cards.forEach((card, i) => {
        const next = cards[i + 1];
        if (!next) return;
        gsap.to(card.firstElementChild, {
          scale: 0.92,
          filter: 'brightness(0.4)',
          ease: 'none',
          scrollTrigger: { trigger: next, start: 'top bottom', end: 'top 20%', scrub: true },
        });
      });
    });
    return () => mm.revert();
  }, [breadcrumb]);

  const words = title.split(' ');
  const half = Math.ceil(words.length / 2);

  return (
    <div ref={root}>
      {/* Encabezado */}
      <section className="grain relative isolate overflow-hidden pb-20 pt-36 sm:pt-44">
        <SilkBackground className="-z-10" />
        <div className="pointer-events-none absolute inset-x-0 bottom-0 -z-10 h-2/3 bg-gradient-to-b from-transparent to-night-950" aria-hidden="true" />

        <div className="wrap">
          <nav aria-label="Ruta" className="flex flex-wrap items-center gap-2 text-sm text-ice/60" data-fade="intro">
            <Link to="/" className="hover:text-white">Inicio</Link>
            <span aria-hidden="true">/</span>
            <Link to="/#services" className="hover:text-white">Servicios</Link>
            <span aria-hidden="true">/</span>
            <span className="text-white" aria-current="page">{breadcrumb}</span>
          </nav>

          <p className="glass mt-10 inline-flex items-center gap-2.5 rounded-full px-4 py-2 text-sm text-ice [&_svg]:h-4 [&_svg]:w-4" data-fade="intro">
            {badgeIcon}
            {badgeText}
          </p>

          <h1 className="t-mega mt-8 max-w-[14ch] !text-[clamp(2.8rem,7.4vw,8rem)]">
            <span className="block" data-split="intro">{words.slice(0, half).join(' ')}</span>
            <span className="block" data-split="intro" data-delay="0.1">{words.slice(half).join(' ')}</span>
          </h1>

          <div className="mt-12 grid gap-10 lg:grid-cols-12">
            <div className="lg:col-span-6" data-fade="intro" data-delay="0.3">
              <p className="text-lg leading-relaxed text-ice/80 sm:text-xl">{intro}</p>
              <div className="mt-9 flex flex-col gap-3 sm:flex-row">
                <a href="#servicios" className="btn-primary" data-magnetic="0.25">{primaryCtaText}</a>
                <Link to="/#contact" className="btn-ghost" data-magnetic="0.25">Consulta Gratuita</Link>
              </div>
            </div>

            {metrics && metrics.length > 0 && (
              <dl className="grid grid-cols-2 gap-x-6 gap-y-8 self-end lg:col-span-5 lg:col-start-8" data-fade="intro" data-delay="0.45">
                {metrics.map((metric) => (
                  <div key={metric.label} className="border-t border-line pt-4">
                    <dt className="sr-only">{metric.label}</dt>
                    <dd className="text-4xl font-medium tracking-tightest text-white sm:text-5xl" data-count={metric.number} data-count-intro>
                      {metric.number}
                    </dd>
                    <dd className="mt-1 text-sm text-mute">{metric.label}</dd>
                  </div>
                ))}
              </dl>
            )}
          </div>
        </div>
      </section>

      {/* Soluciones apiladas */}
      <section id="servicios" className="pb-28 pt-10">
        <div ref={stack} className="wrap">
          {services.map((service, i) => {
            const highlighted = service.featured || service.popular;
            return (
              <div key={service.id} data-stack-card className="mb-6 lg:sticky lg:mb-[10vh]" style={{ top: `calc(6.5rem + ${i * 1.25}rem)` }}>
                <article
                  className={`grid origin-top overflow-hidden rounded-5xl border bg-night-850 lg:grid-cols-12 ${
                    highlighted ? 'border-electric-400/60 shadow-[0_0_80px_-30px_rgba(74,116,255,0.8)]' : 'border-line'
                  }`}
                >
                  <div className="relative min-h-[16rem] overflow-hidden bg-night-800 lg:col-span-5">
                    <img src={service.image} alt={service.title} className="absolute inset-0 h-full w-full object-cover opacity-90" loading="lazy" />
                    <div className="absolute inset-0 bg-gradient-to-t from-night-850/80 via-transparent to-transparent lg:bg-gradient-to-r lg:from-transparent lg:to-night-850/60" aria-hidden="true" />
                    <span className="absolute left-6 top-6 font-serif text-5xl italic text-white">{String(i + 1).padStart(2, '0')}</span>
                  </div>

                  <div className="p-7 sm:p-10 lg:col-span-7 lg:p-12">
                    <div className="flex flex-wrap items-center gap-3">
                      <span className="flex h-12 w-12 items-center justify-center rounded-full bg-electric-500/15 text-electric-300 ring-1 ring-electric-400/30 [&_svg]:h-6 [&_svg]:w-6" aria-hidden="true">
                        {service.icon}
                      </span>
                      <span className="chip text-white">{service.price}</span>
                      {highlighted && (
                        <span className="inline-flex items-center gap-1 rounded-full bg-white px-3 py-1 text-sm font-medium text-night-900">
                          <Star className="h-3.5 w-3.5" aria-hidden="true" />
                          {service.popular && !service.featured ? 'Popular' : featuredLabel}
                        </span>
                      )}
                    </div>

                    <h2 className="mt-6 text-3xl font-medium leading-tight tracking-tight sm:text-[2.6rem]">{service.title}</h2>
                    <p className="mt-4 max-w-[65ch] text-mute">{service.longDescription}</p>

                    <h3 className="mt-9 text-sm font-medium text-electric-300">{benefitsHeading}</h3>
                    <ul className="mt-4 grid gap-5 sm:grid-cols-3">
                      {service.benefits.map((benefit) => (
                        <li key={benefit.title} className="border-t border-line pt-4">
                          <span className="text-electric-300 [&_svg]:h-5 [&_svg]:w-5" aria-hidden="true">{benefit.icon}</span>
                          <p className="mt-2 font-medium text-white">{benefit.title}</p>
                          <p className="mt-1 text-sm text-mute">{benefit.description}</p>
                        </li>
                      ))}
                    </ul>

                    <h3 className="mt-9 text-sm font-medium text-electric-300">Lo que incluye:</h3>
                    <ul className="mt-4 grid gap-x-6 gap-y-2.5 sm:grid-cols-2">
                      {service.features.map((feature) => (
                        <li key={feature} className="flex items-start gap-2.5 text-[0.95rem] text-ice/80">
                          <Check className="mt-1 h-4 w-4 shrink-0 text-electric-400" aria-hidden="true" />
                          {feature}
                        </li>
                      ))}
                    </ul>

                    <Link to="/#contact" className="btn-white mt-10" data-magnetic="0.25">
                      {service.ctaText}
                      <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                    </Link>
                  </div>
                </article>
              </div>
            );
          })}
        </div>
      </section>

      {/* Por qué elegir */}
      <section className="section">
        <div className="wrap">
          <h2 className="t-h2 max-w-4xl" data-split>{whyHeading}</h2>
          <ul className="mt-16 grid gap-4 md:grid-cols-3" data-stagger>
            {whyChooseUs.map((reason) => (
              <GlowCard as="li" key={reason.title} className="p-8 sm:p-10">
                <span className="flex h-14 w-14 items-center justify-center rounded-full bg-electric-500/15 text-electric-300 ring-1 ring-electric-400/30 [&_svg]:h-7 [&_svg]:w-7" aria-hidden="true">
                  {reason.icon}
                </span>
                <h3 className="mt-12 text-2xl font-medium tracking-tight">{reason.title}</h3>
                <p className="mt-3 text-mute">{reason.description}</p>
              </GlowCard>
            ))}
          </ul>
        </div>
      </section>

      {/* Llamado final */}
      <section className="pb-28 sm:pb-36">
        <div className="wrap">
          <div className="relative overflow-hidden rounded-5xl bg-electric-600 px-7 py-16 sm:px-14 sm:py-24" data-fade>
            <div className="pointer-events-none absolute -right-24 -top-24 h-96 w-96 rounded-full bg-white/25 blur-[100px]" aria-hidden="true" />
            <div className="pointer-events-none absolute -bottom-32 left-1/4 h-80 w-80 rounded-full bg-night-900/50 blur-[100px]" aria-hidden="true" />
            <h2 className="t-h2 relative max-w-4xl" data-split>{finalTitle}</h2>
            <p className="relative mt-6 max-w-2xl text-lg text-white/80">{finalText}</p>
            <div className="relative mt-10 flex flex-col gap-3 sm:flex-row">
              <Link to="/#contact" className="btn-white" data-magnetic="0.25">
                <MessageCircle className="h-5 w-5" aria-hidden="true" />
                Solicitar Consulta Gratuita
              </Link>
              <a
                href={`https://wa.me/573182010789?text=${encodeURIComponent(whatsappText)}`}
                target="_blank"
                rel="noopener noreferrer"
                className="btn border border-white/40 text-white hover:bg-white/10"
                data-magnetic="0.25"
              >
                <MessageCircle className="h-5 w-5" aria-hidden="true" />
                WhatsApp Directo
              </a>
            </div>
            <p className="relative mt-6 text-sm text-white/75">⚡ Respuesta garantizada en menos de 24 horas</p>
          </div>
        </div>
      </section>
    </div>
  );
};
