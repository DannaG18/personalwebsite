import React, { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Check, ChevronRight, MessageCircle, Star } from 'lucide-react';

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
  useEffect(() => {
    if (!pageTitle) return;
    const previous = document.title;
    document.title = pageTitle;
    return () => {
      document.title = previous;
    };
  }, [pageTitle]);

  return (
    <div className="bg-paper dark:bg-ink-950">
      {/* Encabezado */}
      <section className="relative overflow-hidden pb-20 pt-32 sm:pt-36">
        <div className="wrap grid items-end gap-14 lg:grid-cols-12">
          <div className="lg:col-span-8">
            <nav aria-label="Ruta" className="flex flex-wrap items-center gap-1.5 text-sm text-ink-500 dark:text-ink-300">
              <Link to="/" className="hover:text-cobalt-600 dark:hover:text-cobalt-300">Inicio</Link>
              <ChevronRight className="h-3.5 w-3.5" aria-hidden="true" />
              <Link to="/#services" className="hover:text-cobalt-600 dark:hover:text-cobalt-300">Servicios</Link>
              <ChevronRight className="h-3.5 w-3.5" aria-hidden="true" />
              <span className="font-medium text-ink-900 dark:text-white" aria-current="page">{breadcrumb}</span>
            </nav>

            <p className="mt-10 inline-flex items-center gap-2 rounded-full bg-white px-4 py-2 text-sm font-semibold text-cobalt-700 ring-1 ring-ink-100 [&_svg]:h-4 [&_svg]:w-4 dark:bg-ink-900 dark:text-cobalt-300 dark:ring-ink-700">
              {badgeIcon}
              {badgeText}
            </p>

            <h1 className="t-display mt-6 max-w-4xl">{title}</h1>

            <p className="t-lead mt-7 max-w-2xl">{intro}</p>

            <div className="mt-9 flex flex-col gap-3 sm:flex-row">
              <a href="#servicios" className="btn-primary px-7 py-4">
                {primaryCtaText}
              </a>
              <Link to="/#contact" className="btn-outline px-7 py-4">
                Consulta Gratuita
              </Link>
            </div>
          </div>

          <div className="hidden lg:col-span-3 lg:col-start-10 lg:block" aria-hidden="true">
            <div className="arch flex aspect-[3/4] [--arch-v:37.5%] items-end justify-center bg-cobalt-600 pb-12 text-white [&_svg]:h-20 [&_svg]:w-20 dark:bg-cobalt-500">
              {badgeIcon}
            </div>
          </div>
        </div>

        {metrics && metrics.length > 0 && (
          <div className="wrap mt-16">
            <dl className="grid grid-cols-2 gap-y-8 border-y border-ink-100 py-8 dark:border-ink-700 md:grid-cols-4">
              {metrics.map((metric) => (
                <div key={metric.label} className="border-ink-100 pr-4 dark:border-ink-700 md:border-r md:px-6 md:first:pl-0 md:last:border-r-0">
                  <dt className="sr-only">{metric.label}</dt>
                  <dd className="font-display text-4xl font-bold tracking-tight text-ink-900 dark:text-white">{metric.number}</dd>
                  <dd className="mt-1 text-sm leading-snug text-ink-500 dark:text-ink-300">{metric.label}</dd>
                </div>
              ))}
            </dl>
          </div>
        )}
      </section>

      {/* Soluciones */}
      <section id="servicios" className="pb-24 sm:pb-32">
        <div className="wrap space-y-6">
          {services.map((service, index) => {
            const highlighted = service.featured || service.popular;
            const flip = index % 2 === 1;
            return (
              <article
                key={service.id}
                className={`grid overflow-hidden rounded-4xl bg-white ring-1 dark:bg-ink-900 lg:grid-cols-12 ${
                  highlighted ? 'ring-2 ring-cobalt-500' : 'ring-ink-100 dark:ring-ink-700'
                }`}
              >
                <div className={`relative min-h-[16rem] bg-mist dark:bg-ink-800 lg:col-span-5 ${flip ? 'lg:order-2' : ''}`}>
                  <img
                    src={service.image}
                    alt={service.title}
                    className="absolute inset-0 h-full w-full object-cover"
                    loading="lazy"
                  />
                </div>

                <div className={`p-7 sm:p-10 lg:col-span-7 lg:p-12 ${flip ? 'lg:order-1' : ''}`}>
                  <div className="flex flex-wrap items-center gap-3">
                    <span className="icon-tile [&_svg]:h-6 [&_svg]:w-6" aria-hidden="true">{service.icon}</span>
                    <span className="rounded-full bg-mist px-3.5 py-1.5 text-sm font-semibold text-ink-900 dark:bg-ink-800 dark:text-white">
                      {service.price}
                    </span>
                    {highlighted && (
                      <span className="inline-flex items-center gap-1 rounded-full bg-marigold-400 px-3.5 py-1.5 text-sm font-semibold text-ink-900">
                        <Star className="h-3.5 w-3.5" aria-hidden="true" />
                        {service.popular && !service.featured ? 'Popular' : featuredLabel}
                      </span>
                    )}
                  </div>

                  <h2 className="mt-6 font-display text-3xl font-bold leading-tight tracking-tight sm:text-4xl">{service.title}</h2>
                  <p className="mt-4 max-w-[65ch] text-ink-600 dark:text-ink-200">{service.longDescription}</p>

                  <h3 className="mt-9 text-lg font-semibold">{benefitsHeading}</h3>
                  <ul className="mt-4 grid gap-5 sm:grid-cols-3">
                    {service.benefits.map((benefit) => (
                      <li key={benefit.title} className="border-t border-ink-100 pt-4 dark:border-ink-700">
                        <span className="text-cobalt-600 [&_svg]:h-5 [&_svg]:w-5 dark:text-cobalt-300" aria-hidden="true">{benefit.icon}</span>
                        <p className="mt-2 font-semibold text-ink-900 dark:text-white">{benefit.title}</p>
                        <p className="mt-1 text-sm text-ink-600 dark:text-ink-300">{benefit.description}</p>
                      </li>
                    ))}
                  </ul>

                  <h3 className="mt-9 text-lg font-semibold">Lo que incluye:</h3>
                  <ul className="mt-4 grid gap-x-6 gap-y-2.5 sm:grid-cols-2">
                    {service.features.map((feature) => (
                      <li key={feature} className="flex items-start gap-2.5 text-[0.95rem] text-ink-700 dark:text-ink-200">
                        <Check className="mt-1 h-4 w-4 flex-shrink-0 text-cobalt-600 dark:text-cobalt-300" aria-hidden="true" />
                        {feature}
                      </li>
                    ))}
                  </ul>

                  <Link to="/#contact" className="btn-primary mt-10">
                    {service.ctaText}
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </Link>
                </div>
              </article>
            );
          })}
        </div>
      </section>

      {/* Por qué elegir */}
      <section className="bg-ink-950 py-24 text-white dark:bg-ink-900 sm:py-28">
        <div className="wrap">
          <h2 className="t-h2 max-w-3xl text-white">{whyHeading}</h2>
          <ul className="mt-14 grid gap-10 md:grid-cols-3 md:gap-8">
            {whyChooseUs.map((reason) => (
              <li key={reason.title} className="border-t-2 border-cobalt-400 pt-6">
                <span className="text-cobalt-300 [&_svg]:h-7 [&_svg]:w-7" aria-hidden="true">{reason.icon}</span>
                <h3 className="mt-4 text-xl font-semibold text-white">{reason.title}</h3>
                <p className="mt-2 text-ink-200">{reason.description}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Llamado final */}
      <section className="py-24 sm:py-28">
        <div className="wrap">
          <div className="rounded-4xl bg-cobalt-600 px-7 py-14 text-white sm:px-14 sm:py-16 dark:bg-cobalt-700">
            <h2 className="t-h2 max-w-3xl text-white">{finalTitle}</h2>
            <p className="mt-6 max-w-2xl text-lg text-cobalt-100">{finalText}</p>
            <div className="mt-10 flex flex-col gap-3 sm:flex-row">
              <Link to="/#contact" className="btn-light px-7 py-4">
                <MessageCircle className="h-5 w-5 text-cobalt-600" aria-hidden="true" />
                Solicitar Consulta Gratuita
              </Link>
              <a
                href={`https://wa.me/573182010789?text=${encodeURIComponent(whatsappText)}`}
                target="_blank"
                rel="noopener noreferrer"
                className="btn border border-white/40 px-7 py-4 text-white hover:bg-white/10"
              >
                <MessageCircle className="h-5 w-5" aria-hidden="true" />
                WhatsApp Directo
              </a>
            </div>
            <p className="mt-6 text-sm text-cobalt-100">⚡ Respuesta garantizada en menos de 24 horas</p>
          </div>
        </div>
      </section>
    </div>
  );
};
