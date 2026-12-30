import { useCallback, useEffect, useRef, useState } from "react";
import { Curtain, Cursor, Loader, Nav, Progress } from "@/components/chrome";
import { SECTIONS } from "@/lib/content";
import { useLang } from "@/lib/i18n";
import { ScrollTrigger, scrollToY, startLenis } from "@/lib/motion";
import { reduced } from "@/lib/env";
import { Booking } from "@/sections/Booking";
import { Credits } from "@/sections/Credits";
import { Dining } from "@/sections/Dining";
import { Elevator } from "@/sections/Elevator";
import { Footer } from "@/sections/Footer";
import { Hero } from "@/sections/Hero";
import { House } from "@/sections/House";
import { Rooftop } from "@/sections/Rooftop";
import { Rooms } from "@/sections/Rooms";
import { Story } from "@/sections/Story";
import { Valencia } from "@/sections/Valencia";

const page = () => (location.hash === "#/creditos" ? "creditos" : "");
/** Cambio de página tras el telón. El historial del navegador sigue funcionando. */
export const openPage = (p: string) => { location.hash = p ? `/${p}` : "/"; };

export function App() {
  const { lang, t } = useLang(); const [load, setLoad] = useState(0), [live, setLive] = useState(false), [gone, setGone] = useState(false), [at, setAt] = useState(page), back = useRef(0);
  const [active, setActive] = useState("entrada"), [tone, setTone] = useState<"dark" | "light">("dark"), [hide, setHide] = useState(false), [room, setRoom] = useState("");
  const onLoad = useCallback((v: number) => setLoad((c) => Math.max(c, v)), []);
  useEffect(() => { history.scrollRestoration = "manual"; return startLenis(); }, []);
  useEffect(() => {
    const on = () => { const n = page(); if (n === at) return; if (n) back.current = scrollY; dispatchEvent(new CustomEvent("centenari:curtain", { detail: () => setAt(n) })); };
    addEventListener("hashchange", on); return () => removeEventListener("hashchange", on);
  }, [at]);
  useEffect(() => { if (at) setLoad(1); scrollToY(at ? 0 : back.current, true); const id = requestAnimationFrame(() => { ScrollTrigger.refresh(); scrollToY(at ? 0 : back.current, true); }); return () => cancelAnimationFrame(id); }, [at]);
  useEffect(() => { document.fonts?.ready.then(() => ScrollTrigger.refresh()); }, [lang]);
  useEffect(() => {
    if (at) { setTone("light"); setHide(false); return; }
    let last = scrollY, run = 0;
    const on = () => {
      const y = scrollY, d = y - last; last = y; run = Math.sign(d) === Math.sign(run) ? run + d : d; if (run > 90 && y > 200) setHide(true); else if (run < -40 || y < 200) setHide(false);
      // Color del menú: se mira qué hay de verdad debajo de él.
      const line = 34; let id = "entrada", tn: "dark" | "light" = "dark";
      for (const s of SECTIONS) { const r = document.getElementById(s.id)?.getBoundingClientRect(); if (!r) continue; if (r.top <= innerHeight * 0.45) id = s.id; if (r.top <= line && r.bottom > line) tn = s.tone; }
      const st = document.getElementById("historia"); if (st && !reduced) { const r = st.getBoundingClientRect(), p = -r.top / (r.height - innerHeight); if (p > 0.58 && r.top <= line && r.bottom > line) tn = "dark"; }
      const cas = document.getElementById("casa")?.getBoundingClientRect(); if (cas && cas.top <= line && cas.bottom > line) tn = "dark";
      const din = document.getElementById("gastronomia")?.lastElementChild?.getBoundingClientRect(); if (din && din.top <= line && din.bottom > line) tn = "dark";
      setActive(id); setTone(tn);
    };
    on(); addEventListener("scroll", on, { passive: true }); return () => removeEventListener("scroll", on);
  }, [at]);
  return (
    <>
      <a href="#habitaciones" onClick={(e) => { e.preventDefault(); document.getElementById("habitaciones")?.scrollIntoView(); }} className="fixed left-4 top-3 z-[120] -translate-y-20 rounded-full bg-gold px-5 py-2 text-ink focus:translate-y-0">{t({ es: "Saltar al contenido", en: "Skip to content" })}</a>
      <Nav active={active} tone={tone} hidden={hide} />
      {at === "creditos" ? <Credits /> : (
        <>
          <main><Hero onLoad={onLoad} live={live} /><Story /><Elevator /><Rooms onBook={setRoom} /><House /><Dining /><Rooftop /><Valencia /><Booking room={room} setRoom={setRoom} /></main>
          <Footer /><Progress active={active} tone={tone} />
        </>
      )}
      <Curtain />
      {!gone && <Loader ready={load} onOpen={() => setLive(true)} onDone={() => { setGone(true); ScrollTrigger.refresh(); }} />}
      <Cursor />
    </>
  );
}
