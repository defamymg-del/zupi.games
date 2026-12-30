import { createContext, useContext, useEffect, useMemo, useState, type ReactNode } from "react";
export type Lang = "es" | "en";
export type L10n = { es: string; en: string };
const Ctx = createContext<{ lang: Lang; setLang: (l: Lang) => void; t: (o: L10n) => string }>(null!);

export function LangProvider({ children }: { children: ReactNode }) {
  const [lang, setLang] = useState<Lang>(() => {
    try { return localStorage.getItem("centenari:lang") === "en" ? "en" : "es"; } catch { return "es"; }
  });
  useEffect(() => {
    document.documentElement.lang = lang;
    try { localStorage.setItem("centenari:lang", lang); } catch { /* modo privado */ }
  }, [lang]);
  const value = useMemo(() => ({ lang, setLang, t: (o: L10n) => o[lang] }), [lang]);
  return <Ctx.Provider value={value}>{children}</Ctx.Provider>;
}
export const useLang = () => useContext(Ctx);
