import type { Pizza } from '../data/pizzas'

export const ATLAS = ['basil1', 'basil4', 'basil5', 'basil6', 'cherry3', 'cherry2', 'rodaja', 'mozzaA', 'mozzaB', 'pep1', 'chili', 'chili2', 'champA', 'champB', 'trufaA', 'trufaB', 'trufaC', 'trufaD', 'parm', 'cheddar', 'roque', 'gorgA', 'gorgB', 'bacon', 'cebolla', 'anillo1', 'anillo2', 'polloA', 'polloB', 'polloC', 'polloD', 'ajo']
/** Piezas planas: pueden voltear en el aire. Las esféricas solo giran. */
const FLAT = new Set(['basil1', 'basil4', 'basil5', 'basil6', 'rodaja', 'pep1', 'trufaA', 'trufaB', 'trufaD', 'cebolla', 'anillo1', 'anillo2', 'bacon'])
const GREEN_FIX: Record<string, number> = { basil5: 0.8, basil6: 0.86, basil1: 0.86, basil4: 0.92, cebolla: 0.92 }

export interface Floater {
  cell: [number, number]
  /** Posición relativa al semiancho/semialto de la ventana. */
  x: number; y: number
  size: number
  /** Profundidad: −1 lejos, 0 plano de la pizza, 1 pegado a la cámara. */
  z: number
  rot: number; spin: number; flat: boolean; shade: number
  phase: number; freq: number
  /** Ventanas propias dentro de la transición (0→1). */
  outA: number; outB: number; inA: number; inB: number
  speed: number; fromNear: boolean; swirl: number
}

//               x     y     tamaño  z
const SLOTS: [number, number, number, number][] = [
  [-0.52, 0.60, 0.055, -0.80], [0.47, 0.68, 0.050, -0.90], [-0.20, 0.72, 0.042, -0.95],
  [0.74, 0.40, 0.062, -0.60], [-0.80, 0.33, 0.070, -0.50], [0.15, 0.62, 0.046, -0.85], [0.92, 0.12, 0.050, -0.70],
  [-0.485, 0.09, 0.135, -0.20], [0.50, 0.14, 0.125, -0.22],
  [-0.44, -0.44, 0.120, 0.35], [0.40, -0.26, 0.112, 0.42], [-0.29, 0.345, 0.100, 0.30], [0.315, 0.36, 0.095, 0.36], [0.06, -0.86, 0.105, 0.34],
  [-0.40, -1.1, 0.300, 1.0], [0.475, -0.80, 0.135, 0.66], [0.985, 0.55, 0.270, 1.0], [-1.0, 0.11, 0.190, 0.86],
]

export function rng(seed: number) {
  let a = seed >>> 0
  return () => {
    a = (a + 0x6d2b79f5) | 0
    let t = Math.imul(a ^ (a >>> 15), 1 | a)
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296
  }
}

export function buildFloaters(p: Pizza): Floater[] {
  const r = rng(p.seed)
  return SLOTS.map(([x, y, s, z], i) => {
    const name = p.floats[i], c = Math.max(0, ATLAS.indexOf(name)), side = p.mirror ? -1 : 1
    const near = Math.max(0, z)
    const outA = r() * 0.16 * (1 - near * 0.7)
    return {
      cell: [c % 8, Math.floor(c / 8)] as [number, number],
      x: x * side + (r() - 0.5) * 0.035, y: y + (r() - 0.5) * 0.05,
      size: s * (0.9 + r() * 0.22), z,
      rot: r() * Math.PI * 2, spin: (r() - 0.5) * 5 + (r() < 0.5 ? -1.2 : 1.2), flat: FLAT.has(name), shade: GREEN_FIX[name] ?? 1,
      phase: r() * Math.PI * 2, freq: 0.35 + r() * 0.35,
      outA, outB: outA + 0.72 - near * 0.24 + r() * 0.1,
      inA: 0.26 + r() * 0.2, inB: 0.86 + r() * 0.14,
      speed: 0.75 + r() * 0.5 + near * 0.55, fromNear: z > 0.32 || r() < 0.35, swirl: (r() - 0.5) * 1.1,
    }
  }).sort((a, b) => a.z - b.z)
}

export interface Dust { x: number; y: number; z: number; s: number; c: 0 | 1; phase: number; drift: number }
export function buildDust(seed: number, n: number): Dust[] {
  const r = rng(seed * 7 + 5)
  return Array.from({ length: n }, () => {
    const z = r() * 2 - 1
    return { x: r() * 2.2 - 1.1, y: r() * 2.1 - 1, z, s: 1.6 + r() * r() * 5 + Math.max(0, z) * 5, c: r() < 0.6 ? 0 : 1, phase: r() * 6.28, drift: 0.4 + r() * 0.8 }
  })
}
