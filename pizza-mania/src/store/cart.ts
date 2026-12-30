import { useSyncExternalStore } from 'react'
import { EXTRAS, PIZZAS, pizzaById, sizeById, type SizeId } from '../data/pizzas'

export interface CartLine {
  key: string; pizza: string; size: SizeId; removed: string[]; extras: string[]; qty: number
}
export const MAX_QTY = 20
const KEY = 'pizza-mania:carrito:v1'

const keyOf = (l: Omit<CartLine, 'key' | 'qty'>) =>
  [l.pizza, l.size, [...l.removed].sort().join('+'), [...l.extras].sort().join('+')].join('|')

export const unitPrice = (l: Pick<CartLine, 'pizza' | 'size' | 'extras'>) => {
  const p = pizzaById(l.pizza)
  if (!p) return 0
  const extras = l.extras.reduce((s, id) => s + (EXTRAS.find((e) => e.id === id)?.price ?? 0), 0)
  return Math.round((p.price + sizeById(l.size).add + extras) * 100) / 100
}

/** Lee lo guardado sin fiarse de ello: descarta todo lo que no exista en la carta. */
function read(): CartLine[] {
  try {
    const raw: unknown = JSON.parse(localStorage.getItem(KEY) ?? '[]')
    if (!Array.isArray(raw)) return []
    const out: CartLine[] = []
    for (const r of raw as Partial<CartLine>[]) {
      const pizza = PIZZAS.find((p) => p.id === r?.pizza)
      if (!pizza || !['S', 'M', 'L'].includes(String(r.size))) continue
      const base = {
        pizza: pizza.id, size: r.size as SizeId,
        removed: (Array.isArray(r.removed) ? r.removed : []).filter((id) => pizza.ingredients.some((i) => i.id === id)),
        extras: (Array.isArray(r.extras) ? r.extras : []).filter((id) => EXTRAS.some((e) => e.id === id)),
      }
      const key = keyOf(base)
      if (out.some((l) => l.key === key)) continue
      out.push({ ...base, key, qty: Math.min(MAX_QTY, Math.max(1, Math.floor(Number(r.qty)) || 1)) })
    }
    return out
  } catch { return [] }
}

let lines = read()
const subs = new Set<() => void>()
function set(next: CartLine[]) {
  lines = next
  try { localStorage.setItem(KEY, JSON.stringify(lines)) } catch { /* modo privado: el carrito vive en memoria */ }
  subs.forEach((f) => f())
}
if (typeof window !== 'undefined')
  window.addEventListener('storage', (e) => { if (e.key === KEY) { lines = read(); subs.forEach((f) => f()) } })

export const cart = {
  add(l: Omit<CartLine, 'key' | 'qty'>, qty = 1) {
    const key = keyOf(l)
    const hit = lines.find((x) => x.key === key)
    set(hit
      ? lines.map((x) => (x.key === key ? { ...x, qty: Math.min(MAX_QTY, x.qty + qty) } : x))
      : [...lines, { ...l, key, qty: Math.min(MAX_QTY, qty) }])
  },
  setQty(key: string, qty: number) {
    if (qty < 1) return cart.remove(key)
    set(lines.map((x) => (x.key === key ? { ...x, qty: Math.min(MAX_QTY, qty) } : x)))
  },
  remove(key: string) { set(lines.filter((x) => x.key !== key)) },
  restore(line: CartLine, at: number) {
    if (lines.some((l) => l.key === line.key)) return
    const n = [...lines]; n.splice(at, 0, line); set(n)
  },
  clear() { set([]) },
}
const sub = (f: () => void) => { subs.add(f); return () => { subs.delete(f) } }
export const useCart = () => useSyncExternalStore(sub, () => lines)
export const cartTotal = (ls: CartLine[]) => ls.reduce((s, l) => s + unitPrice(l) * l.qty, 0)
export const cartCount = (ls: CartLine[]) => ls.reduce((s, l) => s + l.qty, 0)

export function orderText(ls: CartLine[]) {
  const rows = ls.map((l) => {
    const p = pizzaById(l.pizza)!
    const no = l.removed.map((id) => `sin ${p.ingredients.find((i) => i.id === id)!.name.toLowerCase()}`)
    const ex = l.extras.map((id) => `con extra de ${EXTRAS.find((e) => e.id === id)!.name.toLowerCase()}`)
    const mods = [...no, ...ex].join(', ')
    return `${l.qty} × ${p.name} ${sizeById(l.size).name.toLowerCase()}${mods ? ` (${mods})` : ''}: ${(unitPrice(l) * l.qty).toFixed(2).replace('.', ',')} €`
  })
  return `Pedido PIZZA MANIA\n${rows.join('\n')}\nTotal: ${cartTotal(ls).toFixed(2).replace('.', ',')} €`
}
