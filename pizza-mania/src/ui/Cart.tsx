import { useEffect, useRef, useState } from 'react'
import { EXTRAS, pizzaById, sizeById } from '../data/pizzas'
import { cart, cartTotal, orderText, unitPrice, useCart, type CartLine } from '../store/cart'
import { setUI, useUI } from '../store/ui'
import { Drawer, Qty } from './Drawer'
import { Money } from './Money'

function Line({ l, onRemove }: { l: CartLine; onRemove: () => void }) {
  const p = pizzaById(l.pizza)!, [going, setGoing] = useState(false)
  const mods = [...l.removed.map((id) => `Sin ${p.ingredients.find((i) => i.id === id)!.name.toLowerCase()}`), ...l.extras.map((id) => `Extra de ${EXTRAS.find((e) => e.id === id)!.name.toLowerCase()}`)]
  const remove = () => { if (going) return; setGoing(true); setTimeout(onRemove, matchMedia('(prefers-reduced-motion: reduce)').matches ? 0 : 260) }
  return (
    <li className={`line${going ? ' is-going' : ''}`}><div className="line-in">
      <img src={`./img/${p.id}-256.webp`} alt="" width="84" height="84" />
      <div className="line-t">
        <h3>{p.name}</h3>
        <p>{sizeById(l.size).name}, {sizeById(l.size).cm} cm</p>
        {mods.length > 0 && <p>{mods.map((m, i) => (i ? m[0].toLowerCase() + m.slice(1) : m)).join(', ')}</p>}
        <div className="line-b"><Qty value={l.qty} min={0} onChange={(n) => (n < 1 ? remove() : cart.setQty(l.key, n))} what={p.name} /><button type="button" className="link" onClick={remove} aria-label={`Eliminar ${p.name}`}>Eliminar</button></div>
      </div>
      <p className="line-p"><Money value={unitPrice(l) * l.qty} /></p>
    </div></li>
  )
}

export function Cart() {
  const lines = useCart(), open = useUI('panel') === 'cart', total = cartTotal(lines)
  const [undo, setUndo] = useState<{ line: CartLine; at: number } | null>(null), [msg, setMsg] = useState(''), box = useRef<HTMLTextAreaElement>(null)
  useEffect(() => { if (!undo) return; const t = setTimeout(() => setUndo(null), 6000); return () => clearTimeout(t) }, [undo])
  useEffect(() => { setMsg('') }, [lines, open])
  const copy = async () => {
    const text = orderText(lines)
    try { await navigator.clipboard.writeText(text); setMsg('Pedido copiado. Pégalo en un mensaje para la pizzería.') }
    catch { setMsg('manual'); requestAnimationFrame(() => box.current?.select()) }
  }
  return (
    <Drawer open={open} title="Tu pedido" className="cart" foot={lines.length > 0 && <>
      <p className="total"><span>Total</span><Money value={total} /></p>
      <button type="button" className="btn wide" onClick={copy}>Copiar pedido</button>
      <p className="note" role="status">{msg && msg !== 'manual' ? msg : 'Esta web no cobra ni envía pedidos: cópialo y mándaselo a la pizzería.'}</p>
      {msg === 'manual' && <textarea ref={box} readOnly rows={4} value={orderText(lines)} aria-label="Texto del pedido" />}
    </>}>
      {lines.length === 0 && !undo && (
        <div className="empty">
          <img src="./img/golden-256.webp" alt="" width="180" height="180" />
          <p>Todavía no has elegido ninguna pizza.</p>
          <button type="button" className="btn" onClick={() => setUI({ panel: null })}>Ver las pizzas</button>
        </div>
      )}
      <ul className="lines">{lines.map((l, i) => <Line key={l.key} l={l} onRemove={() => { setUndo({ line: l, at: i }); cart.remove(l.key) }} />)}</ul>
      {undo && <p className="undo" role="status">{pizzaById(undo.line.pizza)!.name} eliminada. <button type="button" className="link" onClick={() => { cart.restore(undo.line, undo.at); setUndo(null) }}>Deshacer</button></p>}
    </Drawer>
  )
}
