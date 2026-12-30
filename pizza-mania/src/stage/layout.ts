import { clamp } from './carousel'

export interface Layout {
  w: number; h: number; portrait: boolean
  /** Centro y diámetro de la pizza, en px CSS desde arriba a la izquierda. */
  cx: number; cy: number; d: number
  /** Letras gigantes: borde superior y altura máxima de mayúscula. */
  nameTop: number; nameCap: number; nameWidth: number
  travel: number; drop: number
}

export function computeLayout(w: number, h: number, textTop = h): Layout {
  const portrait = w < 860 && w / h < 1.05
  if (portrait) {
    const nameTop = clamp(h * 0.098, 62, 92)
    const nameCap = Math.min(h * 0.17, w * 0.36)
    const top = nameTop + nameCap * 0.6
    // Debajo hay que dejar sitio al precio, el texto, los tamaños y las miniaturas.
    const d = Math.min(w * 1.04, h * 0.455, h - top - (h < 700 ? 236 : 284))
    return { w, h, portrait, cx: w / 2, cy: top + d / 2, d, nameTop, nameCap, nameWidth: w * 0.93, travel: w / 2 + d * 0.62, drop: h * 0.13 }
  }
  const d = Math.min(w * 0.585, h * 1.06)
  const nameTop = clamp(h * 0.102, 66, 118)
  // Las letras acaban antes de que empiece el precio, sea cual sea la altura.
  const nameCap = Math.max(h * 0.2, Math.min(h * 0.375, textTop - 14 - nameTop))
  const top = Math.max(h * 0.25, h * 0.98 - d)
  return { w, h, portrait, cx: w / 2, cy: top + d / 2, d, nameTop, nameCap, nameWidth: w * 0.93, travel: w / 2 + d * 0.62, drop: h * 0.3 }
}
