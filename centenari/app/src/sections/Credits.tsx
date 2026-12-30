import { useEffect, useRef } from "react";
import { ArrowL, Btn } from "@/components/ui";
import { useLang } from "@/lib/i18n";
import { CREDITS, SOURCES } from "@/lib/credits";
import { openPage } from "@/App";

export function Credits() {
  const { t } = useLang(); const h = useRef<HTMLHeadingElement>(null); useEffect(() => { h.current?.focus({ preventScroll: true }); }, []);
  return (
    <main data-tone="light" className="min-h-svh bg-cream px-[var(--gut)] pb-24 pt-32 text-ink">
      <h1 ref={h} tabIndex={-1} className="display d1 outline-none">{t({ es: "Créditos y fuentes", en: "Credits and sources" })}</h1>
      <p className="mt-6 max-w-[62ch] text-[1.1rem] text-taupe">{t({ es: "Esta web es una propuesta conceptual independiente. No está autorizada por el hotel. Estos son los orígenes de cada dato y de cada imagen.", en: "This site is an independent concept proposal, not authorised by the hotel. These are the origins of every fact and image." })}</p>
      <div className="mt-16 grid gap-16 lg:grid-cols-2">
        <section><h2 className="display d3">{t({ es: "Datos", en: "Facts" })}</h2><ul className="mt-5">{SOURCES.map((s) => <li key={s.url + s.what.es} className="border-b border-ink/15 py-4"><p>{t(s.what)}</p><a href={s.url} target="_blank" rel="noreferrer" className="break-words text-gold-deep underline underline-offset-4">{s.name}</a></li>)}</ul></section>
        <section><h2 className="display d3">{t({ es: "Imágenes y mapa", en: "Images and map" })}</h2><ul className="mt-5">{CREDITS.map((s) => <li key={s.what.es} className="border-b border-ink/15 py-4"><p>{t(s.what)}</p>{s.url ? <a href={s.url} target="_blank" rel="noreferrer" className="break-words text-gold-deep underline underline-offset-4">{s.name}</a> : <p className="text-taupe">{s.name}</p>}</li>)}</ul></section>
      </div>
      <div className="mt-14"><Btn v="dark" onClick={() => openPage("")}><ArrowL />{t({ es: "Volver al hotel", en: "Back to the hotel" })}</Btn></div>
    </main>
  );
}
