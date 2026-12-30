import meta from "@/assets/images.json";
import type { CSSProperties } from "react";
const files = import.meta.glob("@img/*.webp", { eager: true, query: "?url", import: "default" }) as Record<string, string>;
const set: Record<string, { w: number; url: string }[]> = {};
for (const [path, url] of Object.entries(files)) {
  const m = path.match(/([\w-]+)-(\d+)\.webp$/)!;
  (set[m[1]] ??= []).push({ w: +m[2], url });
}
Object.values(set).forEach((a) => a.sort((x, y) => x.w - y.w));
export type ImgName = keyof typeof meta;
/** URL de la variante más ajustada a un ancho en píxeles reales. */
export const srcFor = (n: ImgName, px: number) => (set[n].find((s) => s.w >= px) ?? set[n].at(-1)!).url;
export const ratio = (n: ImgName) => meta[n].w / meta[n].h;

export function Img({ name, alt, sizes = "100vw", className, style, eager, pos }: {
  name: ImgName; alt: string; sizes?: string; className?: string; style?: CSSProperties; eager?: boolean; pos?: string;
}) {
  const m = meta[name];
  return (
    <img src={srcFor(name, 1100)} srcSet={set[name].map((s) => `${s.url} ${s.w}w`).join(", ")} sizes={sizes}
      width={m.w} height={m.h} alt={alt} draggable={false} decoding="async"
      loading={eager ? "eager" : "lazy"} fetchPriority={eager ? "high" : "auto"}
      className={className} style={{ backgroundColor: m.c, objectPosition: pos, ...style }} />
  );
}
