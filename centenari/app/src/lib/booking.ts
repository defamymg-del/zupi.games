/** Lógica pura del buscador. Nunca confirma ni cobra: solo prepara el enlace al sistema oficial. */
export type Search = { from: string | null; to: string | null; adults: number; children: number; rooms: number };
export const iso = (d: Date) => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
export const parse = (s: string) => { const [y, m, d] = s.split("-").map(Number); return new Date(y, m - 1, d, 12); };
export const addDays = (s: string, n: number) => { const d = parse(s); d.setDate(d.getDate() + n); return iso(d); };
export const nights = (a: string, b: string) => Math.round((parse(b).getTime() - parse(a).getTime()) / 864e5);
const us = (s: string) => { const [y, m, d] = s.split("-"); return `${m}/${d}/${y}`; };

/** Semanas completas (lunes a domingo) de un mes; los huecos son null. */
export function monthGrid(year: number, month: number) {
  const lead = (new Date(year, month, 1).getDay() + 6) % 7, total = new Date(year, month + 1, 0).getDate();
  const cells: (string | null)[] = Array(lead).fill(null);
  for (let d = 1; d <= total; d++) cells.push(iso(new Date(year, month, d)));
  while (cells.length % 7) cells.push(null);
  return cells;
}
/** Selección de rango: primer clic entrada, segundo salida; un clic anterior reinicia. */
export function pick(cur: Pick<Search, "from" | "to">, day: string): Pick<Search, "from" | "to"> {
  if (!cur.from || cur.to || day <= cur.from) return { from: day, to: null };
  return { from: cur.from, to: day };
}
export const HOTEL_URL = "https://www.marriott.com/en-us/hotels/vlcay-grand-hotel-centenari-valencia-autograph-collection/overview/";
export function officialUrl(s: Search, lang: "es" | "en") {
  if (!s.from || !s.to) return HOTEL_URL;
  const per = Math.max(1, Math.ceil(s.adults / s.rooms)); // Marriott pide adultos por habitación
  const q = new URLSearchParams({
    propertyCode: "VLCAY", isSearch: "true", fromDate: us(s.from), toDate: us(s.to), lengthOfStay: String(nights(s.from, s.to)),
    numberOfRooms: String(s.rooms), roomCount: String(s.rooms), numberOfGuests: String(per), numAdultsPerRoom: String(per),
    childrenCount: String(s.children), flexibleDateSearch: "false",
  });
  return `https://www.marriott.com/${lang === "es" ? "es/" : ""}reservation/availabilitySearch.mi?${q}`;
}
export const guestsLabel = (s: Search, lang: "es" | "en") => {
  const p = (n: number, a: string, b: string) => `${n} ${n === 1 ? a : b}`;
  return lang === "es"
    ? [p(s.adults, "adulto", "adultos"), s.children ? p(s.children, "niño", "niños") : "", p(s.rooms, "habitación", "habitaciones")].filter(Boolean).join(", ")
    : [p(s.adults, "adult", "adults"), s.children ? p(s.children, "child", "children") : "", p(s.rooms, "room", "rooms")].filter(Boolean).join(", ");
};
