import { useEffect, useRef } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { gsap, prefersReducedMotion, scrollToTarget, setIntroDelay, ScrollTrigger } from '../../lib/motion';

/**
 * Cortina entre páginas: al hacer clic en un enlace interno que cambia de ruta,
 * la cortina cubre la pantalla, se navega y luego se retira.
 * También maneja los enlaces a secciones (#contact, /#about) con scroll suave.
 */
export const PageTransition: React.FC = () => {
  const panel = useRef<HTMLDivElement>(null);
  const label = useRef<HTMLSpanElement>(null);
  const navigate = useNavigate();
  const location = useLocation();
  const busy = useRef(false);
  const covering = useRef(false);
  const first = useRef(true);

  // Interceptar clics en enlaces internos
  useEffect(() => {
    const onClick = (e: MouseEvent) => {
      if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
      const a = (e.target as HTMLElement).closest('a');
      if (!a || a.target === '_blank' || a.hasAttribute('download')) return;
      const href = a.getAttribute('href');
      if (!href || href.startsWith('mailto:') || href.startsWith('tel:')) return;

      const url = new URL(a.href, window.location.href);
      if (url.origin !== window.location.origin) return;

      const samePage = url.pathname === window.location.pathname;
      if (samePage) {
        if (url.hash) {
          e.preventDefault();
          e.stopPropagation();
          const el = document.getElementById(decodeURIComponent(url.hash.slice(1)));
          if (el) scrollToTarget(el);
          history.replaceState(null, '', url.hash);
        }
        return;
      }

      e.preventDefault();
      e.stopPropagation();
      if (busy.current) return;
      busy.current = true;

      const go = () => {
        setIntroDelay(0.6);
        navigate(url.pathname + url.search + url.hash);
      };
      if (prefersReducedMotion() || !panel.current) {
        go();
        busy.current = false;
        return;
      }
      covering.current = true;
      gsap
        .timeline({ onComplete: go })
        .set(panel.current, { yPercent: 100, autoAlpha: 1 })
        .to(panel.current, { yPercent: 0, duration: 0.7, ease: 'expo.inOut' })
        .fromTo(label.current, { yPercent: 100 }, { yPercent: 0, duration: 0.5, ease: 'expo.out' }, 0.35);
    };

    window.addEventListener('click', onClick, true);
    return () => window.removeEventListener('click', onClick, true);
  }, [navigate]);

  // Al cambiar de ruta: posicionar el scroll y retirar la cortina
  useEffect(() => {
    const isFirst = first.current;
    first.current = false;

    const targetId = location.hash ? decodeURIComponent(location.hash.slice(1)) : null;
    const place = () => {
      // Primero recalcular (las secciones fijadas añaden altura), luego posicionar
      ScrollTrigger.refresh();
      const el = targetId ? document.getElementById(targetId) : null;
      if (el) scrollToTarget(el, true);
      else if (!isFirst) scrollToTarget(0, true);
    };

    if (isFirst) {
      const t = window.setTimeout(place, 300);
      return () => window.clearTimeout(t);
    }

    requestAnimationFrame(place);
    // Segundo ajuste cuando ya cargaron imágenes y fuentes
    const settle = window.setTimeout(place, 450);
    if (panel.current && covering.current) {
      covering.current = false;
      gsap
        .timeline({ onComplete: () => { busy.current = false; } })
        .to(label.current, { yPercent: -100, duration: 0.4, ease: 'expo.in' })
        .to(panel.current, { yPercent: -100, duration: 0.8, ease: 'expo.inOut' }, 0.15)
        .set(panel.current, { autoAlpha: 0 });
    } else {
      busy.current = false;
    }
    return () => window.clearTimeout(settle);
  }, [location.pathname, location.hash]);

  return (
    <div
      ref={panel}
      className="invisible fixed inset-0 z-70 flex items-center justify-center bg-electric-600"
      aria-hidden="true"
    >
      <span className="overflow-hidden">
        <span ref={label} className="block font-serif text-5xl italic text-white sm:text-7xl">
          Danna Alvarez
        </span>
      </span>
    </div>
  );
};
