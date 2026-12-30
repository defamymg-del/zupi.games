import { AnimatePresence, motion } from "motion/react";
import { useMemo, useState } from "react";
import { ArrowL, ArrowR, LinkBtn, Minus, Out, Plus } from "@/components/ui";
import { addDays, guestsLabel, iso, monthGrid, nights, officialUrl, parse, pick, type Search } from "@/lib/booking";
import { reduced } from "@/lib/env";
import { useLang } from "@/lib/i18n";
import { ROOMS } from "@/lib/data";
import { HOTEL } from "@/lib/content";

export function Booking({ room, setRoom }: { room: string; setRoom: (r: string) => void }) {
  const { t, lang } = useLang(); const today = useMemo(() => iso(new Date()), []), t0 = parse(today); const [[off, dir], setOff] = useState<[number, number]>([0, 0]);
  const [s, setS] = useState<Search>({ from: null, to: null, adults: 2, children: 0, rooms: 1 }), [hover, setHover] = useState<string | null>(null), [cursor, setCursor] = useState(today);
  const loc = lang === "es" ? "es-ES" : "en-GB", fmt = (d: string) => parse(d).toLocaleDateString(loc, { weekday: "short", day: "numeric", month: "long" });
  const endPrev = s.from && !s.to && hover && hover > s.from ? hover : s.to; const max = addDays(today, 350);
  const choose = (d: string) => { setS({ ...s, ...pick(s, d) }); setHover(null); setCursor(d); };
  const mOf = (d: string) => { const p = parse(d); return (p.getFullYear() - t0.getFullYear()) * 12 + p.getMonth() - t0.getMonth(); };
  const key = (e: React.KeyboardEvent, d: string) => {
    const n = { ArrowRight: 1, ArrowLeft: -1, ArrowDown: 7, ArrowUp: -7 }[e.key]; if (!n) return; e.preventDefault(); const x = addDays(d, n); if (x < today || x > max) return; setCursor(x); const m = mOf(x);
    if (m < off || m > off + (innerWidth >= 1024 ? 1 : 0)) setOff([m, Math.sign(n)]); setTimeout(() => document.querySelector<HTMLElement>(`[data-day="${x}"]`)?.focus({ preventScroll: true }), 30);
  };
  const month = (k: number) => {
    const first = new Date(t0.getFullYear(), t0.getMonth() + k, 1), cells = monthGrid(first.getFullYear(), first.getMonth()), wk = Array.from({ length: 7 }, (_, i) => new Date(2024, 0, 1 + i));
    return (
      <div role="grid" aria-label={first.toLocaleDateString(loc, { month: "long", year: "numeric" })}>
        <p className="display mb-4 text-center text-[1.6rem] first-letter:uppercase">{first.toLocaleDateString(loc, { month: "long", year: "numeric" })}</p>
        <div role="row" className="grid grid-cols-7 text-center text-[0.9rem] text-taupe">{wk.map((w) => <span key={+w} role="columnheader" aria-label={w.toLocaleDateString(loc, { weekday: "long" })} className="py-2">{w.toLocaleDateString(loc, { weekday: "narrow" })}</span>)}</div>
        {Array.from({ length: cells.length / 7 }, (_, r) => <div key={r} role="row" className="grid grid-cols-7">{cells.slice(r * 7, r * 7 + 7).map((d, i) => {
          if (!d) return <span key={i} role="gridcell" />; const a = d === s.from, b = d === endPrev, mid = !!(s.from && endPrev && d > s.from && d < endPrev), edge = a || d === s.to;
          return <span key={d} role="gridcell" aria-selected={edge || mid} className={`day-cell ${endPrev && a ? "a" : ""} ${b && s.from ? "b" : ""} ${mid ? "mid" : ""}`}><button type="button" data-day={d} tabIndex={d === cursor ? 0 : -1} disabled={d < today || d > max} aria-label={parse(d).toLocaleDateString(loc, { weekday: "long", day: "numeric", month: "long", year: "numeric" }) + (a ? t({ es: ", entrada", en: ", check-in" }) : d === s.to ? t({ es: ", salida", en: ", check-out" }) : "")} onClick={() => choose(d)} onKeyDown={(e) => key(e, d)} onPointerEnter={(e) => e.pointerType === "mouse" && setHover(d)} className={`day nums ${edge ? "edge" : ""}`}>{parse(d).getDate()}</button></span>;
        })}</div>)}
      </div>
    );
  };
  const stepper = (label: string, k: "adults" | "children" | "rooms", lo: number, hi: number) => (
    <div className="flex items-center justify-between gap-4 border-b border-ink/20 py-3"><span id={`st-${k}`}>{label}</span><div role="group" aria-labelledby={`st-${k}`} className="flex items-center gap-3"><button type="button" className="round !h-11 !w-11" disabled={s[k] <= lo} onClick={() => setS({ ...s, [k]: s[k] - 1 })} aria-label={t({ es: "Restar", en: "Decrease" })}><Minus /></button><output className="nums w-6 text-center text-[1.2rem]">{s[k]}</output><button type="button" className="round !h-11 !w-11" disabled={s[k] >= hi} onClick={() => setS({ ...s, [k]: s[k] + 1 })} aria-label={t({ es: "Sumar", en: "Increase" })}><Plus /></button></div></div>
  );
  const n = s.from && s.to ? nights(s.from, s.to) : 0, rn = ROOMS.find((r) => r.id === room);
  return (
    <section id="reservas" tabIndex={-1} data-tone="light" className="relative bg-white text-ink">
      <div className="grid gap-14 px-[var(--gut)] py-[clamp(5.5rem,15vh,10rem)] lg:grid-cols-[minmax(0,1fr)_minmax(20rem,26rem)] lg:gap-[6vw] lg:pr-[calc(var(--gut)+2.5rem)]">
        <div>
          <h2 className="display d2">{t({ es: "Elija sus noches", en: "Choose your nights" })}</h2>
          <p aria-live="polite" className="mt-4 min-h-[3.2em] max-w-[52ch] text-[1.1rem] text-taupe">{!s.from ? t({ es: "Marque el día de entrada y después el de salida.", en: "Pick your check-in day, then your check-out day." }) : !s.to ? t({ es: `Entrada: ${fmt(s.from)}. Ahora elija la salida.`, en: `Check-in: ${fmt(s.from)}. Now pick your check-out.` }) : t({ es: `Del ${fmt(s.from)} al ${fmt(s.to)}, ${n} ${n === 1 ? "noche" : "noches"}.`, en: `${fmt(s.from)} to ${fmt(s.to)}, ${n} ${n === 1 ? "night" : "nights"}.` })}</p>
          <div className="relative mt-6 lg:mt-8" onPointerLeave={() => setHover(null)}>
            <button type="button" className="round absolute -top-2 left-0 z-10 !h-11 !w-11" disabled={off === 0} onClick={() => setOff([off - 1, -1])} aria-label={t({ es: "Mes anterior", en: "Previous month" })}><ArrowL /></button>
            <button type="button" className="round absolute -top-2 right-0 z-10 !h-11 !w-11" disabled={off >= 10} onClick={() => setOff([off + 1, 1])} aria-label={t({ es: "Mes siguiente", en: "Next month" })}><ArrowR /></button>
            <div className="grid min-h-[25.500rem] overflow-hidden sm:min-h-[29rem]"><AnimatePresence initial={false} custom={dir}>
              <motion.div key={off} custom={dir} className="col-start-1 row-start-1 grid gap-10 lg:grid-cols-2 lg:gap-14" variants={{ in: (d: number) => ({ opacity: 0, x: reduced ? 0 : d * 48 }), on: { opacity: 1, x: 0 }, out: (d: number) => ({ opacity: 0, x: reduced ? 0 : -d * 48 }) }} initial="in" animate="on" exit="out" transition={{ duration: 0.32, ease: [0.23, 1, 0.32, 1] }}>{month(off)}<div className="hidden lg:block">{month(off + 1)}</div></motion.div>
            </AnimatePresence></div>
          </div>
        </div>
        <div className="lg:pt-3">
          {stepper(t({ es: "Adultos", en: "Adults" }), "adults", 1, 8)}{stepper(t({ es: "Niños", en: "Children" }), "children", 0, 6)}{stepper(t({ es: "Habitaciones", en: "Rooms" }), "rooms", 1, 4)}
          <label className="block border-b border-ink/20 py-3"><span className="block text-[0.95rem] text-taupe">{t({ es: "Tipo de habitación", en: "Room type" })}</span>
            <select value={room} onChange={(e) => setRoom(e.target.value)} className="min-h-11 w-full cursor-pointer bg-white text-[1.1rem]"><option value="">{t({ es: "Cualquiera", en: "Any" })}</option>{ROOMS.map((r) => <option key={r.id} value={r.id}>{r.name}</option>)}</select></label>
          <p className="mt-6 leading-snug">{guestsLabel(s, lang)}{rn ? `. ${rn.name}` : ""}</p>
          <div className="mt-6"><LinkBtn wide v="dark" href={officialUrl(s, lang)}>{n ? t({ es: "Ver tarifas en la web oficial", en: "See rates on the official site" }) : t({ es: "Ir a la web oficial del hotel", en: "Go to the official hotel site" })}<Out /></LinkBtn></div>
          <p className="mt-5 text-[0.98rem] leading-snug text-taupe">{t({ es: "Aquí no se reserva ni se cobra nada. Precio y disponibilidad se confirman en Marriott, donde también se elige la habitación.", en: "Nothing is booked or charged here. Price and availability are confirmed on Marriott, where you also pick the room." })}</p>
          <p className="mt-3 text-[0.98rem] leading-snug text-taupe">{t({ es: "Como orientación, Google mostraba 229 € para dos personas la noche del 30 al 31 de enero de 2027. No es una tarifa fija.", en: "For reference, Google showed €229 for two guests on the night of 30 to 31 January 2027. It is not a fixed rate." })}</p>
          <a className="link mt-5 min-h-11" href={`tel:${HOTEL.tel}`}>{HOTEL.phone}</a>
        </div>
      </div>
    </section>
  );
}
