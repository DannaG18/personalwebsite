import React, { useEffect, useLayoutEffect, useRef, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { gsap, stopScroll, prefersReducedMotion, introDelay } from '../../lib/motion';

const navItems = [
  { id: 'services', href: '/#services', label: 'Servicios' },
  { id: 'negocios', href: '/#negocios', label: 'Tu negocio' },
  { id: 'packages', href: '/#packages', label: 'Paquetes' },
  { id: 'projects', href: '/#projects', label: 'Proyectos' },
  { id: 'about', href: '/#about', label: 'Nosotros' },
];

/** Texto que "rueda" hacia arriba al pasar el mouse */
const RollText: React.FC<{ children: string }> = ({ children }) => (
  <span className="relative block h-[1.4em] overflow-hidden leading-[1.4em]">
    <span className="block transition-transform duration-500 ease-[cubic-bezier(.2,.8,.2,1)] group-hover:-translate-y-1/2">
      <span className="block">{children}</span>
      <span className="block text-white" aria-hidden="true">{children}</span>
    </span>
  </span>
);

export const Navbar: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [active, setActive] = useState<string | null>(null);
  const { pathname } = useLocation();
  const headerRef = useRef<HTMLElement>(null);
  const menuRef = useRef<HTMLDivElement>(null);
  const listRef = useRef<HTMLUListElement>(null);
  const pillRef = useRef<HTMLSpanElement>(null);
  const progressRef = useRef<HTMLSpanElement>(null);

  // Estado compacto al bajar + barra de progreso de lectura
  useEffect(() => {
    const onScroll = () => {
      const y = window.scrollY;
      setScrolled(y > 60);
      const max = document.documentElement.scrollHeight - window.innerHeight;
      if (progressRef.current) progressRef.current.style.transform = `scaleX(${max > 0 ? y / max : 0})`;
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  // Sección activa (solo en la página principal)
  useEffect(() => {
    setActive(null);
    if (pathname !== '/') return;
    const visible = new Map<string, number>();
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => visible.set(e.target.id, e.isIntersecting ? e.intersectionRatio : 0));
        let best: string | null = null;
        let ratio = 0;
        visible.forEach((r, id) => {
          if (r > ratio) {
            ratio = r;
            best = id;
          }
        });
        setActive(best);
      },
      { rootMargin: '-35% 0px -55% 0px', threshold: [0, 0.01, 0.5, 1] }
    );
    const t = window.setTimeout(() => {
      navItems.forEach((item) => {
        const el = document.getElementById(item.id);
        if (el) io.observe(el);
      });
    }, 400);
    return () => {
      window.clearTimeout(t);
      io.disconnect();
    };
  }, [pathname]);

  // La pastilla se desliza hasta el enlace activo (y se recoloca si el menú cambia de tamaño)
  useLayoutEffect(() => {
    const pill = pillRef.current;
    const list = listRef.current;
    if (!pill || !list) return;
    const place = () => {
      const item = active ? list.querySelector<HTMLElement>(`[data-nav="${active}"]`)?.parentElement : null;
      if (!item) {
        pill.style.opacity = '0';
        return;
      }
      pill.style.opacity = '1';
      pill.style.width = `${item.offsetWidth}px`;
      pill.style.transform = `translate(${item.offsetLeft}px, -50%)`;
    };
    place();
    const ro = new ResizeObserver(place);
    ro.observe(list);
    return () => ro.disconnect();
  }, [active]);

  // Entrada del header tras el loader
  useLayoutEffect(() => {
    if (!headerRef.current || prefersReducedMotion()) return;
    const ctx = gsap.context(() => {
      gsap.from('[data-nav-in]', {
        y: -24,
        autoAlpha: 0,
        duration: 1,
        ease: 'expo.out',
        stagger: 0.06,
        delay: introDelay() + 0.4,
      });
    }, headerRef);
    return () => ctx.revert();
  }, []);

  // Menú móvil
  useLayoutEffect(() => {
    stopScroll(isOpen);
    if (!isOpen || !menuRef.current || prefersReducedMotion()) return;
    const ctx = gsap.context(() => {
      gsap.from(menuRef.current, { clipPath: 'inset(0 0 100% 0)', duration: 0.8, ease: 'expo.inOut' });
      gsap.from('[data-menu-item]', { yPercent: 110, duration: 0.9, ease: 'expo.out', stagger: 0.06, delay: 0.35 });
    }, menuRef);
    return () => ctx.revert();
  }, [isOpen]);

  const compact = scrolled && !isOpen;

  return (
    <>
      <header ref={headerRef} className="fixed inset-x-0 top-0 z-60 px-3 pt-3 sm:px-5 sm:pt-4">
        <nav
          aria-label="Principal"
          className={`relative mx-auto flex items-center justify-between rounded-full transition-[max-width,background-color,border-color,padding,box-shadow,height] duration-700 ease-[cubic-bezier(.2,.8,.2,1)] ${
            compact
              ? 'h-16 max-w-[62rem] border border-white/10 bg-night-900/70 pl-6 pr-2 shadow-[0_20px_60px_-20px_rgba(0,0,0,0.8)] backdrop-blur-2xl'
              : 'h-20 max-w-[88rem] border border-transparent bg-transparent pl-3 pr-1 sm:pl-6'
          }`}
        >
          <Link to="/" className="text-lg font-semibold tracking-tight text-white" onClick={() => setIsOpen(false)} data-nav-in>
            Danna <span className="font-serif text-xl font-normal italic text-electric-300">Alvarez</span>
          </Link>

          <ul ref={listRef} className="relative hidden items-center lg:flex" data-nav-in>
            <span
              ref={pillRef}
              className="absolute left-0 top-1/2 h-10 rounded-full bg-white/[0.08] ring-1 ring-white/10 transition-[transform,width,opacity] duration-500 ease-[cubic-bezier(.2,.8,.2,1)]"
              style={{ opacity: 0, transform: 'translate(0, -50%)' }}
              aria-hidden="true"
            />
            {navItems.map((item) => {
              const isActive = active === item.id;
              return (
                <li key={item.id} className="relative">
                  <a
                    href={item.href}
                    data-nav={item.id}
                    aria-current={isActive ? 'location' : undefined}
                    className={`group block rounded-full px-4 py-2 text-[0.95rem] transition-colors duration-300 ${
                      isActive ? 'text-white' : 'text-ice/70 hover:text-white'
                    }`}
                  >
                    <RollText>{item.label}</RollText>
                  </a>
                </li>
              );
            })}
          </ul>

          <div className="flex items-center gap-2" data-nav-in>
            <a
              href="/#contact"
              className={`btn-primary hidden text-[0.95rem] sm:inline-flex ${compact ? 'min-h-[3rem] px-6' : 'min-h-[3.25rem] px-7'}`}
              data-magnetic="0.3"
            >
              Diagnóstico gratuito
            </a>
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="flex h-12 w-12 flex-col items-center justify-center gap-1.5 rounded-full border border-white/15 bg-night-900/50 text-white backdrop-blur-md lg:hidden"
              aria-label={isOpen ? 'Cerrar menú' : 'Abrir menú'}
              aria-expanded={isOpen}
            >
              <span className={`h-px w-5 bg-current transition-transform duration-300 ${isOpen ? 'translate-y-[3.5px] rotate-45' : ''}`} />
              <span className={`h-px w-5 bg-current transition-transform duration-300 ${isOpen ? '-translate-y-[3.5px] -rotate-45' : ''}`} />
            </button>
          </div>

          {/* Progreso de lectura, visible en el estado compacto */}
          <span
            className={`pointer-events-none absolute inset-x-8 bottom-0 h-px overflow-hidden transition-opacity duration-500 ${compact ? 'opacity-100' : 'opacity-0'}`}
            aria-hidden="true"
          >
            <span ref={progressRef} className="block h-full origin-left scale-x-0 bg-gradient-to-r from-electric-500 to-electric-300" />
          </span>
        </nav>
      </header>

      {isOpen && (
        <div ref={menuRef} className="fixed inset-0 z-50 flex flex-col justify-end bg-night-900 px-6 pb-10 pt-28 lg:hidden">
          <ul className="space-y-1">
            {[...navItems, { id: 'contact', href: '/#contact', label: 'Contacto' }].map((item) => (
              <li key={item.id} className="overflow-hidden">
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
          <a href="/#contact" onClick={() => setIsOpen(false)} className="btn-primary btn-lg mt-10 w-full">
            Pide tu diagnóstico gratuito
          </a>
          <div className="mt-8 flex justify-between border-t border-line pt-6 text-sm text-mute">
            <a href="mailto:dg.alvarezr@gmail.com">dg.alvarezr@gmail.com</a>
            <span>Colombia</span>
          </div>
        </div>
      )}
    </>
  );
};
