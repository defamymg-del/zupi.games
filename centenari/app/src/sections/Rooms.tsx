import { useEffect, useRef, useState } from "react";
import { Img } from "@/components/Img";
import { Lightbox } from "@/components/Lightbox";
import { ArrowL, ArrowR, Btn } from "@/components/ui";
import { clamp, reduced, span } from "@/lib/env";
import { useLang } from "@/lib/i18n";
import { goTo, gsap, useProgress } from "@/lib/motion";
import { ROOMS, ROOMS_NOTE } from "@/lib/data";

export function Rooms({ onBook }: { onBook: (id: string) => void }) {
  const { t } = useLang(); const wrap = useRef<HTMLElement>(null), view = useRef<HTMLDivElement>(null), ca = useRef<HTMLDivElement>(null), cb = useRef<HTMLDivElement>(null), info = useRef<HTMLDivElement>(null);
  const slides = useRef<(HTMLDivElement | null)[]>([]), pics = useRef<(HTMLDivElement | null)[]>([]);
  const [idx, setIdx] = useState(0), [lb, setLb] = useState<number | null>(null), [rect, setRect] = useState<DOMRect | null>(null);
  const M = useRef({ x: 0, v: 0, to: 0, down: false, idx: 0, awake: true }); const N = ROOMS.length;

  useProgress(wrap, (p) => {
    if (reduced) return; const k = span(p, 0.06, 0.82);
    ca.current!.style.transform = `translate3d(${-k * 101}%,0,0) scaleX(${1 - k * 0.45})`; cb.current!.style.transform = `translate3d(${k * 101}%,0,0) scaleX(${1 - k * 0.45})`;
    view.current!.style.filter = k < 0.99 ? `brightness(${0.45 + 0.55 * k})` : "";
  });
  const paint = () => {
    const m = M.current;
    for (let i = 0; i < N; i++) {
      const o = i - m.x, el = slides.current[i], pic = pics.current[i]; if (!el || !pic) continue;
      const vis = Math.abs(o) < 0.999; el.style.visibility = vis ? "visible" : "hidden"; if (!vis) continue;
      // La que entra tapa a la que sale: la anterior se queda atrás, más lenta y más lejos.
      el.style.zIndex = String(i + 1); el.style.transform = `translate3d(${(o > 0 ? o : o * 0.32) * 100}%,0,0)`;
      pic.style.transform = `translate3d(${o > 0 ? -o * 46 : 0}%,0,0) scale(${o < 0 ? 1.02 : 1.02 + o * 0.12})`; pic.style.filter = o < 0 ? `brightness(${1 + o * 0.6})` : "";
    }
  };
  useEffect(() => {
    paint(); let last = performance.now();
    const tick = () => {
      const now = performance.now(), dt = Math.min(0.032, (now - last) / 1000); last = now; const m = M.current; if (m.down || !m.awake) return;
      // Muelle críticamente amortiguado que hereda la velocidad del dedo.
      const w = 11; for (let k = 0; k < 2; k++) { const a = -w * w * (m.x - m.to) - 2 * w * m.v; m.v += a * dt / 2; m.x += m.v * dt / 2; }
      if (reduced || (Math.abs(m.x - m.to) < 0.0004 && Math.abs(m.v) < 0.002)) { m.x = m.to; m.v = 0; m.awake = false; }
      paint();
    };
    gsap.ticker.add(tick); return () => gsap.ticker.remove(tick);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);
  const go = (n: number) => { const m = M.current; m.to = clamp(n, 0, N - 1); m.awake = true; if (m.to !== m.idx) { m.idx = m.to; setIdx(m.to); } };
  useEffect(() => {
    if (reduced || !info.current) return; const a = info.current.animate([{ opacity: 0, transform: "translate3d(18px,0,0)" }, { opacity: 1, transform: "none" }], { duration: 420, easing: "cubic-bezier(0.23,1,0.32,1)" }); return () => a.cancel();
  }, [idx]);

  const drag = useRef<{ id: number; x: number; y: number; x0: number; lx: number; lt: number; v: number; on: boolean } | null>(null);
  const width = () => view.current!.clientWidth;
  const end = (cancel: boolean) => {
    const d = drag.current, m = M.current; drag.current = null; if (!d?.on) return; m.down = false;
    const v = cancel || performance.now() - d.lt > 60 ? 0 : -d.v / width(); m.v = v; const base = Math.round(d.x0), moved = m.x - d.x0;
    go(cancel ? base : Math.abs(v) > 0.45 && Math.sign(v) === Math.sign(moved) ? base + Math.sign(v) : Math.abs(moved) > 0.33 && !(Math.abs(v) > 0.2 && Math.sign(v) !== Math.sign(moved)) ? base + Math.sign(moved) : base);
  };
  const r = ROOMS[idx];
  return (
    <section id="habitaciones" ref={wrap} data-enter={reduced ? 0 : 0.75} tabIndex={-1} data-tone="dark" className={`relative bg-ink ${reduced ? "" : "h-[200vh]"}`}>
      <div className={reduced ? "relative h-[max(100svh,46rem)] overflow-hidden" : "stage"}>
        <div ref={view} className="absolute inset-0">
          <div data-drag className="absolute inset-x-0 top-0 h-[52svh] cursor-grab md:h-[66svh] overflow-hidden lg:h-full" style={{ touchAction: "pan-y pinch-zoom" }} role="group" aria-roledescription={t({ es: "carrusel", en: "carousel" })} aria-label={t({ es: "Habitaciones", en: "Rooms" })} tabIndex={0}
            onKeyDown={(e) => { if (e.key === "ArrowRight") go(M.current.to + 1); if (e.key === "ArrowLeft") go(M.current.to - 1); }}
            onPointerDown={(e) => { if (e.button) return; drag.current = { id: e.pointerId, x: e.clientX, y: e.clientY, x0: M.current.x, lx: e.clientX, lt: performance.now(), v: 0, on: false }; }}
            onPointerMove={(e) => {
              const d = drag.current; if (!d || d.id !== e.pointerId) return; const dx = e.clientX - d.x;
              if (!d.on) { if (Math.abs(dx) < 6 || Math.abs(dx) < Math.abs(e.clientY - d.y)) return; d.on = true; M.current.down = true; e.currentTarget.setPointerCapture(e.pointerId); }
              const now = performance.now(), dt = Math.max(8, now - d.lt); if (e.clientX !== d.lx) { d.v = ((e.clientX - d.lx) / dt) * 1000; d.lx = e.clientX; d.lt = now; }
              let x = d.x0 - dx / width(); if (x < 0) x *= 0.22; if (x > N - 1) x = N - 1 + (x - N + 1) * 0.22; M.current.x = x; paint();
            }}
            onPointerUp={() => end(false)} onPointerCancel={() => end(true)}>
            {ROOMS.map((q, i) => <div key={q.id} ref={(el) => { slides.current[i] = el; }} aria-hidden={i !== idx} className="absolute inset-0 overflow-hidden bg-walnut" style={{ visibility: i ? "hidden" : "visible" }}><div ref={(el) => { pics.current[i] = el; }} className="absolute inset-0 will-change-transform"><Img name={q.hero} alt={t(q.gallery[0].alt)} className="fill" pos={q.pos} /></div></div>)}
            <div className="pointer-events-none absolute inset-0 z-20 bg-[linear-gradient(to_top,#0e0c0a_0,#0e0c0a00_30%,#0e0c0a00_78%,#0e0c0a99_100%)] lg:bg-[radial-gradient(90%_95%_at_0%_100%,#0e0c0ae6_0,#0e0c0ab8_38%,#0e0c0a00_78%),linear-gradient(to_top,#0e0c0ab3_0,#0e0c0a00_38%,#0e0c0a00_84%,#0e0c0a99_100%)]" />
          </div>
          <div className="safe pointer-events-none z-30 flex flex-col justify-end px-[var(--gut)] pb-[max(1.25rem,4svh)] lg:pr-[calc(var(--gut)+2.500rem)]">
            <div className="flex items-end justify-between gap-6 lg:items-end">
              <div ref={info} className="pointer-events-auto min-w-0 flex-1" aria-live="polite">
                <h2 className="display d2 !text-[clamp(1.9rem,4.6vw,4.25rem)] text-white">{r.name}</h2>
                <p className="mt-2 max-w-[56ch] text-[1rem] leading-snug text-cream lg:mt-4 lg:text-[1.1rem] lg:leading-normal">{t(r.text)}</p>
                <dl className="nums mt-3 flex flex-wrap gap-x-8 gap-y-2 lg:mt-6 lg:gap-x-12">{r.facts.map((f) => <div key={f.k.es}><dt className="text-[0.9rem] text-mist">{t(f.k)}</dt><dd className="text-[1.05rem] leading-tight text-white lg:text-[1.2rem]">{t(f.v)}</dd></div>)}</dl>
                <p className="mt-3 max-w-[80ch] text-[0.95rem] leading-snug text-mist lg:mt-5">{r.services.map(t).join(", ")}.</p>
              </div>
              <div className="pointer-events-auto hidden shrink-0 gap-3 lg:flex">{nav()}</div>
            </div>
            <div className="pointer-events-auto mt-4 flex flex-wrap items-center gap-3 lg:mt-7">
              <Btn onClick={() => { onBook(r.id); goTo("reservas"); }}>{t({ es: "Consultar disponibilidad", en: "Check availability" })}</Btn>
              <Btn v="line" onClick={(e) => { setRect(e.currentTarget.getBoundingClientRect()); setLb(0); }}>{t({ es: `Ver ${r.gallery.length} fotos`, en: `View ${r.gallery.length} photos` })}</Btn>
              <div className="flex gap-2 lg:hidden">{nav()}</div>
              <p className="hidden max-w-[44ch] text-[0.95rem] leading-snug text-mist xl:block">{t(ROOMS_NOTE)}</p>
            </div>
          </div>
        </div>
        {!reduced && <div className="pointer-events-none absolute inset-0 z-40 overflow-hidden" aria-hidden="true"><div ref={ca} className="curtain left-0 origin-left" /><div ref={cb} className="curtain right-0 origin-right" /></div>}
      </div>
      <Lightbox shots={r.gallery} at={lb} from={rect} onClose={() => setLb(null)} />
    </section>
  );
  function nav() {
    return <><button type="button" className="round" disabled={idx === 0} onClick={() => go(idx - 1)} aria-label={t({ es: "Habitación anterior", en: "Previous room" })}><ArrowL /></button><button type="button" className="round" disabled={idx === N - 1} onClick={() => go(idx + 1)} aria-label={t({ es: "Habitación siguiente", en: "Next room" })}><ArrowR /></button></>;
  }
}
