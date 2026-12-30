import { useSyncExternalStore } from 'react'
import type { SizeId } from '../data/pizzas'

export interface UI {
  /** Pizza asentada en el hero. */
  active: number
  size: SizeId
  panel: null | 'cart' | 'custom'
  /** Pizza que se está personalizando. */
  editing: string
  ready: boolean
}
let ui: UI = { active: 0, size: 'M', panel: null, editing: 'classica', ready: false }
const subs = new Set<() => void>()
export const getUI = () => ui
export const setUI = (p: Partial<UI>) => {
  if ((Object.keys(p) as (keyof UI)[]).every((k) => ui[k] === p[k])) return
  ui = { ...ui, ...p }; subs.forEach((f) => f())
}
const sub = (f: () => void) => { subs.add(f); return () => { subs.delete(f) } }
export function useUI<K extends keyof UI>(k: K): UI[K] { return useSyncExternalStore(sub, () => ui[k]) }
