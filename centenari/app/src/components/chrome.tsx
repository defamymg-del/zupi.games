import { AnimatePresence, motion } from "motion/react";
import { useEffect, useRef, useState } from "react";
import { useLang } from "@/lib/i18n";
import { SECTIONS } from "@/lib/content";
import { goTo, gsap, lockScroll, ScrollTrigger, scrollToY } from "@/lib/motion";
import { finePointer, reduced } from "@/lib/env";
import { setSound } from "@/lib/sound";
import { Btn, Cross, SoundIcon } from "./ui";

/** Telón de celosía para saltos largos y cambios de página. */
export function Curtain() {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const el = ref.current!, [a, b] = Array.from(el.children) as HTMLElement[]; let tl: gsap.core.Timeline | null = null;
    const run = (e: Event) => {
      const mid = (e as CustomEvent<() => void>).detail;
      if (reduced) return mid();
      tl?.kill(); // si se vuelve a pedir a mitad, retoma desde donde están las hojas
      tl = gsap.timeline().set(el, { visibility: "visible" })
        .to([a, b], { xPercent: 0, duration: 0.55, ease: "power4.inOut" })
        .add(() => mid()).to({}, { duration: 0.12 })
        .add(() => ScrollTrigger.update())
        .to(a, { xPercent: -101, duration: 0.85, ease: "power4.inOut" }).to(b, { xPercent: 101, duration: 0.85, ease: "power4.inOut" }, "<")
        .set(el, { visibility: "hidden" });
    };
    gsap.set(a, { xPercent: -101 }); gsap.set(b, { xPercent: 101 });
    addEventListener("centenari:curtain", run); return () => { removeEventListener("centenari:curtain", run); tl?.kill(); };
  }, []);
  return <div ref={ref} aria-hidden="true" className="fixed inset-0 z-[90] flex" style={{ visibility: "hidden" }}><div className="leaf relative h-full w-1/2" /><div className="leaf relative h-full w-1/2" /></div>;
}

export function Cursor() {
  const dot = useRef<HTMLDivElement>(null), ring = useRef<HTMLDivElement>(null), lab = useRef<HTMLElement>(null);
  const { lang } = useLang();
  useEffect(() => {
    if (!finePointer || reduced) return;
    const d = dot.current!, r = ring.current!, x = gsap.quickTo(r, "x", { duration: 0.35, ease: "power3" }), y = gsap.quickTo(r, "y", { duration: 0.35, ease: "power3" });
    let first = true;
    const mv = (e: PointerEvent) => {
      if (e.pointerType !== "mouse") return;
      if (first) { document.documentElement.classList.add("has-cursor"); gsap.set(r, { x: e.clientX, y: e.clientY }); d.style.visibility = r.style.visibility = "visible"; first = false; }
      d.style.transform = `translate3d(${e.clientX}px,${e.clientY}px,0)`; x(e.clientX); y(e.clientY);
      const t = e.target as Element, drag = t.closest?.("[data-drag]"), hit = t.closest?.("a,button,input,select,label,[role=button]");
      r.dataset.s = hit ? "link" : drag ? "drag" : ""; if (lab.current) lab.current.textContent = !hit && drag ? (document.documentElement.lang === "en" ? "Drag" : "Arrastra") : "";
    };
    const out = () => { r.dataset.s = "hide"; };
    addEventListener("pointermove", mv, { passive: true }); document.addEventListener("pointerleave", out);
    return () => { removeEventListener("pointermove", mv); document.removeEventListener("pointerleave", out); document.documentElement.classList.remove("has-cursor"); };
  }, [lang]);
  if (!finePointer || reduced) return null;
  return <div aria-hidden="true"><div ref={ring} className="cur cur-ring" style={{ visibility: "hidden" }}><span><i ref={lab} /></span></div><div ref={dot} className="cur cur-dot" style={{ visibility: "hidden" }} /></div>;
}

function LangSwitch({ className = "" }: { className?: string }) {
  const { lang, setLang } = useLang();
  return (
    <div className={`flex items-center gap-1 ${className}`} role="group" aria-label="Idioma / Language">
      {(["es", "en"] as const).map((k) => <button key={k} type="button" lang={k} aria-pressed={lang === k} aria-label={k === "es" ? "Español" : "English"} onClick={() => setLang(k)} className={`link grid min-h-11 min-w-9 place-items-center uppercase ${lang === k ? "on" : "opacity-75"}`}>{k}</button>)}
    </div>
  );
}

