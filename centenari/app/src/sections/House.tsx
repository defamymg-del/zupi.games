import { useState } from "react";
import { Img } from "@/components/Img";
import { reduced } from "@/lib/env";
import { useLang } from "@/lib/i18n";
import { HOUSE } from "@/lib/data";

/** Cuatro servicios de la casa. La tira elegida se abre y las demás ceden sitio, como un biombo. */
export function House() {
  const { t } = useLang(); const [on, setOn] = useState(0);
  return (
    <section id="casa" data-tone="dark" className="relative bg-walnut px-[var(--gut)] py-[clamp(5rem,14vh,9rem)] text-cream lg:pr-[calc(var(--gut)+2.5rem)]">
      <h2 className="display d2 max-w-[18ch] text-white">{t({ es: "Lo que no sale en la foto de la suite", en: "What the suite photo leaves out" })}</h2>
      <div className="mt-12 flex flex-col gap-2 lg:h-[min(68vh,40rem)] lg:flex-row lg:gap-3">
        {HOUSE.map((h, i) => {
          const open = i === on;
          return (
            <button key={h.id} type="button" aria-expanded={open} onClick={() => setOn(i)} onPointerEnter={(e) => e.pointerType === "mouse" && setOn(i)} onFocus={(e) => e.currentTarget.matches(":focus-visible") && setOn(i)}
              className="strip group relative overflow-hidden bg-ink text-left" data-open={open} style={{ transition: reduced ? "none" : undefined }}>
              <span className="strip-pic absolute"><Img name={h.img} alt={t(h.alt)} pos={h.pos} sizes="(min-width:1024px) 50vw, 100vw" className="fill" /></span>
              <span className="absolute inset-0 bg-gradient-to-t from-ink/90 via-ink/15 to-ink/10" />
              <span className="strip-shade absolute inset-0 bg-ink/45" />
              <span className="absolute inset-x-0 bottom-0 block p-5 lg:p-8">
                <span className="strip-title display block max-w-[13ch] text-[clamp(1.7rem,2.6vw,2.5rem)] leading-[1.02] text-white">{t(h.title)}</span>
                <span className="strip-text block max-w-[40ch] pt-3 leading-snug text-cream">{t(h.text)}</span>
              </span>
            </button>
          );
        })}
      </div>
    </section>
  );
}
