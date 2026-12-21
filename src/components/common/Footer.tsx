import React from 'react';
import { Link } from 'react-router-dom';
import { Heart, Code, Linkedin, Github, Instagram } from 'lucide-react';

export const Footer: React.FC = () => {
  const currentYear = new Date().getFullYear();

  const footerLinks = {
    navegacion: [
      { name: 'Inicio', href: '/#home' },
      { name: 'Sobre mí', href: '/#about' },
      { name: 'Servicios', href: '/#services' },
      { name: 'Proyectos', href: '/#projects' },
      { name: 'Esencia', href: '/#style' },
      { name: 'Contacto', href: '/#contact' },
    ],
    servicios: [
      { name: 'Marca Personal y Portafolio', href: '/services/personal-brand' },
      { name: 'Diseño de Marca Web', href: '/services/web-brand' },
      { name: 'Landing Page', href: '/services/landing' },
      { name: 'Invitaciones para bodas', href: '/services/wedding' },
      { name: 'Restaurantes y cafeterías', href: '/services/restaurants' },
      { name: 'Tienda Online', href: '/services/stores' },
      { name: 'Clínicas estéticas y odontológicas', href: '/services/medical' },
    ],
  };

  const socialLinks = [
    { name: 'LinkedIn', icon: <Linkedin className="h-5 w-5" />, url: 'https://www.linkedin.com/in/danna-alvarez-9794611a5/' },
    { name: 'GitHub', icon: <Github className="h-5 w-5" />, url: 'https://github.com/DannaG18' },
    { name: 'Instagram', icon: <Instagram className="h-5 w-5" />, url: 'https://instagram.com/dannag_alvarezr' },
  ];

  const linkClass = 'text-ink-300 transition-colors hover:text-white';

  return (
    <footer className="bg-ink-950 text-white dark:border-t dark:border-ink-800">
      <div className="wrap py-20">
        <div className="grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <p className="flex items-center gap-2 font-display text-3xl font-bold tracking-tight">
              <span className="h-3.5 w-3.5 rounded-full bg-cobalt-400" aria-hidden="true" />
              Danna Alvarez
            </p>
            <p className="mt-5 max-w-md leading-relaxed text-ink-200">
              Desarrolladora de software especializada en crear soluciones web robustas para PyMEs.
              Transformo ideas en aplicaciones que impulsan el crecimiento de tu negocio.
            </p>
          </div>

          <nav className="lg:col-span-2" aria-label="Navegación">
            <h4 className="text-base font-semibold text-white">Navegación</h4>
            <ul className="mt-5 space-y-2.5">
              {footerLinks.navegacion.map((link) => (
                <li key={link.name}>
                  <a href={link.href} className={linkClass}>{link.name}</a>
                </li>
              ))}
            </ul>
          </nav>

          <nav className="lg:col-span-3" aria-label="Servicios">
            <h4 className="text-base font-semibold text-white">Servicios</h4>
            <ul className="mt-5 space-y-2.5">
              {footerLinks.servicios.map((link) => (
                <li key={link.name}>
                  <Link to={link.href} className={linkClass}>{link.name}</Link>
                </li>
              ))}
            </ul>
          </nav>

          <div className="lg:col-span-3">
            <h4 className="text-base font-semibold text-white">Contactame</h4>
            <div className="mt-5 flex gap-2">
              {socialLinks.map((social) => (
                <a
                  key={social.name}
                  href={social.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={social.name}
                  className="flex h-10 w-10 items-center justify-center rounded-full text-ink-200 ring-1 ring-ink-700 transition-colors hover:bg-white hover:text-ink-900"
                >
                  {social.icon}
                </a>
              ))}
            </div>
            <a href="mailto:dg.alvarezr@gmail.com" className={`mt-5 block ${linkClass}`}>
              dg.alvarezr@gmail.com
            </a>
            <a href="tel:+573182010789" className={`mt-2 block ${linkClass}`}>
              +57 318 201 0789
            </a>
          </div>
        </div>

        <div className="mt-16 flex flex-col items-center justify-between gap-4 border-t border-ink-800 pt-8 text-sm text-ink-300 md:flex-row">
          <p>© {currentYear} Danna Alvarez. Todos los derechos reservados.</p>
          <p className="flex items-center gap-2">
            <span>Hecho con</span>
            <Heart className="h-4 w-4 text-cobalt-300" aria-label="amor" />
            <span>y</span>
            <Code className="h-4 w-4 text-marigold-400" aria-label="código" />
            <span>por DG en Colombia</span>
          </p>
        </div>
      </div>
    </footer>
  );
};
