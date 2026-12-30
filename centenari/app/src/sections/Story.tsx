import { useRef } from "react";
import { Img } from "@/components/Img";
import { lightWords, Words } from "@/components/ui";
import { reduced, span } from "@/lib/env";
import { useLang } from "@/lib/i18n";
import { useProgress } from "@/lib/motion";
import { STORY } from "@/lib/data";

export function Story() {
  const { lang, t } = useLang(); const wrap = useRef<HTMLElement>(null), txt = useRef<HTMLDivElement>(null), pic = useRef<HTMLDivElement>(null), inner = useRef<HTMLDivElement>(null), cap = useRef<HTMLDivElement>(null), old = useRef<HTMLDivElement>(null);
  useProgress(wrap, (p) => {
    if (reduced) return;
    lightWords(txt.current, span(p, 0, 0.34), 0.16);
    // El arco de los cabeceros se abre hasta ocupar toda la pantalla.
    const k = span(p, 0.36, 0.7), w = innerWidth, h = pic.current!.offsetHeight, wide = w >= 1024;
    const T = (wide ? 0.13 : 0.55) * h * (1 - k), B = (wide ? 0.12 : 0.04) * h * (1 - k), L = (wide ? 0.6 : 0.09) * w * (1 - k), R = (wide ? 0.1 : 0.09) * w * (1 - k), rad = Math.min(w - L - R, 460) * 0.42 * (1 - k);
    pic.current!.style.clipPath = `inset(${T}px ${R}px ${B}px ${L}px round ${rad}px ${rad}px 0 0)`;
    // Mientras el marco es pequeño, la foto se desplaza para que el piano quede dentro.
    inner.current!.style.transform = `translate3d(${wide ? (1 - k) * 13 : 0}%,${wide ? 0 : (1 - k) * 18}%,0) scale(${1.06 + 0.1 * (1 - k) + 0.05 * (1 - span(p, 0.7, 1))})`;
    const out = span(p, 0.36, 0.52); txt.current!.style.opacity = String(1 - out); txt.current!.style.transform = `translate3d(${-out * 6}vw,0,0)`; old.current!.style.opacity = String(1 - out);
    const c = span(p, 0.7, 0.84); cap.current!.style.opacity = String(c); cap.current!.style.transform = `translate3d(0,${(1 - c) * 28}px,0)`;
  }, [lang]);
  const lead = <><h2 className="display d2"><Words text={STORY.title[lang]} /></h2><p className="mt-7 max-w-[52ch] text-[1.1rem] text-taupe lg:text-[1.2rem]"><Words text={STORY.body[lang]} /></p></>;
  const caption = <><p className="display d2 max-w-[15ch] text-white">{t(STORY.piano)}</p><p className="mt-4 max-w-[46ch] text-cream">{t(STORY.pianoBody)}</p></>;
  if (reduced) return (
    <section id="historia" ref={wrap} tabIndex={-1} data-tone="light" className="bg-cream text-ink"><div className="grid gap-12 px-[var(--gut)] py-28 lg:grid-cols-2">{<div>{lead}</div>}<Img name="telefonica" alt={t(STORY.oldAlt)} className="max-h-[70svh] w-full object-cover" /></div>
      <div className="relative grid min-h-[80svh] items-end bg-ink"><Img name="piano-bar" alt={t(STORY.pianoAlt)} className="fill max-lg:object-[84%_50%]" /><div className="absolute inset-0 bg-gradient-to-t from-ink/90 to-ink/0" /><div className="relative p-[var(--gut)]">{caption}</div></div></section>
  );
  return (
    <section id="historia" ref={wrap} tabIndex={-1} data-tone="light" className="relative h-[380vh] bg-cream text-ink">
      <div className="stage">
        <div className="safe flex flex-col px-[var(--gut)] pt-[13svh] lg:justify-center lg:pt-0"><div ref={txt} className="lg:max-w-[50vw]">{lead}</div>
          <div ref={old} className="mt-10 hidden items-end gap-5 lg:flex"><Img name="telefonica" alt={t(STORY.oldAlt)} sizes="150px" className="h-44 w-32 object-cover" /><p className="max-w-[28ch] text-[0.95rem] leading-snug text-taupe">{t(STORY.oldCap)}</p></div></div>
        <div ref={pic} className="absolute inset-0 bg-walnut"><div ref={inner} className="absolute inset-0 will-change-transform"><Img name="piano-bar" alt={t(STORY.pianoAlt)} className="fill max-lg:object-[84%_50%]" /></div>
          <div className="absolute inset-0 bg-gradient-to-t from-ink/75 via-ink/0 to-ink/0" /><div className="safe flex items-end px-[var(--gut)] pb-[max(3rem,8svh)]"><div ref={cap} style={{ opacity: 0 }}>{caption}</div></div></div>
      </div>
    </section>
  );
}
