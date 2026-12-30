import { useRef, useState } from "react";
import { Img } from "@/components/Img";
import { Lightbox } from "@/components/Lightbox";
import { Btn, LinkBtn, Out } from "@/components/ui";
import { reduced, span } from "@/lib/env";
import { useLang } from "@/lib/i18n";
import { goTo, scrollToY, useProgress } from "@/lib/motion";
import { RESERVE_URL, ROOF } from "@/lib/data";

export function Rooftop() {
  const { t, lang } = useLang(); const wrap = useRef<HTMLDivElement>(null), day = useRef<HTMLDivElement>(null), night = useRef<HTMLDivElement>(null), nightIn = useRef<HTMLDivElement>(null), warm = useRef<HTMLDivElement>(null), blue = useRef<HTMLDivElement>(null), sun = useRef<HTMLDivElement>(null), veil = useRef<HTMLDivElement>(null), shot = useRef<HTMLDivElement>(null), lamps = useRef<HTMLDivElement>(null), range = useRef<HTMLInputElement>(null), out = useRef<HTMLOutputElement>(null), head = useRef<HTMLDivElement>(null);
  const [lb, setLb] = useState<number | null>(null), [rect, setRect] = useState<DOMRect | null>(null), [man, setMan] = useState(0);
  /* Una sola tarde: la plaza de día, la terraza con el sol cayendo y la noche. Todo sale del mismo progreso, así que el deslizador y el scroll coinciden. */
  const apply = (p: number) => {
    const w = span(p, 0.06, 0.36), wipe = span(p, 0.32, 0.56), b = span(p, 0.6, 0.94);
    day.current!.style.transform = `translate3d(${(0.5 - p / 0.56) * 4}%,${wipe * -9}%,0) scale(${1.09 + p * 0.12})`; warm.current!.style.opacity = String(w); sun.current!.style.opacity = String(w); veil.current!.style.opacity = String(w);
    night.current!.style.clipPath = `inset(${(1 - wipe) * 100}% 0 0 0)`; night.current!.style.visibility = wipe > 0.001 ? "visible" : "hidden"; nightIn.current!.style.transform = `translate3d(0,${(1 - wipe) * -20}%,0) scale(${1.2 - span(p, 0.32, 1) * 0.17})`;
    shot.current!.style.filter = b > 0.001 ? `brightness(${1 - b * 0.22}) saturate(${1 - b * 0.3})` : ""; blue.current!.style.opacity = String(b); lamps.current!.style.opacity = String(span(p, 0.72, 0.96));
    head.current!.querySelector<HTMLElement>("[data-hint]")!.style.opacity = String(1 - span(p, 0.2, 0.34));
    const lab = p < 0.24 ? ROOF.times[0] : p < 0.78 ? ROOF.times[1] : ROOF.times[2]; if (out.current) out.current.textContent = t(lab);
    range.current?.setAttribute("aria-valuetext", t(lab));
  };
  useProgress(wrap, (p) => { if (!reduced) { apply(p); if (range.current) range.current.value = String(Math.round(p * 100)); } }, [lang]);
  return (
    <section id="azotea" tabIndex={-1} data-tone="dark" className="relative bg-ink">
      <div ref={wrap} className={reduced ? "relative h-[100svh]" : "relative h-[420vh]"}>
        <div className={reduced ? "relative h-full overflow-hidden" : "stage"}>
          <div ref={day} className="absolute inset-0 will-change-transform"><Img name="square" alt={t(ROOF.squareAlt)} className="fill" pos="30% 50%" />
            <div ref={warm} className="absolute inset-0 opacity-0 mix-blend-color" style={{ background: "linear-gradient(to bottom,#8c6a8e 0%,#d98a72 22%,#f3a868 40%,#e0a06c 60%,#a87a5c 100%)" }} />
            <div ref={veil} className="absolute inset-0 opacity-0 mix-blend-multiply" style={{ background: "linear-gradient(to bottom,#7f6f96 0%,#e8b3a0 26%,#ffe0b8 42%,#d9a98c 62%,#8a6a62 100%)" }} />
            <div ref={sun} className="absolute inset-0 opacity-0 mix-blend-soft-light" style={{ background: "radial-gradient(58% 40% at 62% 42%,#fff0c4,#ffb45a88 45%,transparent 75%)" }} /></div>
          <div ref={night} className="absolute inset-0 overflow-hidden" style={{ visibility: "hidden" }}><div ref={nightIn} className="absolute inset-0 will-change-transform">
            <div className="absolute left-1/2 top-1/2 aspect-[3/2] h-[max(100%,66.7vw)] -translate-x-1/2 -translate-y-1/2 max-lg:-translate-x-[62%]">
              <div ref={shot} className="absolute inset-0"><Img name="rooftop" alt={t(ROOF.gallery[1].alt)} sizes="(max-width:1023px) 160vh, 100vw" className="fill" /></div>
              <div ref={blue} className="absolute inset-0 opacity-0 mix-blend-multiply" style={{ background: "linear-gradient(to bottom,#34487f 0%,#6f6c9c 42%,#8a6c74 100%)" }} />
              <div ref={lamps} className="absolute inset-0 opacity-0 mix-blend-screen" style={{ background: "radial-gradient(3% 5% at 27.2% 58%,#ffe6b8,transparent),radial-gradient(12% 20% at 27.2% 58%,#ff9f4a8c,transparent),radial-gradient(18% 9% at 93% 87%,#ff9a4890,transparent),radial-gradient(34% 22% at 57% 72%,#e08a3c66,transparent),radial-gradient(26% 14% at 76% 47%,#c9763a55,transparent),radial-gradient(24% 14% at 24% 46%,#c9763a55,transparent)" }} />
            </div></div></div>
          <div className="absolute inset-0 bg-[linear-gradient(to_top,#0e0c0ae0_0,#0e0c0a66_34%,#0e0c0a00_62%,#0e0c0a00_82%,#0e0c0a80_100%)]" />
          <div className="safe flex flex-col justify-end px-[var(--gut)] pb-[max(1.5rem,5svh)] lg:pr-[calc(var(--gut)+2.5rem)]">
            <div ref={head} className="grid gap-8 lg:grid-cols-[1fr_minmax(20rem,30rem)] lg:items-end">
              <div><h2 className="display d1 text-white">{t(ROOF.title)}</h2><p data-hint className="mt-4 max-w-[44ch] text-[1.1rem] text-cream">{t(ROOF.text)}</p></div>
              <div>
                <div className="flex items-baseline justify-between"><label htmlFor="hora">{t({ es: "Mueva el sol", en: "Move the sun" })}</label><output ref={out} htmlFor="hora" className="text-gold-hi">{t(ROOF.times[0])}</output></div>
                <input id="hora" ref={range} type="range" min={0} max={100} defaultValue={0} className="range" onChange={(e) => {
                  const p = +e.target.value / 100; if (reduced) { setMan(p); apply(p); return; }
                  const el = wrap.current!, top = el.getBoundingClientRect().top + scrollY; apply(p); scrollToY(top + p * (el.offsetHeight - innerHeight), true);
                }} data-v={man} />
                <p className="text-[0.9rem] text-cream/80">{t(ROOF.recreated)}</p>
              </div>
            </div>
          </div>
        </div>
      </div>
      <div className="grid gap-14 px-[var(--gut)] py-[clamp(5rem,13vh,9rem)] lg:grid-cols-[minmax(0,4fr)_minmax(0,7fr)] lg:items-center lg:gap-[6vw] lg:pr-[calc(var(--gut)+2.5rem)]">
        <div><h3 className="display d2 text-white">{t(ROOF.infoTitle)}</h3><p className="mt-6 max-w-[48ch] text-cream">{t(ROOF.info)}</p>
          <dl className="mt-7 border-t border-gold/30">{ROOF.facts.map((f) => <div key={f.k.es} className="flex justify-between gap-6 border-b border-gold/30 py-3"><dt className="text-mist">{t(f.k)}</dt><dd className="nums text-right text-white">{t(f.v)}</dd></div>)}</dl>
          <ul className="mt-8 grid gap-3">{ROOF.menu.map((m) => <li key={m.n.es}><p className="display flex items-baseline gap-3 text-[1.45rem] leading-tight text-white"><span>{t(m.n)}</span><span aria-hidden="true" className="flex-1 -translate-y-1 border-b border-dotted border-gold/60" /><span className="nums">{m.p}</span></p>{m.d && <p className="text-[0.98rem] text-mist">{t(m.d)}</p>}</li>)}</ul>
          <p className="mt-7 max-w-[52ch] text-[0.95rem] text-mist">{t(ROOF.note)}</p>
          <div className="mt-8 flex flex-wrap gap-3"><LinkBtn href={RESERVE_URL}>{t({ es: "Consultar mesa", en: "Check a table" })}<Out /></LinkBtn><Btn v="line" onClick={() => goTo("reservas")}>{t({ es: "Dormir aquí", en: "Stay the night" })}</Btn></div></div>
        <div className="grid grid-cols-6 gap-[clamp(6px,0.8vw,12px)]">
          {ROOF.gallery.map((g, i) => <button key={g.img} type="button" onClick={(e) => { setRect(e.currentTarget.getBoundingClientRect()); setLb(i); }} aria-label={t({ es: "Ampliar: ", en: "Enlarge: " }) + t(g.alt)} className={`group relative overflow-hidden ${["col-span-6 aspect-[16/8]", "col-span-3 aspect-[4/5]", "col-span-3 aspect-[4/5]", "col-span-3 aspect-[4/3]", "col-span-3 aspect-[4/3]"][i] ?? "col-span-3 aspect-square"}`}><Img name={g.img} alt="" sizes="(min-width:1024px) 55vw, 100vw" className="fill transition-transform duration-700 ease-out group-hover:scale-[1.04]" /></button>)}
        </div>
      </div>
      <Lightbox shots={ROOF.gallery} at={lb} from={rect} onClose={() => setLb(null)} />
    </section>
  );
}
