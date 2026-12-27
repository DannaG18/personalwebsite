import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { SplitText } from 'gsap/SplitText';
import Lenis from 'lenis';

gsap.registerPlugin(ScrollTrigger, SplitText);
// En celular, la barra del navegador cambia el alto al hacer scroll: no recalcular por eso
ScrollTrigger.config({ ignoreMobileResize: true });

export { gsap, ScrollTrigger, SplitText };

export const prefersReducedMotion = () =>
  typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

export const EASE = 'expo.out';

/* ---------- Scroll suave (Lenis) ---------- */

let lenis: Lenis | null = null;

export function startSmoothScroll() {
  if (lenis || prefersReducedMotion()) return;
  lenis = new Lenis({ duration: 1.15, easing: (t) => 1 - Math.pow(1 - t, 4), smoothWheel: true });
  lenis.on('scroll', ScrollTrigger.update);
  gsap.ticker.add((time) => lenis?.raf(time * 1000));
  gsap.ticker.lagSmoothing(0);
}

export function scrollToTarget(target: string | number | HTMLElement, immediate = false) {
  const offset = -88;
  if (lenis) {
    // Si el scroll estaba pausado (por ejemplo, con el menú móvil abierto), reanudarlo primero
    if (lenis.isStopped) lenis.start();
    if (immediate) lenis.resize();
    lenis.scrollTo(target, { offset: typeof target === 'number' ? 0 : offset, immediate, duration: 1.4 });
    return;
  }
  if (typeof target === 'number') {
    window.scrollTo({ top: target, behavior: immediate ? 'auto' : 'smooth' });
    return;
  }
  const el = typeof target === 'string' ? document.querySelector(target) : target;
  if (el) {
    const top = el.getBoundingClientRect().top + window.scrollY + offset;
    window.scrollTo({ top, behavior: immediate ? 'auto' : 'smooth' });
  }
}

export function stopScroll(stop: boolean) {
  if (!lenis) return;
  if (stop) lenis.stop();
  else lenis.start();
}

/* ---------- Retardo de entrada (tras el loader / la cortina) ---------- */

let introReadyAt = 0;

export function setIntroDelay(seconds: number) {
  introReadyAt = performance.now() + seconds * 1000;
}

export function introDelay() {
  return Math.max(0, (introReadyAt - performance.now()) / 1000);
}
