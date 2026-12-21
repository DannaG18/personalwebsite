import { useLayoutEffect, useRef, useState } from 'react';
import { gsap, prefersReducedMotion, setIntroDelay, stopScroll } from '../../lib/motion';

const LOADER_SECONDS = 2.1;

function shouldShow() {
  if (prefersReducedMotion()) return false;
  try {
    if (sessionStorage.getItem('intro-seen')) return false;
    sessionStorage.setItem('intro-seen', '1');
  } catch {
    /* sin almacenamiento: se muestra igual */
  }
  return true;
}

// Se decide una sola vez al cargar el módulo
const SHOW_INTRO = typeof window !== 'undefined' && shouldShow();

/** Pantalla de entrada: contador 0–100 y cortina que sube. Solo la primera vez por sesión. */
export const Loader: React.FC = () => {
  const show = SHOW_INTRO;
  const [done, setDone] = useState(!show);
  const root = useRef<HTMLDivElement>(null);
  const count = useRef<HTMLSpanElement>(null);
  const bar = useRef<HTMLDivElement>(null);
  const name = useRef<HTMLDivElement>(null);

  useLayoutEffect(() => {
    if (!show) {
      setIntroDelay(0.15);
      return;
    }
    setIntroDelay(LOADER_SECONDS - 0.35);
    stopScroll(true);
    const counter = { v: 0 };
    const tl = gsap.timeline({
      onComplete: () => {
        stopScroll(false);
        setDone(true);
      },
    });
    tl.from(name.current!.children, { yPercent: 120, duration: 0.9, ease: 'expo.out', stagger: 0.06 })
      .to(counter, {
        v: 100,
        duration: 1.2,
        ease: 'power2.inOut',
        onUpdate: () => {
          if (count.current) count.current.textContent = String(Math.round(counter.v)).padStart(3, '0');
        },
      }, 0.1)
      .from(bar.current, { scaleX: 0, transformOrigin: 'left', duration: 1.2, ease: 'power2.inOut' }, 0.1)
      .to(name.current!.children, { yPercent: -120, duration: 0.6, ease: 'expo.in', stagger: 0.03 }, 1.35)
      .to(root.current, { yPercent: -100, duration: 0.9, ease: 'expo.inOut' }, 1.45);

    return () => {
      tl.kill();
      stopScroll(false);
    };
  }, [show]);

  if (done) return null;

  return (
    <div ref={root} className="fixed inset-0 z-80 flex flex-col justify-between bg-night-900 p-6 sm:p-10" aria-hidden="true">
      <div className="flex justify-between text-sm text-mute">
        <span>Digitalización para negocios</span>
        <span>Colombia</span>
      </div>
      <div ref={name} className="flex overflow-hidden text-[clamp(2.5rem,9vw,8rem)] font-semibold uppercase leading-none tracking-tightest text-white">
        <span className="inline-block">Danna</span>
        <span className="inline-block">&nbsp;</span>
        <span className="inline-block font-serif font-normal normal-case italic tracking-normal text-electric-300">Alvarez</span>
      </div>
      <div>
        <div className="flex items-end justify-between">
          <span className="text-sm text-mute">Cargando</span>
          <span ref={count} className="font-serif text-6xl tabular-nums text-white sm:text-8xl">000</span>
        </div>
        <div ref={bar} className="mt-4 h-px w-full bg-electric-400" />
      </div>
    </div>
  );
};
