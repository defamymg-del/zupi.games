import { motion, useMotionValue, useSpring } from "motion/react";
import { useRef, type AnchorHTMLAttributes, type ButtonHTMLAttributes, type ReactNode } from "react";
import { finePointer, reduced } from "@/lib/env";

/** Atracción magnética: el contenedor recibe el puntero y solo se mueve el hijo, así el blanco nunca huye. */
export function Magnet({ children, k = 0.22, className }: { children: ReactNode; k?: number; className?: string }) {
  const ref = useRef<HTMLSpanElement>(null), x = useMotionValue(0), y = useMotionValue(0);
  const sx = useSpring(x, { stiffness: 170, damping: 15, mass: 0.3 }), sy = useSpring(y, { stiffness: 170, damping: 15, mass: 0.3 });
  if (!finePointer || reduced) return <span className={`inline-flex ${className ?? ""}`}>{children}</span>;
  return (
    <span ref={ref} className={`inline-flex ${className ?? ""}`}
      onPointerMove={(e) => { const r = ref.current!.getBoundingClientRect(); x.set((e.clientX - r.left - r.width / 2) * k); y.set((e.clientY - r.top - r.height / 2) * k); }}
      onPointerLeave={() => { x.set(0); y.set(0); }}>
      <motion.span className="flex w-full" style={{ x: sx, y: sy }}>{children}</motion.span>
    </span>
  );
}
type V = "gold" | "line" | "dark";
export const Btn = ({ v = "gold", className = "", wide, ...p }: { v?: V; wide?: boolean } & ButtonHTMLAttributes<HTMLButtonElement>) => (
  <Magnet className={wide ? "w-full" : ""}><button type="button" {...p} className={`btn btn-${v} ${wide ? "w-full" : ""} ${className}`} /></Magnet>
);
export const LinkBtn = ({ v = "gold", className = "", wide, ...p }: { v?: V; wide?: boolean } & AnchorHTMLAttributes<HTMLAnchorElement>) => (
  <Magnet className={wide ? "w-full" : ""}><a target="_blank" rel="noreferrer" {...p} className={`btn btn-${v} ${wide ? "w-full" : ""} ${className}`} /></Magnet>
);
const I = ({ d, size = 20 }: { d: string; size?: number }) => <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d={d} /></svg>;
export const ArrowL = () => <I d="M20 12H4m6-6-6 6 6 6" />;
export const ArrowR = () => <I d="M4 12h16m-6-6 6 6-6 6" />;
export const Out = () => <I size={16} d="M7 17 17 7M9 7h8v8" />;
export const Cross = () => <I d="M5 5l14 14M19 5 5 19" />;
export const Plus = () => <I d="M12 5v14M5 12h14" />;
export const Minus = () => <I d="M5 12h14" />;
export const SoundIcon = ({ on }: { on: boolean }) => <I d={on ? "M4 10v4h4l5 4V6l-5 4H4m12.500-1a4 4 0 0 1 0 6m2.500-9a8 8 0 0 1 0 12" : "M4 10v4h4l5 4V6l-5 4H4m12 0 5 5m0-5-5 5"} />;

/** Texto dividido en palabras, listo para que el scroll las encienda una a una. */
export const Words = ({ text, className }: { text: string; className?: string }) => (
  <span className={className} key={text}>{text.split(" ").map((w, i) => <span key={i}><span data-w className="inline-block will-change-[opacity,transform]">{w}</span>{" "}</span>)}</span>
);
/** Enciende las palabras de un contenedor según un progreso 0..1. */
export function lightWords(root: HTMLElement | null, p: number, base = 0.12) {
  const ws = root?.querySelectorAll<HTMLElement>("[data-w]"); if (!ws) return;
  const n = ws.length, soft = 5;
  ws.forEach((w, i) => { const t = Math.min(1, Math.max(0, (p * (n + soft) - i) / soft)); w.style.opacity = String(base + (1 - base) * t); w.style.transform = `translate3d(0,${(1 - t) * 0.22}em,0)`; });
}
