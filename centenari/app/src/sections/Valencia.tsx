import { useEffect, useRef, useState } from "react";
import map from "@/assets/map.json";
import { Img } from "@/components/Img";
import { Minus, Out, Plus } from "@/components/ui";
import { clamp, lerp, reduced } from "@/lib/env";
import { useLang } from "@/lib/i18n";
import { gsap } from "@/lib/motion";
import { HOTEL } from "@/lib/content";
import { PLACES } from "@/lib/data";

type Poi = { p: number[]; route: string; walk: number; air: number; shape: string };
const POI = map.pois as Record<string, Poi>; const H = map.hotel as [number, number];
/** A pie = ruta más corta sobre la red real de calles; nunca menor que la línea recta. */
export const walkOf = (id: string) => Math.max(POI[id].walk, POI[id].air);
const round = (m: number, lang: string) => (m < 1000 ? `${Math.round(m / 10) * 10} m` : `${(Math.round(m / 100) / 10).toLocaleString(lang)} km`);

export function Valencia() {
  const { t, lang } = useLang(); const cv = useRef<HTMLCanvasElement>(null), box = useRef<HTMLDivElement>(null), labels = useRef<(HTMLButtonElement | null)[]>([]), hot = useRef<HTMLDivElement>(null);
  const [sel, setSel] = useState(0); const S = useRef({ x: H[0], y: H[1], z: 1, r: 0, sel: 0, dirty: true, seen: false }); const api = useRef<{ fly: (i: number) => void; zoom: (k: number) => void }>(null!);
  useEffect(() => {
    const s = S.current, c = cv.current!, g = c.getContext("2d")!, P = (d: string) => new Path2D(d); let W = 0, Hh = 0, dpr = 1;
    const L = { a: P(map.roads.a), b: P(map.roads.b), c: P(map.roads.c), green: P(map.green), water: P(map.water), fab: P(map.fabric), hotel: P(map.hotelShape) }, R = PLACES.map((q) => P(POI[q.id].route)), Sh = PLACES.map((q) => P(POI[q.id].shape || "M0 0")), Len = PLACES.map((q) => { const e = document.createElementNS("http://www.w3.org/2000/svg", "path"); e.setAttribute("d", POI[q.id].route); return e.getTotalLength(); });
    const draw = () => {
      if (!s.dirty || !W) return; s.dirty = false; const k = s.z * dpr; g.setTransform(1, 0, 0, 1, 0, 0); g.fillStyle = "#15110e"; g.fillRect(0, 0, c.width, c.height); g.setTransform(k, 0, 0, k, c.width / 2 - s.x * k, c.height / 2 - s.y * k);
      const px = 1 / s.z; g.lineCap = g.lineJoin = "round"; g.fillStyle = "#1c2018"; g.fill(L.green); g.fillStyle = "#20303a"; g.fill(L.water);
      const f = clamp((s.z - 0.7) / 0.8); if (f > 0) { g.globalAlpha = f; g.fillStyle = "#2b231b"; g.fill(L.fab); g.globalAlpha = 1; }
      g.strokeStyle = "#4a3d30"; g.lineWidth = 0.9 * px; g.stroke(L.c); g.strokeStyle = "#6f5a40"; g.lineWidth = 1.3 * px; g.stroke(L.b); g.strokeStyle = "#94784e"; g.lineWidth = 1.8 * px; g.stroke(L.a);
      Sh.forEach((q, i) => { g.fillStyle = i === s.sel ? "#ecd9a8" : "#8d744a"; g.fill(q); });
      g.strokeStyle = "#ecd9a8"; g.lineWidth = 3 * px; g.setLineDash([Len[s.sel] * s.r + 0.01, 1e5]); g.stroke(R[s.sel]); g.setLineDash([]); g.fillStyle = "#faf6ee"; g.fill(L.hotel);
      const put = (el: HTMLElement | null, p: number[]) => { if (!el) return; const x = (p[0] - s.x) * s.z + W / 2, y = (p[1] - s.y) * s.z + Hh / 2; el.style.transform = `translate3d(${x}px,${y}px,0)`; const v = x > 0 && x < W && y > 0 && y < Hh; el.style.visibility = v ? "visible" : "hidden"; };
      put(hot.current, H); labels.current.forEach((el, i) => put(el, POI[PLACES[i].id].p));
    };
    const fit = (i: number) => { const p = POI[PLACES[i].id].p, wide = W > 700, dx = Math.abs(p[0] - H[0]) + 60, dy = Math.abs(p[1] - H[1]) + 60; const z = clamp(Math.min((W * (wide ? 0.62 : 0.66)) / dx, (Hh * 0.6) / dy), 0.25, 3.2); return { x: (p[0] + H[0]) / 2, y: (p[1] + H[1]) / 2, z }; };
    const size = () => { if (!box.current) return; const r = box.current!.getBoundingClientRect(); W = r.width; Hh = r.height; dpr = Math.min(devicePixelRatio, 2); c.width = W * dpr; c.height = Hh * dpr; s.dirty = true; if (!tw?.isActive()) Object.assign(s, fit(s.sel)); };
    let tw: gsap.core.Timeline | null = null;
    api.current = {
      fly: (i) => {
        s.sel = i; tw?.kill(); const to = fit(i); if (reduced) { Object.assign(s, to, { r: 1, dirty: true }); return; }
        s.r = 0; const from = { x: s.x, y: s.y, z: s.z }, o = { k: 0 }, dist = Math.hypot(to.x - from.x, to.y - from.y) * Math.min(from.z, to.z), dip = clamp(dist / 900, 0, 0.4), up = () => { s.dirty = true; };
        tw = gsap.timeline().to(o, { k: 1, duration: 0.7 + dip * 1.4, ease: "power3.inOut", onUpdate: () => { const k = o.k; s.x = lerp(from.x, to.x, k); s.y = lerp(from.y, to.y, k); s.z = Math.exp(lerp(Math.log(from.z), Math.log(to.z), k)) * (1 - dip * Math.sin(Math.PI * k)); up(); } }).to(s, { r: 1, duration: 0.9, ease: "power2.inOut", onUpdate: up }, 0.35);
      },
      zoom: (k) => { tw?.kill(); s.r = 1; gsap.to(s, { z: clamp(s.z * k, 0.25, 4), duration: reduced ? 0 : 0.35, ease: "power3.out", onUpdate: () => { s.dirty = true; } }); },
    };
    const ro = new ResizeObserver(size); ro.observe(box.current!); size(); gsap.ticker.add(draw);
    const io = new IntersectionObserver(([e]) => { if (e.isIntersecting && !s.seen) { s.seen = true; api.current.fly(0); } }, { threshold: 0.35 }); io.observe(box.current!);
    let d: { x: number; y: number; id: number; on: boolean } | null = null;
    const dn = (e: PointerEvent) => { if ((e.target as Element).closest("button")) return; d = { x: e.clientX, y: e.clientY, id: e.pointerId, on: false }; };
    const mv = (e: PointerEvent) => { if (!d || d.id !== e.pointerId) return; const dx = e.clientX - d.x, dy = e.clientY - d.y; if (!d.on) { if (Math.hypot(dx, dy) < 5) return; d.on = true; tw?.kill(); s.r = 1; box.current!.setPointerCapture(e.pointerId); } s.x = clamp(s.x - dx / s.z, 0, map.w); s.y = clamp(s.y - dy / s.z, 0, map.h); d.x = e.clientX; d.y = e.clientY; s.dirty = true; };
    const upp = () => { d = null; }; const b = box.current!; b.addEventListener("pointerdown", dn); b.addEventListener("pointermove", mv); b.addEventListener("pointerup", upp); b.addEventListener("pointercancel", upp);
    return () => { ro.disconnect(); io.disconnect(); gsap.ticker.remove(draw); tw?.kill(); b.removeEventListener("pointerdown", dn); b.removeEventListener("pointermove", mv); b.removeEventListener("pointerup", upp); b.removeEventListener("pointercancel", upp); };
  }, []);
  const choose = (i: number) => { setSel(i); api.current.fly(i); }; const q = PLACES[sel], m = walkOf(q.id);
  return (
    <section id="valencia" tabIndex={-1} data-tone="dark" className="relative bg-[#15110e]">
      <div className="px-[var(--gut)] pt-[clamp(5rem,14vh,9rem)]"><h2 className="display d2 max-w-[16ch] text-white">{t({ es: "La ciudad empieza en el portal", en: "The city starts at the front door" })}</h2></div>
      <div className="mt-10 grid lg:h-[min(86vh,54rem)] lg:grid-cols-[minmax(0,1fr)_minmax(22rem,30rem)]">
        <div ref={box} data-drag className="relative h-[56svh] cursor-grab overflow-hidden lg:h-auto" style={{ touchAction: "pan-y pinch-zoom" }}>
          <canvas ref={cv} aria-hidden="true" className="absolute inset-0 h-full w-full" />
          <div ref={hot} className="pointer-events-none absolute left-0 top-0"><span className="absolute -translate-x-1/2 translate-y-3 whitespace-nowrap rounded-full bg-white px-3 py-1 text-[0.9rem] font-medium leading-tight text-ink">Grand Hotel Centenari</span></div>
          {PLACES.map((x, i) => <button key={x.id} ref={(el) => { labels.current[i] = el; }} type="button" onClick={() => choose(i)} aria-label={t(x.name)} className="absolute left-0 top-0 h-0 w-0"><span className="absolute -left-[22px] -top-[22px] grid h-11 w-11 place-items-center"><span className={`rounded-full border-2 border-[#15110e] transition-[width,height,background-color] duration-200 ${i === sel ? "h-5 w-5 bg-gold-hi" : "h-3.5 w-3.5 bg-gold"}`} /></span>{i === sel && <span className="absolute -translate-x-1/2 -translate-y-[2.7rem] whitespace-nowrap rounded-full bg-gold-hi px-3 py-1 text-[0.9rem] font-medium leading-tight text-ink">{t(x.name)}</span>}</button>)}
          <div className="absolute bottom-4 left-4 flex gap-2 lg:bottom-8 lg:left-[var(--gut)]"><button type="button" className="round bg-ink/80" onClick={() => api.current.zoom(1.5)} aria-label={t({ es: "Acercar mapa", en: "Zoom in" })}><Plus /></button><button type="button" className="round bg-ink/80" onClick={() => api.current.zoom(1 / 1.5)} aria-label={t({ es: "Alejar mapa", en: "Zoom out" })}><Minus /></button></div>
          <a href="https://www.openstreetmap.org/copyright" target="_blank" rel="noreferrer" className="absolute bottom-2 right-3 bg-ink/70 px-2 text-[0.8rem] text-mist">© OpenStreetMap, Overture Maps</a>
        </div>
        <div className="flex min-h-0 flex-col bg-walnut lg:pr-14">
          <div className="relative aspect-[16/10] shrink-0 overflow-hidden lg:aspect-auto lg:h-[36%]">{PLACES.map((x, i) => <div key={x.id} aria-hidden={i !== sel} className="absolute inset-0" style={{ clipPath: i === sel ? "inset(0 0 0 0)" : "inset(0 0 0 100%)", zIndex: i === sel ? 2 : 1, transition: reduced ? "none" : `clip-path ${i === sel ? 600 : 0}ms var(--ease-in-out) ${i === sel ? 0 : 600}ms` }}>{x.img ? <Img name={x.img} alt={i === sel ? t(x.alt) : ""} sizes="(min-width:1024px) 30rem, 100vw" className="fill" pos={x.pos} /> : <div className="grid h-full place-items-center bg-ink px-8"><p className="display d2 text-center text-gold">{t(x.name)}</p></div>}</div>)}</div>
          <div aria-live="polite" className="px-[var(--gut)] pt-6 lg:px-8"><h3 className="display d3 text-white">{t(q.name)}</h3><p className="mt-2 min-h-[4.8em] leading-snug text-cream">{t(q.text)}</p>
            <p className="nums mt-3 text-gold-hi">{t({ es: `${round(m, lang)} a pie, unos ${Math.max(1, Math.round(m / 78))} min`, en: `${round(m, lang)} on foot, about ${Math.max(1, Math.round(m / 78))} min` })}<span className="text-mist">{t({ es: ` (${round(POI[q.id].air, lang)} en línea recta)`, en: ` (${round(POI[q.id].air, lang)} as the crow flies)` })}</span></p></div>
          <ul className="no-bar mt-4 grid min-h-0 flex-1 grid-cols-1 overflow-y-auto border-t border-gold/25 px-[var(--gut)] pb-6 sm:grid-cols-2 lg:grid-cols-1 lg:px-8" data-lenis-prevent>
            {PLACES.map((x, i) => <li key={x.id}><button type="button" aria-pressed={i === sel} onClick={() => choose(i)} className={`flex min-h-11 w-full items-center justify-between gap-4 text-left transition-colors duration-150 ${i === sel ? "text-gold-hi" : "text-cream hover:text-white"}`}><span>{t(x.name)}</span><span className="nums text-[0.95rem] text-mist">{round(walkOf(x.id), lang)}</span></button></li>)}
          </ul>
        </div>
      </div>
      <p className="flex flex-wrap items-center gap-x-6 gap-y-1 px-[var(--gut)] py-7 text-mist"><span>{HOTEL.address}</span><a className="link inline-flex min-h-11 items-center gap-2 text-cream" href={HOTEL.maps} target="_blank" rel="noreferrer">{t({ es: "Abrir en Google Maps", en: "Open in Google Maps" })}<Out /></a></p>
    </section>
  );
}
