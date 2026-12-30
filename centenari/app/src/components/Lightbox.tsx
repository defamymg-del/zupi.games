import { AnimatePresence, motion } from "motion/react";
import { useEffect, useRef, useState } from "react";
import { reduced } from "@/lib/env";
import { useLang, type L10n } from "@/lib/i18n";
import { lockScroll } from "@/lib/motion";
import { Img, ratio, type ImgName } from "./Img";
import { ArrowL, ArrowR, Cross } from "./ui";

export type Shot = { img: ImgName; alt: L10n };
/** Galería a pantalla completa: se abre desde la miniatura pulsada y se cierra volviendo a ella. */
export function Lightbox({ shots, at, from, onClose }: { shots: Shot[]; at: number | null; from: DOMRect | null; onClose: () => void }) {
  return <AnimatePresence>{at !== null && <Panel key="lb" shots={shots} start={at} from={from} onClose={onClose} />}</AnimatePresence>;
}
function Panel({ shots, start, from, onClose }: { shots: Shot[]; start: number; from: DOMRect | null; onClose: () => void }) {
  const { t } = useLang(); const [[i, dir], set] = useState<[number, number]>([start, 0]); const root = useRef<HTMLDivElement>(null), live = useRef(i); live.current = i;
  const go = (d: number) => { const n = live.current + d; if (n >= 0 && n < shots.length) set([n, d]); };
  useEffect(() => {
    const un = lockScroll(), back = document.activeElement as HTMLElement | null; root.current?.querySelector<HTMLElement>("button")?.focus({ preventScroll: true });
    const key = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose(); if (e.key === "ArrowRight") go(1); if (e.key === "ArrowLeft") go(-1);
      if (e.key === "Tab") { const f = [...root.current!.querySelectorAll<HTMLElement>("button:not(:disabled)")], k = f.indexOf(document.activeElement as HTMLElement); e.preventDefault(); f[(k + (e.shiftKey ? -1 : 1) + f.length) % f.length]?.focus(); }
    };
    addEventListener("keydown", key); return () => { removeEventListener("keydown", key); un(); back?.focus({ preventScroll: true }); };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);
  const clip = from && !reduced ? `inset(${Math.max(0, from.top)}px ${Math.max(0, innerWidth - from.right)}px ${Math.max(0, innerHeight - from.bottom)}px ${Math.max(0, from.left)}px)` : null;
  const s = shots[i], r = ratio(s.img), off = reduced ? 0 : 60;
  return (
    <motion.div ref={root} role="dialog" aria-modal="true" aria-label={t({ es: "Galería", en: "Gallery" })} className="fixed inset-0 z-[95] bg-ink text-cream"
      initial={clip ? { clipPath: clip } : { opacity: 0 }} animate={clip ? { clipPath: "inset(0px 0px 0px 0px)" } : { opacity: 1 }} exit={clip ? { clipPath: clip, transition: { duration: 0.42, ease: [0.77, 0, 0.175, 1] } } : { opacity: 0 }} transition={{ duration: 0.6, ease: [0.77, 0, 0.175, 1] }}>
      <button type="button" onClick={onClose} aria-label={t({ es: "Cerrar galería", en: "Close gallery" })} className="round absolute right-[var(--gut)] top-[max(1rem,env(safe-area-inset-top))] z-10 bg-ink/60"><Cross /></button>
      <AnimatePresence initial={false} custom={dir}>
        <motion.figure key={i} custom={dir} className="absolute inset-0 grid place-items-center px-[var(--gut)] pb-28 pt-24" style={{ touchAction: "pan-y" }} drag={reduced ? false : "x"} dragConstraints={{ left: 0, right: 0 }} dragElastic={0.35}
          onDragEnd={(e, info) => { if (e.type === "pointercancel") return; const v = info.velocity.x, o = info.offset.x; if (o < -90 || (v < -420 && o < 0)) go(1); else if (o > 90 || (v > 420 && o > 0)) go(-1); }}
          variants={{ in: (d: number) => ({ opacity: 0, x: d * off }), on: { opacity: 1, x: 0 }, out: (d: number) => ({ opacity: 0, x: -d * off }) }} initial="in" animate="on" exit="out" transition={{ duration: 0.38, ease: [0.23, 1, 0.32, 1] }}>
          <div className="pointer-events-none relative max-h-full" style={{ aspectRatio: r, width: `min(100%, calc((100svh - 13rem) * ${r}))` }}><Img name={s.img} alt={t(s.alt)} eager className="h-full w-full object-cover" /></div>
        </motion.figure>
      </AnimatePresence>
      <div className="absolute inset-x-[var(--gut)] bottom-[max(1.500rem,env(safe-area-inset-bottom))] flex items-center justify-between gap-6"><p aria-live="polite" className="max-w-[46ch] leading-snug">{t(s.alt)}</p>
        <div className="flex shrink-0 items-center gap-3"><button type="button" className="round" disabled={i === 0} onClick={() => go(-1)} aria-label={t({ es: "Foto anterior", en: "Previous photo" })}><ArrowL /></button><button type="button" className="round" disabled={i === shots.length - 1} onClick={() => go(1)} aria-label={t({ es: "Foto siguiente", en: "Next photo" })}><ArrowR /></button></div></div>
    </motion.div>
  );
}
