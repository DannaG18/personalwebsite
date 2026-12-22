import React, { useEffect, useLayoutEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { gsap, stopScroll, prefersReducedMotion } from '../../lib/motion';

const navItems = [
  { href: '/#services', label: 'Servicios' },
  { href: '/#negocios', label: 'Tu negocio' },
  { href: '/#packages', label: 'Paquetes' },
  { href: '/#projects', label: 'Proyectos' },
  { href: '/#about', label: 'Nosotros' },
];

export const Navbar: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [hidden, setHidden] = useState(false);
  const menuRef = useRef<HTMLDivElement>(null);

  // Se oculta al bajar y reaparece al subir
  useEffect(() => {
    let last = window.scrollY;
    const onScroll = () => {
      const y = window.scrollY;
      setScrolled(y > 40);
      setHidden(y > 300 && y > last + 2);
      if (y < last - 2) setHidden(false);
      last = y;
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useLayoutEffect(() => {
    stopScroll(isOpen);
    if (!isOpen || !menuRef.current || prefersReducedMotion()) return;
    const ctx = gsap.context(() => {
      gsap.from(menuRef.current, { clipPath: 'inset(0 0 100% 0)', duration: 0.8, ease: 'expo.inOut' });
      gsap.from('[data-menu-item]', { yPercent: 110, duration: 0.9, ease: 'expo.out', stagger: 0.06, delay: 0.35 });
    }, menuRef);
    return () => ctx.revert();
  }, [isOpen]);

  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-60 transition-transform duration-500 ease-out ${
          hidden && !isOpen ? '-translate-y-full' : 'translate-y-0'
        }`}
      >
        <nav
          className={`mx-auto mt-3 flex h-16 max-w-[88rem] items-center justify-between rounded-full px-3 pl-6 transition-[background-color,border-color] duration-500 sm:mx-6 xl:mx-auto ${
            scrolled && !isOpen ? 'glass-strong' : 'border border-transparent'
          } mx-3`}
          aria-label="Principal"
        >
          <Link to="/" className="text-lg font-semibold tracking-tight text-white" onClick={() => setIsOpen(false)}>
            Danna <span className="font-serif text-xl font-normal italic text-electric-300">Alvarez</span>
          </Link>

          <ul className="hidden items-center gap-1 lg:flex">
            {navItems.map((item) => (
              <li key={item.href}>
                <a
                  href={item.href}
                  className="group relative block overflow-hidden rounded-full px-4 py-2 text-[0.95rem] text-ice/75 transition-colors hover:text-white"
                >
                  <span className="block transition-transform duration-500 ease-out group-hover:-translate-y-full">{item.label}</span>
                  <span className="absolute inset-x-4 top-2 block translate-y-full text-white transition-transform duration-500 ease-out group-hover:translate-y-0" aria-hidden="true">
                    {item.label}
                  </span>
                </a>
              </li>
            ))}
          </ul>

          <div className="flex items-center gap-2">
            <a href="/#contact" className="btn-primary hidden min-h-[3rem] px-6 py-2.5 text-[0.95rem] sm:inline-flex" data-magnetic="0.35">
              Diagnóstico gratuito
            </a>
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="flex h-12 w-12 flex-col items-center justify-center gap-1.5 rounded-full border border-line text-white lg:hidden"
              aria-label={isOpen ? 'Cerrar menú' : 'Abrir menú'}
              aria-expanded={isOpen}
            >
              <span className={`h-px w-5 bg-current transition-transform duration-300 ${isOpen ? 'translate-y-[3.5px] rotate-45' : ''}`} />
              <span className={`h-px w-5 bg-current transition-transform duration-300 ${isOpen ? '-translate-y-[3.5px] -rotate-45' : ''}`} />
            </button>
          </div>
        </nav>
      </header>

      {isOpen && (
        <div ref={menuRef} className="fixed inset-0 z-50 flex flex-col justify-end bg-night-900 px-6 pb-10 pt-28 lg:hidden">
          <ul className="space-y-1">
            {[...navItems, { href: '/#contact', label: 'Contacto' }].map((item) => (
              <li key={item.href} className="overflow-hidden">
                <a
                  href={item.href}
                  data-menu-item
                  onClick={() => setIsOpen(false)}
                  className="block text-[clamp(2.5rem,12vw,4rem)] font-medium leading-[1.1] tracking-tightest text-white"
                >
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
          <div className="mt-10 flex justify-between border-t border-line pt-6 text-sm text-mute">
            <a href="mailto:dg.alvarezr@gmail.com">dg.alvarezr@gmail.com</a>
            <span>Colombia</span>
          </div>
        </div>
      )}
    </>
  );
};
