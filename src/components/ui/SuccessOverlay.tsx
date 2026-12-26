import React, { useEffect, useLayoutEffect, useRef } from 'react';
import { createPortal } from 'react-dom';
import { gsap, prefersReducedMotion, stopScroll } from '../../lib/motion';

const AUTO_CLOSE_SECONDS = 6;

interface SuccessOverlayProps {
  open: boolean;
  firstName?: string;
  onClose: () => void;
}

/**
 * Confirmación a pantalla completa tras enviar el formulario:
 * el fondo se difumina, se dibuja un check y se cierra sola a los pocos segundos.
 */
export const SuccessOverlay: React.FC<SuccessOverlayProps> = ({ open, firstName, onClose }) => {
  const root = useRef<HTMLDivElement>(null);
  const closeBtn = useRef<HTMLButtonElement>(null);
  const closing = useRef(false);

  const close = () => {
    if (closing.current) return;
    closing.current = true;
    if (prefersReducedMotion() || !root.current) {
      onClose();
      return;
    }
    gsap
      .timeline({ onComplete: onClose })
      .to('[data-ov-content]', { y: -30, autoAlpha: 0, duration: 0.5, ease: 'power3.in', stagger: 0.04 })
      .to(root.current, { backdropFilter: 'blur(0px)', backgroundColor: 'rgba(3,6,15,0)', duration: 0.6, ease: 'power2.inOut' }, 0.2);
  };

  // Entrada
  useLayoutEffect(() => {
    if (!open || !root.current) return;
    closing.current = false;
    stopScroll(true);
    closeBtn.current?.focus({ preventScroll: true });

    const reduce = prefersReducedMotion();
    const ctx = gsap.context(() => {
      if (reduce) return;
      const tl = gsap.timeline();
      tl.fromTo(
        root.current,
        { backdropFilter: 'blur(0px)', backgroundColor: 'rgba(3,6,15,0)' },
        { backdropFilter: 'blur(18px)', backgroundColor: 'rgba(3,6,15,0.55)', duration: 0.8, ease: 'power2.out' }
      )
        .from('[data-ov-glow]', { scale: 0.2, autoAlpha: 0, duration: 1.2, ease: 'expo.out' }, 0.1)
        .fromTo('[data-ov-ring]', { strokeDashoffset: 302 }, { strokeDashoffset: 0, duration: 0.9, ease: 'power2.inOut' }, 0.2)
        .fromTo('[data-ov-check]', { strokeDashoffset: 60 }, { strokeDashoffset: 0, duration: 0.5, ease: 'power3.out' }, 0.95)
        .from('[data-ov-badge]', { scale: 0.6, duration: 0.9, ease: 'elastic.out(1, 0.5)' }, 0.95)
        .fromTo('[data-ov-ripple]', { scale: 1, autoAlpha: 0.6 }, { scale: 2.4, autoAlpha: 0, duration: 1.4, ease: 'power2.out' }, 1.05)
        .from('[data-ov-line]', { yPercent: 110, duration: 1, ease: 'expo.out', stagger: 0.08 }, 0.9)
        .from('[data-ov-fade]', { y: 20, autoAlpha: 0, duration: 0.8, ease: 'expo.out', stagger: 0.08 }, 1.2);
    }, root);

    // Barra de cuenta regresiva y cierre automático
    const bar = root.current.querySelector<HTMLElement>('[data-ov-bar]');
    const countdown = bar
      ? gsap.fromTo(bar, { scaleX: 1 }, { scaleX: 0, duration: AUTO_CLOSE_SECONDS, ease: 'none', delay: reduce ? 0 : 1.2, onComplete: close })
      : null;

    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') close();
    };
    window.addEventListener('keydown', onKey);

    return () => {
      countdown?.kill();
      window.removeEventListener('keydown', onKey);
      ctx.revert();
      stopScroll(false);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [open]);

  useEffect(() => {
    if (!open) closing.current = false;
  }, [open]);

  if (!open) return null;

  return createPortal(
    <div
      ref={root}
      role="dialog"
      aria-modal="true"
      aria-labelledby="success-title"
      onClick={(e) => {
        if (e.target === e.currentTarget) close();
      }}
      className="fixed inset-0 z-[75] flex items-center justify-center overflow-hidden bg-night-950/55 px-6 backdrop-blur-[18px]"
    >
      <div className="pointer-events-none absolute left-1/2 top-1/2 h-[42rem] w-[42rem] -translate-x-1/2 -translate-y-1/2" aria-hidden="true">
        <div data-ov-glow className="h-full w-full rounded-full bg-electric-500/35 blur-[120px]" />
      </div>

      <div className="relative flex max-w-2xl flex-col items-center text-center">
        <div className="relative" aria-hidden="true">
          <span data-ov-ripple className="absolute inset-0 rounded-full border border-electric-300/70" />
          <svg data-ov-badge viewBox="0 0 104 104" className="relative h-28 w-28 sm:h-32 sm:w-32">
            <circle cx="52" cy="52" r="48" fill="rgba(74,116,255,0.18)" />
            <circle
              data-ov-ring
              cx="52"
              cy="52"
              r="48"
              fill="none"
              stroke="#7095FF"
              strokeWidth="3"
              strokeLinecap="round"
              strokeDasharray="302"
              transform="rotate(-90 52 52)"
            />
            <path
              data-ov-check
              d="M33 53 L46 66 L72 39"
              fill="none"
              stroke="#fff"
              strokeWidth="6"
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeDasharray="60"
            />
          </svg>
        </div>

        <h2 id="success-title" className="t-h2 mt-10">
          <span className="block overflow-hidden pb-1">
            <span data-ov-line className="block">{firstName ? `¡Listo, ${firstName}!` : '¡Mensaje enviado!'}</span>
          </span>
          <span className="block overflow-hidden pb-2">
            <span data-ov-line className="block font-serif font-normal italic text-electric-300">
              Recibimos tu solicitud
            </span>
          </span>
        </h2>

        <p data-ov-fade className="mt-6 max-w-md text-lg text-ice/85 sm:text-xl">
          Te respondemos en menos de 24 horas con tu diagnóstico y una propuesta inicial.
        </p>

        <button ref={closeBtn} data-ov-fade type="button" onClick={close} className="btn-white btn-lg mt-10">
          Seguir navegando
        </button>

        <div data-ov-fade className="mt-8 h-px w-40 overflow-hidden rounded-full bg-white/15" aria-hidden="true">
          <div data-ov-bar className="h-full w-full origin-left bg-electric-400" />
        </div>
      </div>
    </div>,
    document.body
  );
};