export function Nav({ active, tone, hidden }: { active: string; tone: "dark" | "light"; hidden: boolean }) {
  const { t } = useLang(); const [open, setOpen] = useState(false), [snd, setSnd] = useState(false);
  const btn = useRef<HTMLButtonElement>(null), panel = useRef<HTMLDivElement>(null);
  useEffect(() => {
    if (!open) return;
    const un = lockScroll(), key = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
      if (e.key === "Tab") { const f = [btn.current!, ...panel.current!.querySelectorAll<HTMLElement>("a,button")], i = f.indexOf(document.activeElement as HTMLElement), n = i + (e.shiftKey ? -1 : 1); if (i < 0 || n < 0 || n >= f.length) { e.preventDefault(); f[(n + f.length) % f.length].focus(); } }
    };
    addEventListener("keydown", key); const b = btn.current; return () => { removeEventListener("keydown", key); un(); b?.focus({ preventScroll: true }); };
  }, [open]);
  const go = (id: string) => { setOpen(false); requestAnimationFrame(() => requestAnimationFrame(() => goTo(id))); };
  const links = SECTIONS.filter((s) => !["entrada", "ascensor", "reservas"].includes(s.id));
  return (
    <>
      <header className="nav fixed inset-x-0 top-0 z-[70] flex items-center justify-between px-[var(--gut)] pt-[max(0.9rem,env(safe-area-inset-top))]" data-on={open ? "dark" : tone} style={{ transform: hidden && !open ? "translateY(-110%)" : undefined }}>
        <button type="button" onClick={() => go("entrada")} className="display min-h-11 text-left text-[1.35rem] leading-none tracking-normal lg:text-[1.6rem]">Grand Hotel Centenari</button>
        <nav className="hidden items-center gap-7 xl:flex" aria-label={t({ es: "Principal", en: "Main" })}>
          {links.map((s) => <button key={s.id} type="button" onClick={() => go(s.id)} aria-current={active === s.id} className="link min-h-11">{t(s.label)}</button>)}
        </nav>
        <div className="flex items-center gap-2 sm:gap-4">
          <LangSwitch className="hidden sm:flex" />
          <button type="button" aria-pressed={snd} aria-label={t({ es: "Sonido ambiental", en: "Ambient sound" })} onClick={() => { setSnd(!snd); void setSound(!snd); }} className="grid h-11 w-11 place-items-center"><SoundIcon on={snd} /></button>
          <div className="hidden md:block"><Btn v="line" className="!min-h-11 !px-5 !py-2" onClick={() => go("reservas")}>{t({ es: "Disponibilidad", en: "Availability" })}</Btn></div>
          <button ref={btn} type="button" aria-expanded={open} aria-controls="menu" aria-label={open ? t({ es: "Cerrar menú", en: "Close menu" }) : t({ es: "Abrir menú", en: "Open menu" })} onClick={() => setOpen(!open)} className="relative -mr-2 grid h-11 w-11 place-items-center xl:hidden">
            <span className="absolute h-px w-6 bg-current transition-transform duration-300 ease-out" style={{ transform: open ? "rotate(45deg)" : "translateY(-4px)" }} /><span className="absolute h-px w-6 bg-current transition-transform duration-300 ease-out" style={{ transform: open ? "rotate(-45deg)" : "translateY(4px)" }} />
          </button>
        </div>
      </header>
      <AnimatePresence>
        {open && (
          <motion.div id="menu" ref={panel} role="dialog" aria-modal="true" aria-label={t({ es: "Menú", en: "Menu" })} className="fixed inset-0 z-[60] flex flex-col justify-end overflow-y-auto bg-walnut px-[var(--gut)] pb-[max(2rem,env(safe-area-inset-bottom))] pt-24 text-cream"
            initial={reduced ? { opacity: 0 } : { clipPath: "inset(0 0 100% 0)" }} animate={reduced ? { opacity: 1 } : { clipPath: "inset(0 0 0% 0)" }} exit={reduced ? { opacity: 0 } : { clipPath: "inset(0 0 100% 0)", transition: { duration: 0.38, ease: [0.77, 0, 0.175, 1] } }} transition={{ duration: 0.55, ease: [0.77, 0, 0.175, 1] }}>
            <ul className="mb-auto">
              {SECTIONS.map((s) => <li key={s.id} className="border-b border-gold/25"><button type="button" onClick={() => go(s.id)} aria-current={active === s.id} className={`display w-full py-[1.35svh] text-left text-[min(2.5rem,5.4svh)] ${active === s.id ? "text-gold" : ""}`}>{t(s.label)}</button></li>)}
            </ul>
            <div className="mt-8 flex items-center justify-between"><LangSwitch /><a className="link" href="tel:+34961644240">+34 961 644 240</a></div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}

/** Indicador lateral: el recorrido como el hueco de un ascensor, con la cabina marcando dónde estás. */
export function Progress({ active, tone }: { active: string; tone: "dark" | "light" }) {
  const { t } = useLang(); const car = useRef<HTMLSpanElement>(null), top = useRef<HTMLSpanElement>(null), box = useRef<HTMLDivElement>(null);
  useEffect(() => {
    // La cabina interpola entre las posiciones reales de los botones, no sobre el total de la página.
    const up = () => {
      const max = ScrollTrigger.maxScroll(window) || 1; if (top.current) top.current.style.transform = `scaleX(${scrollY / max})`;
      const els = SECTIONS.map((s) => document.getElementById(s.id)).filter(Boolean) as HTMLElement[]; if (!els.length || !car.current || !box.current) return;
      let k = 0; for (let i = 0; i < els.length; i++) { const r = els[i].getBoundingClientRect(); if (r.top <= innerHeight * 0.5) k = i + Math.min(1, Math.max(0, (innerHeight * 0.5 - r.top) / r.height)); }
      car.current.style.transform = `translate3d(0,${(k / SECTIONS.length) * box.current.offsetHeight}px,0)`;
    };
    const st = ScrollTrigger.create({ start: 0, end: "max", onUpdate: up, onRefresh: up }); up(); return () => st.kill();
  }, []);
  return (
    <>
      <span ref={top} aria-hidden="true" className="fixed inset-x-0 top-0 z-[71] h-[2px] origin-left bg-gold lg:hidden" style={{ transform: "scaleX(0)" }} />
      <div className={`fixed right-5 top-1/2 z-50 hidden -translate-y-1/2 transition-colors duration-300 lg:block ${tone === "light" ? "text-ink" : "text-white"}`}>
        <div ref={box} className="relative">
          <span className="absolute inset-y-0 right-[5px] w-px bg-current opacity-30" />
          <span ref={car} aria-hidden="true" className="absolute right-[2px] top-2 h-[18px] w-[7px] rounded-full bg-gold" />
          {SECTIONS.map((s) => (
            <button key={s.id} type="button" onClick={() => goTo(s.id)} aria-current={active === s.id} aria-label={t(s.label)} className="group flex h-9 w-8 items-center justify-end">
              <span className="pointer-events-none mr-5 whitespace-nowrap rounded-full bg-ink/85 px-3 py-1 text-sm text-cream opacity-0 transition-opacity duration-150 group-hover:opacity-100 group-focus-visible:opacity-100">{t(s.label)}</span>
              <span className="mr-[3px] h-[5px] w-[5px] shrink-0 rounded-full bg-current opacity-60" />
            </button>
          ))}
        </div>
      </div>
    </>
  );
}

const SK = "centenari:visto";
/** Pantalla de carga: el dibujo sigue los huecos reales de la fachada, medidos sobre la fotografía. */
export function Loader({ ready, onOpen, onDone }: { ready: number; onOpen: () => void; onDone: () => void }) {
  const { t } = useLang(); const root = useRef<HTMLDivElement>(null), bar = useRef<HTMLSpanElement>(null), target = useRef(0), opened = useRef(false), open = useRef(() => {});
  target.current = ready;
  useEffect(() => {
    const un = lockScroll(), el = root.current!, seen = (() => { try { return !!sessionStorage.getItem(SK); } catch { return false; } })();
    const quick = reduced || seen, lines = el.querySelectorAll("[data-l]"), sv = el.querySelector("svg")!, [a, b] = el.querySelectorAll<HTMLElement>("[data-leaf]");
    const draw = gsap.timeline();
    draw.fromTo(lines, { strokeDashoffset: 1 }, { strokeDashoffset: 0, duration: quick ? 0.4 : 0.9, ease: "power2.inOut", stagger: { amount: quick ? 0.1 : 0.9 } })
      .fromTo(el.querySelector("[data-name]"), { opacity: 0, y: 14 }, { opacity: 1, y: 0, duration: quick ? 0.3 : 0.9, ease: "power3.out" }, quick ? 0.1 : 0.7);
    let shown = 0;
    const tick = () => {
      shown += (target.current - shown) * 0.09; const v = Math.min(shown, Math.max(draw.progress(), 0.02)); if (bar.current) bar.current.style.transform = `scaleX(${v})`;
      if (target.current >= 1 && draw.progress() === 1 && v > 0.985) open.current();
    };
    open.current = () => {
      if (opened.current) return; opened.current = true; gsap.ticker.remove(tick); draw.kill(); try { sessionStorage.setItem(SK, "1"); } catch { /* */ }
      onOpen(); un(); el.style.pointerEvents = "none";
      const o = gsap.timeline({ onComplete: onDone });
      if (reduced) { o.to(el, { opacity: 0, duration: 0.3 }); return; }
      o.to([sv, el.querySelector("[data-foot]"), el.querySelector("[data-skip]")], { opacity: 0, duration: 0.35, ease: "power2.out" })
        .to(a, { rotateY: -78, xPercent: -8, duration: 1.35, ease: "power3.inOut" }, 0.12).to(b, { rotateY: 78, xPercent: 8, duration: 1.35, ease: "power3.inOut" }, 0.12).to([a, b], { opacity: 0, duration: 0.35 }, 1.1);
    };
    gsap.ticker.add(tick);
    const key = (e: KeyboardEvent) => { if (e.key === "Escape") open.current(); }; addEventListener("keydown", key);
    return () => { gsap.ticker.remove(tick); removeEventListener("keydown", key); draw.kill(); un(); };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);
  const win = (x: number, y: number, w: number, h: number, c = 4, r = 3) => {
    let d = `M${x} ${y}h${w}v${h}h${-w}z`; for (let i = 1; i < c; i++) d += `M${x + (w * i) / c} ${y}v${h}`; for (let i = 1; i < r; i++) d += `M${x} ${y + (h * i) / r}h${w}`; return d;
  };
  const arch = (x: number) => `M${x} 328v-26a40 40 0 0 1 80 0v26zM${x + 27} 264v64M${x + 53} 264v64M${x} 302h80`;
  const P = ["M120 936H800", "M185 930V45M735 930V45", "M165 14h570v30H165zM177 44h546", "M180 205h205v15H180zM535 205h200v15H535z", "M160 336h575v30H160zM185 366h550", "M180 755h555v18H180z",
    "M200 60v136M228 60v136M345 60v136M378 60v136M535 60v136M575 60v136M690 60v136M722 60v136", win(243, 82, 81, 40, 3, 1), win(420, 85, 77, 38, 4, 1), win(594, 82, 81, 40, 3, 1), win(243, 165, 81, 37, 3, 1), win(420, 166, 77, 40, 4, 1), win(594, 165, 81, 37, 3, 1),
    arch(244), win(420, 263, 80, 66), arch(595), ...[400, 523, 657].flatMap((y) => [win(243, y, 81, y === 400 ? 82 : 92), win(400, y, 121, y === 400 ? 82 : 92, 6), win(597, y, 79, y === 400 ? 82 : 92)]),
    "M205 366v388M345 366v388M378 366v388M540 366v388M575 366v388M715 366v388", "M262 922V808h50v114", win(405, 808, 115, 82, 1, 1), "M607 912V806h60v106M637 826v86M607 826h60"];
  return (
    <div ref={root} role="status" aria-label={t({ es: "Cargando la experiencia", en: "Loading the experience" })} className="fixed inset-0 z-[100]" style={{ perspective: "1600px" }}>
      <div data-leaf className="leaf absolute inset-y-0 left-0 w-1/2 origin-left" /><div data-leaf className="leaf absolute inset-y-0 right-0 w-1/2 origin-right" />
      <div className="absolute inset-0 flex flex-col items-center justify-center gap-[3svh] bg-[radial-gradient(closest-side,#0e0c0a_72%,transparent)]" data-foot>
        <svg viewBox="110 0 700 950" className="h-[52svh]" fill="none" stroke="#c9ad74" strokeWidth="1.7" aria-hidden="true">{P.map((d, i) => <path key={i} data-l d={d} pathLength={1} strokeDasharray="1" strokeDashoffset="1" />)}</svg>
        <p data-name className="display text-center text-[clamp(2rem,5.500vw,3.5rem)] text-cream opacity-0">Grand Hotel Centenari</p>
        <span className="block h-px w-56 bg-cream/20"><span ref={bar} className="block h-px origin-left bg-gold" style={{ transform: "scaleX(0)" }} /></span>
      </div>
      <button data-skip type="button" onClick={() => open.current()} className="link absolute bottom-[max(1.5rem,env(safe-area-inset-bottom))] right-[var(--gut)] z-10 min-h-11 text-cream">{t({ es: "Omitir introducción", en: "Skip intro" })}</button>
    </div>
  );
}
export { scrollToY, Cross };
