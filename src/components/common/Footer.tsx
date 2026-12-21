import React, { useLayoutEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import { ArrowUp, Heart, Code, Linkedin, Github, Instagram } from 'lucide-react';
import { gsap, prefersReducedMotion, scrollToTarget } from '../../lib/motion';

export const Footer: React.FC = () => {
  const currentYear = new Date().getFullYear();
  const mark = useRef<HTMLDivElement>(null);

  const footerLinks = {
    navegacion: [
      { name: 'Servicios', href: '/#services' },
      { name: 'Tu negocio', href: '/#negocios' },
      { name: 'Paquetes', href: '/#packages' },
      { name: 'Proyectos', href: '/#projects' },
      { name: 'Nosotros', href: '/#about' },
      { name: 'Preguntas frecuentes', href: '/#faq' },
      { name: 'Contacto', href: '/#contact' },
    ],
    servicios: [
      { name: 'Restaurantes y cafeterías', href: '/services/restaurants' },
      { name: 'Tiendas online', href: '/services/stores' },
      { name: 'Clínicas y consultorios', href: '/services/medical' },
      { name: 'Profesionales y marca personal', href: '/services/personal-brand' },
      { name: 'Landing pages', href: '/services/landing' },
      { name: 'Diseño de marca', href: '/services/web-brand' },
      { name: 'Eventos y bodas', href: '/services/wedding' },
    ],
  };

  const socialLinks = [
    { name: 'LinkedIn', icon: <Linkedin className="h-5 w-5" />, url: 'https://www.linkedin.com/in/danna-alvarez-9794611a5/' },
    { name: 'GitHub', icon: <Github className="h-5 w-5" />, url: 'https://github.com/DannaG18' },
    { name: 'Instagram', icon: <Instagram className="h-5 w-5" />, url: 'https://instagram.com/dannag_alvarezr' },
  ];

  // El nombre gigante se rellena de color al llegar al final de la página
  useLayoutEffect(() => {
    if (!mark.current || prefersReducedMotion()) return;
    const ctx = gsap.context(() => {
      gsap.fromTo(
        '[data-fill]',
        { backgroundSize: '0% 100%' },
        {
          backgroundSize: '100% 100%',
          ease: 'none',
          scrollTrigger: { trigger: mark.current, start: 'top bottom', end: 'bottom bottom', scrub: true },
        }
      );
    }, mark);
    return () => ctx.revert();
  }, []);

  const linkClass = 'text-ice/70 transition-colors duration-300 hover:text-white';

  return (
    <footer className="relative overflow-hidden border-t border-line bg-night-950">
      <div className="wrap pt-24">
        <div className="grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <p className="text-2xl font-medium tracking-tight text-white">
              Danna <span className="font-serif italic text-electric-300">Alvarez</span>
            </p>
            <p className="mt-5 max-w-sm leading-relaxed text-mute">
              Digitalizamos negocios: sitios web, WhatsApp con chatbots e inteligencia artificial,
              y automatizaciones que trabajan por ti.
            </p>
          </div>

          <nav className="lg:col-span-2" aria-label="Navegación">
            <h4 className="text-sm text-mute">Navegación</h4>
            <ul className="mt-5 space-y-2.5">
              {footerLinks.navegacion.map((link) => (
                <li key={link.name}>
                  <a href={link.href} className={linkClass}>{link.name}</a>
                </li>
              ))}
            </ul>
          </nav>

          <nav className="lg:col-span-3" aria-label="Servicios">
            <h4 className="text-sm text-mute">Soluciones</h4>
            <ul className="mt-5 space-y-2.5">
              {footerLinks.servicios.map((link) => (
                <li key={link.name}>
                  <Link to={link.href} className={linkClass}>{link.name}</Link>
                </li>
              ))}
            </ul>
          </nav>

          <div className="lg:col-span-3">
            <h4 className="text-sm text-mute">Contacto</h4>
            <div className="mt-5 flex gap-2">
              {socialLinks.map((social) => (
                <a
                  key={social.name}
                  href={social.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={social.name}
                  data-magnetic="0.4"
                  className="flex h-11 w-11 items-center justify-center rounded-full border border-line text-ice transition-colors duration-300 hover:bg-white hover:text-night-900"
                >
                  {social.icon}
                </a>
              ))}
            </div>
            <a href="mailto:dg.alvarezr@gmail.com" className={`mt-5 block ${linkClass}`}>dg.alvarezr@gmail.com</a>
            <a href="tel:+573182010789" className={`mt-2 block ${linkClass}`}>+57 318 201 0789</a>
          </div>
        </div>

        <div className="mt-20 flex flex-col items-start justify-between gap-6 border-t border-line pt-8 text-sm text-mute md:flex-row md:items-center">
          <p>© {currentYear} Danna Alvarez. Todos los derechos reservados.</p>
          <p className="flex items-center gap-2">
            <span>Hecho con</span>
            <Heart className="h-4 w-4 text-electric-300" aria-label="amor" />
            <span>y</span>
            <Code className="h-4 w-4 text-electric-300" aria-label="código" />
            <span>por DG en Colombia</span>
          </p>
          <button
            type="button"
            onClick={() => scrollToTarget(0)}
            className="inline-flex items-center gap-2 text-ice transition-colors hover:text-white"
            data-magnetic="0.3"
          >
            Volver arriba
            <ArrowUp className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>
      </div>

      <div ref={mark} className="mt-10 select-none overflow-hidden" aria-hidden="true">
        <p className="whitespace-nowrap text-center text-[11.2vw] font-semibold uppercase leading-[0.8] tracking-tightest">
          <span
            data-fill
            className="t-outline bg-gradient-to-r from-electric-400 to-ice bg-clip-text bg-no-repeat [background-size:100%_100%]"
          >
            Danna Alvarez
          </span>
        </p>
      </div>
    </footer>
  );
};
