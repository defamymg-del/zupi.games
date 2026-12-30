import { PIZZAS } from '../data/pizzas'

export const img = (name: string) => new URL(`./img/${name}.webp`, document.baseURI).href
export type Source = ImageBitmap | HTMLImageElement

/** Descarga y decodifica fuera de pantalla; nada llega al escenario a medio cargar. */
export async function loadImage(name: string): Promise<Source> {
  let last: unknown
  for (let k = 0; k < 3; k++) {
    try {
      const im = new Image()
      im.decoding = 'async'
      im.src = img(name) + (k ? `?r=${k}` : '')
      await im.decode()
      return im
    } catch (e) { last = e; await new Promise((r) => setTimeout(r, 400 * (k + 1))) }
  }
  throw last instanceof Error ? last : new Error(`No se pudo cargar ${name}`)
}

export interface Assets { color: Source[]; normal: Source[]; atlas: Source }

export async function loadAll(small: boolean, onProgress: (p: number) => void): Promise<Assets> {
  const jobs: [string, number][] = [
    ...PIZZAS.map((p): [string, number] => [`${p.id}-1024`, 280]),
    ...PIZZAS.map((p): [string, number] => [`${p.id}-n`, 100]),
    [small ? 'atlas-2048' : 'atlas-4096', small ? 350 : 990],
  ]
  const sum = jobs.reduce((s, j) => s + j[1], 0) + 120
  let done = 0
  const add = (w: number) => { done += w; onProgress(Math.min(1, done / sum)) }
  const fonts = Promise.all([
    document.fonts.load('400 100px Anton', 'PIZZA'),
    document.fonts.load('500 16px "Schibsted Grotesk Variable"', 'Pizza'),
  ]).catch(() => null).then(() => add(120))
  const out = await Promise.all(jobs.map(([n, w]) => loadImage(n).then((s) => { add(w); return s })))
  await fonts
  return { color: out.slice(0, 6), normal: out.slice(6, 12), atlas: out[12] }
}
