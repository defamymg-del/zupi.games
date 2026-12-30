import { Btn, LinkBtn, Out } from "@/components/ui";
import { HOTEL, SECTIONS } from "@/lib/content";
import { HOTEL_URL } from "@/lib/booking";
import { useLang } from "@/lib/i18n";
import { goTo } from "@/lib/motion";
import { openPage } from "@/App";

export function Footer() {
  const { t } = useLang();
  return (
    <footer data-tone="dark" className="relative overflow-clip bg-ink text-cream">
      <div className="grid gap-12 px-[var(--gut)] pb-14 pt-[clamp(5rem,14vh,9rem)] md:grid-cols-[2fr_1fr_1fr] lg:pr-[calc(var(--gut)+2.5rem)]">
        <div><p className="display d3 max-w-[16ch] text-white">{t({ es: "Le esperamos en la plaza.", en: "See you on the square." })}</p>
          <address className="mt-6 not-italic leading-relaxed">{HOTEL.address}<br /><a className="link" href={`tel:${HOTEL.tel}`}>{HOTEL.phone}</a></address>
          <div className="mt-7"><LinkBtn v="line" href={HOTEL_URL}>{t({ es: "Web oficial del hotel", en: "Official hotel site" })}<Out /></LinkBtn></div></div>
        <ul>{SECTIONS.slice(1).map((s) => <li key={s.id}><button type="button" className="link min-h-11 md:min-h-0" onClick={() => goTo(s.id)}>{t(s.label)}</button></li>)}</ul>
        <ul><li><a className="link min-h-11 md:min-h-0" href={HOTEL.maps} target="_blank" rel="noreferrer">{t({ es: "Cómo llegar", en: "Directions" })}</a></li><li><a className="link min-h-11 md:min-h-0" href="https://soulof1927.com/" target="_blank" rel="noreferrer">Soul of 1927</a></li><li><button type="button" className="link min-h-11 md:min-h-0" onClick={() => openPage("creditos")}>{t({ es: "Créditos y fuentes", en: "Credits and sources" })}</button></li></ul>
      </div>
      <p aria-hidden="true" className="display select-none whitespace-nowrap px-[var(--gut)] text-center text-[19.5vw] leading-[0.78] tracking-[-0.03em] text-gold">Centenari</p>
      <div className="flex flex-wrap items-center justify-between gap-6 border-t border-gold/30 px-[var(--gut)] py-7"><p className="max-w-[72ch] text-[0.98rem] leading-snug text-mist">{t({ es: "Propuesta conceptual independiente. No es la web del Grand Hotel Centenari ni tiene relación con el hotel, con Marriott International ni con Autograph Collection. Marcas y fotografías pertenecen a sus titulares.", en: "Independent concept proposal. This is not the Grand Hotel Centenari website and is not affiliated with the hotel, Marriott International or Autograph Collection. Trademarks and photographs belong to their owners." })}</p><Btn v="line" onClick={() => goTo("entrada")}>{t({ es: "Volver a la plaza", en: "Back to the square" })}</Btn></div>
    </footer>
  );
}
