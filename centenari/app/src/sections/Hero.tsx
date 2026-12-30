import { useEffect, useRef, useState } from "react";
import { Img, ratio, srcFor, type ImgName } from "@/components/Img";
import { Btn, lightWords, Words } from "@/components/ui";
import cfg from "@/assets/facade.json";
import depthWide from "@/assets/depth-facade.png";
import depthTall from "@/assets/depth-facade-tall.png";
import depthDoor from "@/assets/depth-entrance.png";
import { camera, nest, project, zoomToCover } from "@/gl/camera";
import type { createFacade } from "@/gl/facade";
import { clamp, finePointer, lowPower, reduced, span } from "@/lib/env";
import { useLang } from "@/lib/i18n";
import { goTo, gsap, useProgress } from "@/lib/motion";

const TITLE = { es: ["Una estancia extraordinaria.", "Una Valencia inolvidable."], en: ["An extraordinary stay.", "An unforgettable Valencia."] };
const LOBBY = { es: "Dentro, el ruido de la plaza se queda en la puerta. Nogal, latón y un suelo en blanco y negro.", en: "Inside, the noise of the square stays at the door. Walnut, brass and a floor in black and white." };

export function Hero({ onLoad, live }: { onLoad: (v: number) => void; live: boolean }) {
  const { lang, t } = useLang();
  const wrap = useRef<HTMLElement>(null), stage = useRef<HTMLDivElement>(null), canvas = useRef<HTMLCanvasElement>(null), still = useRef<HTMLDivElement>(null), stillDoor = useRef<HTMLDivElement>(null);
  const copy = useRef<HTMLDivElement>(null), portal = useRef<HTMLDivElement>(null), lobby = useRef<HTMLDivElement>(null), glow = useRef<HTMLDivElement>(null), words = useRef<HTMLDivElement>(null), leafA = useRef<HTMLCanvasElement>(null), leafB = useRef<HTMLCanvasElement>(null), frame = useRef<HTMLDivElement>(null);
  const [tall, setTall] = useState(() => innerWidth / innerHeight < 1);
  const key: ImgName = tall ? "facade-tall" : "facade"; const base = cfg[key as "facade"], f = { ...base, door: nest(base.inset, cfg.opening) };
  const S = useRef({ p: 0, vel: 0, mx: 0, my: 0, tx: 0, ty: 0, dirty: true, gl: null as Awaited<ReturnType<typeof createFacade>> | null });

  useEffect(() => {
    const on = () => setTall(innerWidth / innerHeight < 1); addEventListener("resize", on); return () => removeEventListener("resize", on);
  }, []);

  useEffect(() => {
    if (reduced) { onLoad(1); return; }
    let dead = false; const s = S.current, photo = srcFor(key, lowPower ? 1100 : 2000), near = srcFor("entrance", lowPower ? 1100 : 2000);
    // Hojas de la puerta: recorte de la propia fotografía, partido por la mitad.
    const im = new Image(); im.src = near;
    const doors = im.decode().then(() => {
      if (dead) return; const [x, y, w, h] = cfg.opening, W = im.naturalWidth, H = im.naturalHeight;
      [leafA.current!, leafB.current!].forEach((c, i) => { c.width = 300; c.height = Math.round((300 * 2 * h * H) / (w * W)); c.getContext("2d")!.drawImage(im, (x + (i * w) / 2) * W, y * H, (w / 2) * W, h * H, 0, 0, c.width, c.height); });
      onLoad(0.6);
    });
    import("@/gl/facade").then(({ createFacade }) => createFacade(canvas.current!, photo, tall ? depthTall : depthWide, near, depthDoor, base.inset, lowPower)).then(async (g) => {
      if (dead) return g.dispose(); await doors; s.gl = g; g.resize(stage.current!.clientWidth, stage.current!.clientHeight); s.dirty = true; canvas.current!.style.opacity = "1"; onLoad(1);
    }).catch(() => onLoad(1)); // sin WebGL queda la fotografía con el mismo recorrido de cámara
    const size = () => { if (!stage.current) return; s.gl?.resize(stage.current!.clientWidth, stage.current!.clientHeight); s.dirty = true; };
    let w0 = innerWidth; const rs = () => { if (innerWidth !== w0 || finePointer) { w0 = innerWidth; size(); } };
    const mv = (e: PointerEvent) => { s.tx = (e.clientX / innerWidth - 0.5) * 0.016; s.ty = (e.clientY / innerHeight - 0.5) * 0.009; };
    addEventListener("resize", rs); if (finePointer) addEventListener("pointermove", mv, { passive: true });
    const tick = () => {
      s.mx += (s.tx - s.mx) * 0.06; s.my += (s.ty - s.my) * 0.06; const moving = Math.abs(s.tx - s.mx) + Math.abs(s.ty - s.my) > 1e-5; s.vel *= 0.86;
      if ((!s.dirty && !moving && Math.abs(s.vel) < 0.002) || s.p > 0.68) return; s.dirty = false; render();
    };
    gsap.ticker.add(tick);
    return () => { dead = true; gsap.ticker.remove(tick); removeEventListener("resize", rs); removeEventListener("pointermove", mv); s.gl?.dispose(); s.gl = null; };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [key]);

  const render = () => {
    if (!stage.current) return;
    const s = S.current, vw = stage.current!.clientWidth, vh = stage.current!.clientHeight, R = ratio(key), p = s.p;
    const Z = zoomToCover(vw, vh, R, f.door), z = Math.exp(Math.log(Z) * Math.pow(Math.min(1, p / 0.64), 1.25)), c = camera(vw, vh, R, f.center, f.door, z, Z);
    const dark = span(p, 0, 0.26) * (1 - 0.55 * span(p, 0.3, 0.5)), par = 1 / z, near = clamp((z - 1.7) / 2.6);
    if (s.gl) s.gl.draw(c, dark, Math.min(0.16, Math.abs(s.vel) * 0.05 + span(p, 0.52, 0.64) * 0.1), near, s.mx * par, s.my * par);
    else {
      const r = project(c, [0, 0, 1, 1], vw, vh); still.current!.style.transform = `translate3d(${r.x}px,${r.y}px,0) scale(${r.w / 100},${r.h / 100})`;
      const e = project(c, base.inset, vw, vh); stillDoor.current!.style.transform = `translate3d(${e.x}px,${e.y}px,0) scale(${e.w / 300},${e.h / 200})`; stillDoor.current!.style.opacity = String(near);
    }
    // Las hojas son correderas, como en el hotel: se apartan sobre los cristales fijos y dejan ver el interior.
    const d = project(c, f.door, vw, vh), open = span(p, 0.44, 0.58), on = p > 0.42;
    portal.current!.style.visibility = on ? "visible" : "hidden"; portal.current!.style.opacity = String(span(p, 0.42, 0.45));
    const half = (d.w / 2) * open, mid = d.x + d.w / 2;
    portal.current!.style.clipPath = p > 0.655 ? "none" : `inset(${Math.max(0, d.y)}px ${Math.max(0, vw - mid - half)}px ${Math.max(0, vh - d.y - d.h)}px ${Math.max(0, mid - half)}px)`;
    frame.current!.style.visibility = on && p < 0.66 ? "visible" : "hidden"; frame.current!.style.opacity = String(span(p, 0.42, 0.45));
    frame.current!.style.transform = `translate3d(${d.x}px,${d.y}px,0) scale(${d.w / 200},${d.h / 400})`;
    leafA.current!.style.transform = `translate3d(${-open * 96}%,0,0)`; leafB.current!.style.transform = `translate3d(${open * 96}%,0,0)`;
  };
  useProgress(wrap, (p, v) => {
    if (reduced) return; const s = S.current; s.p = p; s.vel = v / 9000; s.dirty = true; render();
    const c = copy.current!; const out = span(p, 0.015, 0.17); c.style.visibility = out > 0.995 ? "hidden" : "visible"; c.style.opacity = String(1 - out);
    c.querySelectorAll<HTMLElement>("[data-line]").forEach((el, i) => { el.style.transform = `translate3d(${(i ? 1 : -1) * out * 5}vw,${-out * 7}vh,0)`; el.style.filter = out > 0.01 ? `blur(${out * 9}px)` : ""; });
    lobby.current!.style.transform = `scale(${1.3 - 0.2 * span(p, 0.44, 0.7) - 0.08 * span(p, 0.66, 1)})`; glow.current!.style.opacity = String(0.85 * (1 - span(p, 0.5, 0.7)));
    const veil = span(p, 0.68, 0.78); words.current!.style.opacity = String(veil); lightWords(words.current, span(p, 0.72, 0.95), 0.1);
  }, [key, lang]);

  const cta = (
    <div className="flex flex-wrap gap-3">
      <Btn onClick={() => goTo("reservas")}>{t({ es: "Consultar disponibilidad", en: "Check availability" })}</Btn>
      <Btn v="line" onClick={() => goTo("historia")}>{t({ es: "Explorar el hotel", en: "Explore the hotel" })}</Btn>
    </div>
  );
  const title = <h1 className="display d1 text-white">{TITLE[lang].map((l) => <span key={l} data-line className="block will-change-transform">{l}</span>)}</h1>;
  const alt = t({ es: "Fachada iluminada del Grand Hotel Centenari al anochecer, en la plaza del Ayuntamiento", en: "The Grand Hotel Centenari façade lit at dusk, on the city hall square" });

  if (reduced) return (
    <section id="entrada" ref={wrap} tabIndex={-1} data-tone="dark">
      <div className="relative h-svh"><Img name={key} alt={alt} eager className="fill" pos="54% 50%" /><div className="absolute inset-0 bg-gradient-to-t from-ink/85 via-ink/10 to-ink/45" /><div className="absolute inset-x-[var(--gut)] bottom-10 grid gap-8">{title}{cta}</div></div>
      <div className="relative grid min-h-[80svh] items-end"><Img name="reception" alt="" className="fill" /><div className="absolute inset-0 bg-gradient-to-t from-ink/90 to-ink/10" /><p className="display d2 relative max-w-[18ch] p-[var(--gut)]">{LOBBY[lang]}</p></div>
    </section>
  );
  return (
    <section id="entrada" ref={wrap} tabIndex={-1} data-tone="dark" className="relative h-[520vh] lg:h-[640vh]">
      <div ref={stage} className="stage bg-ink">
        <div ref={still} role="img" aria-label={alt} className="absolute left-0 top-0 h-[100px] w-[100px] origin-top-left" style={{ backgroundImage: `url(${srcFor(key, 1100)})`, backgroundSize: "100% 100%" }} />
        <div ref={stillDoor} aria-hidden="true" className="absolute left-0 top-0 h-[200px] w-[300px] origin-top-left opacity-0" style={{ backgroundImage: `url(${srcFor("entrance", 1100)})`, backgroundSize: "100% 100%" }} />
        <canvas ref={canvas} aria-hidden="true" className="absolute inset-0 h-full w-full opacity-0" />
        <div ref={portal} className="absolute inset-0 bg-walnut" style={{ visibility: "hidden" }}>
          <div ref={lobby} className="absolute inset-0 will-change-transform"><Img name="reception" eager alt={t({ es: "Recepción del hotel: mostrador de nogal, celosía de latón y suelo geométrico", en: "Hotel reception: walnut desk, brass lattice and geometric floor" })} className="fill" /></div>
          <div ref={glow} className="absolute inset-0 bg-[#f0cf94] mix-blend-soft-light" />
          <div ref={words} className="absolute inset-0 bg-gradient-to-t from-ink/90 via-ink/45 to-ink/10 opacity-0"><div className="safe flex items-end px-[var(--gut)] pb-[max(3.5rem,9svh)]"><p className="display d2 max-w-[20ch] text-white" aria-label={LOBBY[lang]}><Words text={LOBBY[lang]} /></p></div></div>
        </div>
        <div ref={frame} aria-hidden="true" className="absolute left-0 top-0 flex h-[400px] w-[200px] origin-top-left" style={{ visibility: "hidden" }}><canvas ref={leafA} className="h-full w-1/2" /><canvas ref={leafB} className="h-full w-1/2" /></div>
        <div ref={copy} className="absolute inset-0">
          <div className="absolute inset-0 bg-[linear-gradient(to_top,#0e0c0ae6_0,#0e0c0a99_24%,#0e0c0a00_56%,#0e0c0a00_80%,#0e0c0a80_100%)]" />
          <div className="safe flex flex-col justify-end gap-7 px-[var(--gut)] pb-[max(2rem,5.500svh)] lg:flex-row lg:items-end lg:justify-between lg:pr-[calc(var(--gut)+2rem)]" style={{ opacity: live ? 1 : 0, transition: "opacity 900ms var(--ease-out) 500ms" }}>{title}<div className="shrink-0 lg:pb-3">{cta}</div></div>
        </div>
      </div>
    </section>
  );
}
