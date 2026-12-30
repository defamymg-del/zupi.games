import { useEffect, useRef, useState } from 'react'
import { EXTRAS, money, pizzaById, type SizeId } from '../data/pizzas'
import { cart, unitPrice } from '../store/cart'
import { getUI, setUI, useUI } from '../store/ui'
import { Drawer, Qty } from './Drawer'
import { flyToCart } from './fly'
import { Icon } from './Icon'
import { Money } from './Money'
import { SizePicker } from './SizePicker'

export function Customizer() {
  const open = useUI('panel') === 'custom', id = useUI('editing'), p = pizzaById(id)!
  const [size, setSize] = useState<SizeId>('M'), [removed, setRemoved] = useState<string[]>([]), [extras, setExtras] = useState<string[]>([]), [qty, setQty] = useState(1)
  const pic = useRef<HTMLImageElement>(null)
  useEffect(() => { if (open) { setSize(getUI().size); setRemoved([]); setExtras([]); setQty(1) } }, [open, id])
  const flip = (l: string[], v: string) => (l.includes(v) ? l.filter((x) => x !== v) : [...l, v])
  const add = () => {
    const r = pic.current!.getBoundingClientRect()
    cart.add({ pizza: id, size, removed, extras }, qty)
    setUI({ panel: null }); requestAnimationFrame(() => flyToCart(id, r))
  }
  return (
    <Drawer open={open} title={`Tu ${p.name}`} className="custom" foot={
      <div className="c-foot"><Qty value={qty} min={1} onChange={setQty} what={p.name} /><button type="button" className="btn wide" onClick={add}>Añadir por <Money value={unitPrice({ pizza: id, size, extras }) * qty} /></button></div>
    }>
      <div className="c-pic" style={{ background: p.palette.base }}><img ref={pic} src={`./img/${id}-1024.webp`} alt={`Pizza ${p.name}`} style={{ transform: `rotate(${extras.length * 24 - removed.length * 24}deg) scale(${size === 'S' ? 0.88 : size === 'L' ? 1.1 : 1})` }} /></div>
      <h3>Tamaño</h3>
      <SizePicker value={size} onChange={setSize} name="custom-size" label="Tamaño" />
      <h3>Ingredientes</h3>
      <ul className="opts">{p.ingredients.map((g) => (
        <li key={g.id}><label><input type="checkbox" checked={!removed.includes(g.id)} onChange={() => setRemoved((l) => flip(l, g.id))} /><span className="tick"><Icon name="check" size={16} /></span><span className="o-n">{g.name}</span><span className="o-p">{removed.includes(g.id) ? 'Sin este ingrediente' : 'Incluido'}</span></label></li>
      ))}</ul>
      <h3>Extras</h3>
      <ul className="opts">{EXTRAS.map((g) => (
        <li key={g.id}><label><input type="checkbox" checked={extras.includes(g.id)} onChange={() => setExtras((l) => flip(l, g.id))} /><span className="tick"><Icon name="check" size={16} /></span><span className="o-n">{g.name}</span><span className="o-p">+{money(g.price)}</span></label></li>
      ))}</ul>
    </Drawer>
  )
}
