import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { useEffect, useRef } from 'react'
import { PIZZAS, money, sizeById } from '../data/pizzas'
import { cart } from '../store/cart'
import { setUI, useUI } from '../store/ui'
import { flyToCart } from './fly'

gsap.registerPlugin(ScrollTrigger)

export function Menu() {
  const root = useRef<HTMLElement>(null), size = useUI('size')
  useEffect(() => {
    const mm = gsap.matchMedia(root)
    mm.add('(prefers-reduced-motion: no-preference)', () => {
      gsap.utils.toArray<HTMLElement>('.band').forEach((b, i) => {
        const dir = i % 2 ? 1 : -1
        gsap.fromTo(b.querySelector('.band-pic img'), { rotation: dir * -70 }, { rotation: dir * 70, ease: 'none', scrollTrigger: { trigger: b, start: 'top bottom', end: 'bottom top', scrub: 0.6 } })
        gsap.fromTo(b.querySelector('.band-name span'), { yPercent: 105 }, { yPercent: 0, duration: 0.9, ease: 'power4.out', scrollTrigger: { trigger: b, start: 'top 72%' } })
      })
    })
    return () => mm.revert()
  }, [])
  return (
    <section id="carta" ref={root} className="menu" aria-label="Carta">
      {PIZZAS.map((p, i) => (
        <article key={p.id} className={`band${i % 2 ? ' is-flip' : ''}`} style={{ background: p.palette.base, color: p.palette.ink }}>
          <div className="band-pic"><img src={`./img/${p.id}-1024.webp`} alt={`Pizza ${p.name} vista desde arriba`} width="1024" height="1024" loading="lazy" decoding="async" /></div>
          <div className="band-t">
            <h2 className="band-name mask" style={{ color: p.palette.letter }}><span>{p.name}</span></h2>
            <p className="band-d">{p.style}. {p.ingredients.map((g) => g.name.toLowerCase()).join(', ').replace(/^./, (c) => c.toUpperCase())}.</p>
            <p className="band-p">{money(p.price + sizeById(size).add)}<small>{sizeById(size).name.toLowerCase()}, {sizeById(size).cm} cm</small></p>
            <div className="buy">
              <button type="button" className="btn" style={{ background: p.palette.ink, color: p.palette.base }} onClick={(e) => { cart.add({ pizza: p.id, size, removed: [], extras: [] }); flyToCart(p.id, e.currentTarget.closest('.band')!.querySelector('img')!.getBoundingClientRect()) }} aria-label={`Añadir ${p.name} al carrito`}>Añadir al carrito</button>
              <button type="button" className="link" onClick={() => setUI({ editing: p.id, panel: 'custom' })} aria-label={`Personalizar ${p.name}`}>Personalizar</button>
            </div>
          </div>
        </article>
      ))}
    </section>
  )
}
