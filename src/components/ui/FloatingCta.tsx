import React, { useEffect, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { MessageCircle } from 'lucide-react';
import { WHATSAPP_URL } from '../../lib/contact';

/**
 * Botón fijo de WhatsApp (y de diagnóstico en celular, donde el menú no lo muestra).
 * Aparece después de la portada y se oculta cuando el formulario o el footer están a la vista.
 */
export const FloatingCta: React.FC = () => {
  const [pastHero, setPastHero] = useState(false);
  const [blocked, setBlocked] = useState(false);
  const { pathname } = useLocation();

  useEffect(() => {
    const onScroll = () => setPastHero(window.scrollY > window.innerHeight * 0.8);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const visible = new Set<Element>();
    const io = new IntersectionObserver((entries) => {
      entries.forEach((e) => (e.isIntersecting ? visible.add(e.target) : visible.delete(e.target)));
      setBlocked(visible.size > 0);
    });
    // Esperar a que la página nueva se pinte
    const t = window.setTimeout(() => {
      document.querySelectorAll('#contact, footer, #services').forEach((el) => io.observe(el));
    }, 300);
    return () => {
      window.clearTimeout(t);
      io.disconnect();
    };
  }, [pathname]);

  const show = pastHero && !blocked;

  return (
    <div
      className={`fixed inset-x-3 bottom-3 z-40 flex gap-2 transition-[transform,opacity] duration-500 ease-out sm:inset-x-auto sm:bottom-6 sm:right-6 ${
        show ? 'translate-y-0 opacity-100' : 'pointer-events-none translate-y-[150%] opacity-0'
      }`}
      style={{ paddingBottom: 'env(safe-area-inset-bottom)' }}
      aria-hidden={!show}
    >
      <Link to="/#contact" className="btn-primary flex-1 shadow-[0_12px_50px_-8px_rgba(74,116,255,0.95)] sm:hidden" tabIndex={show ? 0 : -1}>
        Diagnóstico gratuito
      </Link>
      <a
        href={WHATSAPP_URL + encodeURIComponent('Hola, quiero información para digitalizar mi negocio')}
        target="_blank"
        rel="noopener noreferrer"
        className="flex h-14 w-14 shrink-0 items-center justify-center rounded-full bg-white text-night-900 shadow-[0_12px_40px_-10px_rgba(0,0,0,0.6)] transition-colors hover:bg-ice"
        aria-label="Escríbenos por WhatsApp"
        tabIndex={show ? 0 : -1}
      >
        <MessageCircle className="h-6 w-6" aria-hidden="true" />
      </a>
    </div>
  );
};
