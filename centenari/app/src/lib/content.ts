import type { ImgName } from "@/components/Img";
import type { L10n } from "./i18n";
export type { L10n };
const l = (es: string, en: string): L10n => ({ es, en });

export const HOTEL = {
  address: "Plaza del Ayuntamiento 25, 46002 Valencia", phone: "+34 961 644 240", tel: "+34961644240",
  maps: "https://www.google.com/maps/search/?api=1&query=Grand+Hotel+Centenari+Valencia",
};

export const SECTIONS: { id: string; label: L10n; tone: "dark" | "light" }[] = [
  { id: "entrada", label: l("La plaza", "The square"), tone: "dark" },
  { id: "historia", label: l("El edificio", "The building"), tone: "light" },
  { id: "ascensor", label: l("Ascensor", "Lift"), tone: "dark" },
  { id: "habitaciones", label: l("Habitaciones", "Rooms"), tone: "dark" },
  { id: "gastronomia", label: l("Gastronomía", "Dining"), tone: "light" },
  { id: "azotea", label: l("Azotea", "Rooftop"), tone: "dark" },
  { id: "valencia", label: l("Valencia", "Valencia"), tone: "dark" },
  { id: "reservas", label: l("Disponibilidad", "Availability"), tone: "light" },
];

export type Room = { id: string; name: string; text: L10n; facts: { k: L10n; v: L10n }[]; services: L10n[]; hero: ImgName; pos?: string; gallery: { img: ImgName; alt: L10n }[] };
export { l };
