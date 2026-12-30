import { useEffect, useRef, useState } from "react";
import { Img, type ImgName } from "@/components/Img";
import { ArrowR, Btn } from "@/components/ui";
import { reduced } from "@/lib/env";
import { useLang, type L10n } from "@/lib/i18n";
import { goTo, gsap, ScrollTrigger } from "@/lib/motion";
import { chime } from "@/lib/sound";
import { STOPS } from "@/lib/data";

type Stop = { id: string; label: L10n; short: L10n; title: L10n; text: L10n; img: ImgName; pos?: string; to: string; cta: L10n };
const HALF = 0.72;

export function Elevator() {
  const { t } = useLang(); const [cur, setCur] = useState(0), [want, setWant] = useState(0), [moving, setMoving] = useState(false);
  const a = useRef<HTMLDivElement>(null), b = useRef<HTMLDivElement>(null), cab = useRef<HTMLDivElement>(null), box = useRef<HTMLDivElement>(null), sec = useRef<HTMLElement>(null);
  const st = useRef({ want: 0, cur: 0, busy: false });
  const doors = (open: boolean, d: number) => gsap.timeline().to(a.current, { xPercent: open ? -100 : 0, duration: d, ease: "power3.inOut", overwrite: true }, 0).to(b.current, { xPercent: open ? 100 : 0, duration: d, ease: "power3.inOut", overwrite: true }, 0);
  useEffect(() => {
    if (reduced) { gsap.set(a.current, { xPercent: -100 }); gsap.set(b.current, { xPercent: 100 }); return; }
    const s = ScrollTrigger.create({ trigger: box.current, start: "top 62%", end: "bottom 15%", onToggle: (e) => { if (!st.current.busy) doors(e.isActive, e.isActive ? 1.2 : 0.7); } }); return () => s.kill();
  }, []);
  const call = async (i: number) => {
    const s = st.current; s.want = i; setWant(i); if (s.busy || i === s.cur) return;
    if (reduced) { s.cur = i; setCur(i); return; }
    s.busy = true; setMoving(true);
    // Si se pulsa otro botón durante el viaje, la cabina atiende el último destino antes de abrir.
    await doors(false, HALF);
    do {
      const from = s.cur; s.cur = s.want; setCur(s.cur); const dir = s.cur > from ? -1 : 1;
      await gsap.timeline().to(cab.current, { y: dir * 7, duration: 0.16, ease: "power2.out" }).to(cab.current, { y: 0, duration: 0.3 + Math.abs(s.cur - from) * 0.1, ease: "power2.inOut" });
    } while (s.cur !== s.want);
    chime(); s.busy = false; setMoving(false); await doors(true, HALF * 1.25);
  };
  const S = STOPS as Stop[], now = S[cur];
  // Función, no componente: si fuera componente React remontaría las hojas y perderían su posición.
  const door = (r: React.RefObject<HTMLDivElement | null>, side: "left" | "right") => (
    <div ref={r} aria-hidden="true" className={`leaf absolute inset-y-0 w-[50.1%] ${side === "left" ? "left-0" : "right-0"}`}><span className={`absolute inset-y-0 ${side === "left" ? "right-0" : "left-0"} w-px bg-gold/70`} /></div>
  );
  return (
    <section id="ascensor" ref={sec} tabIndex={-1} data-tone="dark" className="relative overflow-clip bg-ink py-[clamp(5rem,12vh,9rem)]">
      <div className="mx-auto grid max-w-[1500px] gap-8 px-[var(--gut)] lg:min-h-[78vh] lg:grid-cols-[minmax(0,1fr)_minmax(18rem,23rem)] lg:items-center lg:gap-[5vw] lg:pr-[calc(var(--gut)+2.5rem)]">
        <div ref={box} className="relative">
          <div className="rounded-t-[clamp(5rem,16vw,15rem)] border border-gold/70 p-[clamp(8px,1.1vw,16px)]">
            <div ref={cab} className="relative h-[min(56svh,30rem)] overflow-hidden rounded-t-[clamp(4.6rem,15vw,14.200rem)] bg-walnut lg:h-[min(74vh,46rem)]">
              {S.map((s, i) => <div key={s.id} aria-hidden={i !== cur} className="absolute inset-0" style={{ visibility: i === cur ? "visible" : "hidden" }}><Img name={s.img} alt={t(s.title)} sizes="(min-width:1024px) 65vw, 100vw" className="fill" pos={s.pos} /></div>)}
              <div className="absolute inset-0 bg-gradient-to-t from-ink/90 via-ink/20 to-transparent" />
              <div aria-live="polite" className="absolute inset-x-0 bottom-0 grid gap-4 p-[clamp(1.25rem,3vw,2.75rem)] md:grid-cols-[1fr_auto] md:items-end"><div><h3 className="display d3 text-white">{t(now.title)}</h3><p className="mt-2 max-w-[48ch] text-cream">{t(now.text)}</p></div>
                <Btn v="line" onClick={() => goTo(now.to)} disabled={moving}>{t(now.cta)}<ArrowR /></Btn></div>
              {door(a, "left")}{door(b, "right")}
            </div>
          </div>
        </div>
        <div className="contents lg:block">
          <h2 className="display d2 order-first text-white">{t({ es: "¿Adónde le llevamos?", en: "Where to, please?" })}</h2>
          <div role="group" aria-label={t({ es: "Panel del ascensor", en: "Lift panel" })} className="grid grid-cols-5 lg:mt-10 lg:grid-cols-1 lg:gap-2">
            {S.map((s, i) => {
              const lit = want === i;
              return <button key={s.id} type="button" aria-pressed={lit} onClick={() => void call(i)} className="group flex flex-col items-center gap-2 text-center lg:min-h-[4rem] lg:flex-row lg:gap-5 lg:text-left">
                <span className="relative grid h-11 w-11 shrink-0 place-items-center rounded-full bg-[radial-gradient(circle_at_35%_28%,#f3e3b8,#c9ad74_45%,#8d6f38)] shadow-[0_3px_8px_#0009,inset_0_1px_1px_#fff8] transition-transform duration-150 ease-out group-active:scale-[0.93]">
                  <span className="grid h-8 w-8 place-items-center rounded-full border border-[#5e471c] transition-[background-color] duration-200" style={{ backgroundColor: lit ? "#fff6dc" : "#c9ad7400" }}><StopIcon id={s.id} /></span></span>
                <span className={`text-[0.82rem] leading-tight transition-colors duration-200 lg:text-[1.15rem] ${lit ? "text-gold-hi" : "text-cream group-hover:text-white"}`}><span className="lg:hidden">{t(s.short)}</span><span className="hidden lg:inline">{t(s.label)}</span></span></button>;
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
function StopIcon({ id }: { id: string }) {
  const d: Record<string, string> = { recepcion: "M6 20V11a6 6 0 0 1 12 0v9M12 5v15", habitaciones: "M4 19v-5a2 2 0 0 1 2-2h12a2 2 0 0 1 2 2v5M4 17h16M7 12V9a5 5 0 0 1 10 0v3", gastronomia: "M5 10a7 7 0 0 0 14 0zM12 17v4m-4 0h8", azotea: "M4 12a8 8 0 0 1 16 0zM12 4v16m-3 0h6", valencia: "M12 21c4-4.500 6-7.700 6-11a6 6 0 0 0-12 0c0 3.300 2 6.500 6 11zM12 8v4" };
  return <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="#3b2c10" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d={d[id]} /></svg>;
}
