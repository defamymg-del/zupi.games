import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Lenis from "lenis";
import { useLayoutEffect, type RefObject } from "react";
import { reduced } from "./env";

gsap.registerPlugin(ScrollTrigger);
gsap.config({ nullTargetWarn: false });
// La barra de Safari en iPhone cambia el alto al hacer scroll: sin esto, las escenas saltan.
ScrollTrigger.config({ ignoreMobileResize: true });

export const EASE_OUT = "cubic-bezier(0.23, 1, 0.32, 1)";
export { gsap, ScrollTrigger };

let lenis: Lenis | null = null;
export function startLenis() {
  if (reduced || lenis) return () => {};
  lenis = new Lenis({ lerp: 0.11, wheelMultiplier: 0.95, autoRaf: false });
  lenis.on("scroll", ScrollTrigger.update);
  const tick = (t: number) => lenis?.raf(t * 1000);
  gsap.ticker.add(tick);
  gsap.ticker.lagSmoothing(0);
  return () => { gsap.ticker.remove(tick); lenis?.destroy(); lenis = null; };
}
let locks = 0;
/** Bloquea el scroll de la página mientras hay un panel abierto. */
export function lockScroll() {
  if (++locks === 1) { lenis?.stop(); document.documentElement.classList.add("locked"); }
  let done = false;
  return () => { if (done) return; done = true; if (--locks === 0) { lenis?.start(); document.documentElement.classList.remove("locked"); } };
}
export function scrollToY(y: number, immediate = false) {
  if (lenis) lenis.scrollTo(y, { immediate, duration: 1.6, easing: (t) => 1 - Math.pow(1 - t, 4), force: true });
  else window.scrollTo({ top: y, behavior: immediate || reduced ? "instant" : "smooth" });
}
export function goTo(id: string) {
  const el = document.getElementById(id);
  if (!el) return;
  const y = el.getBoundingClientRect().top + window.scrollY + Number(el.dataset.enter ?? 0) * innerHeight;
  // Distancias largas: se corta tras el telón para no pasar quince pantallas volando.
  if (!reduced && Math.abs(y - scrollY) > innerHeight * 4) window.dispatchEvent(new CustomEvent("centenari:curtain", { detail: () => scrollToY(y, true) }));
  else scrollToY(y);
  el.focus({ preventScroll: true });
}

/** Progreso 0..1 de una sección alta con escenario sticky. Función pura del scroll: avanza y retrocede igual. */
export function useProgress(ref: RefObject<HTMLElement | null>, cb: (p: number, velocity: number) => void, deps: unknown[] = []) {
  useLayoutEffect(() => {
    const el = ref.current; if (!el) return;
    const st = ScrollTrigger.create({
      trigger: el, start: "top top", end: "bottom bottom", invalidateOnRefresh: true,
      onUpdate: (s) => cb(s.progress, s.getVelocity()), onRefresh: (s) => cb(s.progress, 0),
    });
    cb(st.progress, 0);
    return () => st.kill();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, deps);
}
