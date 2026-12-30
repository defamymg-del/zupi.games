import { useEffect, useRef, useState } from "react";
import { Img, type ImgName } from "@/components/Img";
import { LinkBtn, Out } from "@/components/ui";
import { reduced } from "@/lib/env";
import { useLang, type L10n } from "@/lib/i18n";
import { gsap, ScrollTrigger, useProgress } from "@/lib/motion";
import { MENU, MENU_NOTE, RESERVE_URL } from "@/lib/data";
type Cat = { id: string; label: L10n; img: ImgName; alt: L10n; intro: L10n; price?: L10n; items: { n: L10n; d?: L10n; p?: string; img?: ImgName }[] };

export function Dining() {
  const { t } = useLang(); const cats = MENU as Cat[]; const [i, setI] = useState(0), [hov, setHov] = useState<ImgName | null>(null);
  const band = useRef<HTMLDivElement>(null), bimg = useRef<HTMLDivElement>(null), list = useRef<HTMLUListElement>(null), tabs = useRef<(HTMLButtonElement | null)[]>([]), bar = useRef<HTMLSpanElement>(null);
  useProgress(band, (p) => { if (!reduced) bimg.current!.style.transform = `translate3d(0,${(p - 0.5) * 9}%,0) scale(${1.24 - p * 0.12})`; });
  const c = cats[i], shown = hov ?? c.img;
  useEffect(() => { const b = tabs.current[i]; if (b && bar.current) bar.current.style.transform = `translate3d(${b.offsetLeft}px,0,0) scaleX(${b.offsetWidth / 100})`; });
  useEffect(() => { document.fonts?.ready.then(() => { const b = tabs.current[i]; if (b && bar.current) bar.current.style.transform = `translate3d(${b.offsetLeft}px,0,0) scaleX(${b.offsetWidth / 100})`; }); }, [i]);
  useEffect(() => {
    // Los platos llegan con el scroll: el nombre primero, la descripción detrás.
    if (reduced || !list.current) return; const cx = gsap.context(() => {
      gsap.utils.toArray<HTMLElement>("[data-dish]").forEach((el) => gsap.fromTo(el.children, { y: 34, opacity: 0.001 }, { y: 0, opacity: 1, ease: "power2.out", stagger: 0.12, scrollTrigger: { trigger: el, start: "top 94%", end: "top 70%", scrub: 0.4 } }));
    }, list); ScrollTrigger.refresh(); return () => cx.revert();
  }, [i]);
  const pickTab = (n: number, focus = false) => { const k = (n + cats.length) % cats.length; setI(k); setHov(null); if (focus) tabs.current[k]?.focus(); };
  return (
    <section id="gastronomia" tabIndex={-1} data-tone="light" className="relative bg-cream text-ink">
      <div className="grid gap-12 px-[var(--gut)] pb-[clamp(5rem,14vh,10rem)] pt-[clamp(6rem,16vh,11rem)] lg:grid-cols-[minmax(0,5fr)_minmax(0,6fr)] lg:gap-[7vw] lg:pr-[calc(var(--gut)+2.500rem)]">
        <div className="lg:sticky lg:top-[12vh] lg:self-start">
          <div className="relative aspect-[4/3] overflow-hidden bg-sand lg:aspect-auto lg:h-[76vh]">
            {[...new Set(cats.flatMap((k) => [k.img, ...k.items.map((x) => x.img).filter(Boolean)]))].map((n) => <div key={n} aria-hidden={n !== shown} className="absolute inset-0" style={{ clipPath: n === shown ? "inset(0 0 0 0)" : "inset(100% 0 0 0)", zIndex: n === shown ? 2 : 1, transition: reduced ? "none" : `clip-path ${n === shown ? 650 : 0}ms var(--ease-in-out) ${n === shown ? 0 : 650}ms` }}><Img name={n as ImgName} alt={n === shown ? t(c.alt) : ""} sizes="(min-width:1024px) 45vw, 100vw" className="fill" /></div>)}
          </div>
        </div>
        <div>
          <h2 className="display d2">Soul of 1927</h2>
          <div role="tablist" aria-label={t({ es: "Carta", en: "Menu" })} className="no-bar relative mt-8 flex gap-7 overflow-x-auto border-b border-ink/25">
            {cats.map((k, n) => <button key={k.id} ref={(el) => { tabs.current[n] = el; }} role="tab" id={`tab-${k.id}`} aria-selected={n === i} aria-controls="carta" tabIndex={n === i ? 0 : -1} type="button" onClick={() => pickTab(n)} onKeyDown={(e) => { if (e.key === "ArrowRight") pickTab(i + 1, true); if (e.key === "ArrowLeft") pickTab(i - 1, true); }} className={`min-h-12 shrink-0 whitespace-nowrap text-[1.1rem] transition-colors duration-200 ${n === i ? "text-ink" : "text-taupe hover:text-ink"}`}>{t(k.label)}</button>)}
            <span ref={bar} aria-hidden="true" className="absolute bottom-0 left-0 h-[2px] w-[100px] origin-left bg-gold-deep transition-transform duration-[250ms] ease-out" />
          </div>
          <div id="carta" role="tabpanel" aria-labelledby={`tab-${c.id}`}>
            <p className="mt-9 max-w-[54ch] text-[1.1rem] text-taupe">{t(c.intro)}</p>
            <ul ref={list} key={c.id} className="mt-6">
              {c.items.map((d) => (
                <li key={d.n.es} data-dish className="py-[1.05rem]" onPointerEnter={(e) => e.pointerType === "mouse" && d.img && setHov(d.img)} onPointerLeave={() => setHov(null)}>
                  <h3 className="display flex items-baseline gap-3 text-[clamp(1.5rem,2.1vw,2rem)] leading-[1.1]"><span className="max-w-[78%]">{t(d.n)}</span><span aria-hidden="true" className="min-w-6 flex-1 -translate-y-1 border-b border-dotted border-ink/45" />{d.p && <span className="nums shrink-0">{d.p}</span>}</h3>{d.d && <p className="mt-1 max-w-[50ch] text-taupe">{t(d.d)}</p>}
                  {d.img && d.img !== c.img && <div className="mt-4 lg:hidden"><Img name={d.img} alt={t(d.n)} sizes="100vw" className="aspect-[3/2] w-full object-cover" /></div>}
                </li>))}
            </ul>
            {c.price && <p className="display d3 mt-9">{t(c.price)}</p>}
          </div>
          <p className="mt-8 max-w-[58ch] text-[0.98rem] text-taupe">{t(MENU_NOTE)}</p>
          <div className="mt-7"><LinkBtn v="dark" href={RESERVE_URL}>{t({ es: "Reservar mesa en Soul of 1927", en: "Book a table at Soul of 1927" })}<Out /></LinkBtn></div>
        </div>
      </div>
      <div ref={band} className="relative h-[130vh] overflow-clip bg-ink"><div className="stage"><div ref={bimg} className="absolute inset-0 will-change-transform"><Img name="restaurant-window" alt={t({ es: "Comedor de Soul of 1927 con ventanal a la plaza", en: "Soul of 1927 dining room with its window on the square" })} className="fill" /></div></div></div>
    </section>
  );
}
