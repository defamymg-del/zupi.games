import { useEffect, useRef, useState } from 'react'
import { PIZZAS, SIZES } from '../data/pizzas'
import { Engine } from '../stage/engine'
import { cart, cartCount, useCart } from '../store/cart'
import { getUI, setUI, useUI } from '../store/ui'
import { flyToCart } from './fly'
import { BoxIcon, Icon, Logo } from './Icon'
import { Preloader } from './Preloader'
import { SizePicker } from './SizePicker'

const pad = (n: number) => String(n).padStart(2, '0')
const N = PIZZAS.length
const REEL = [N, ...PIZZAS.map((_, i) => i + 1), 1]

export function CartButton() {
  const n = cartCount(useCart())
  return (
    <button type="button" className="cart-btn" data-cart-button onClick={() => setUI({ panel: 'cart' })} aria-label={n ? `Abrir el carrito, ${n} ${n === 1 ? 'pizza' : 'pizzas'}` : 'Abrir el carrito, vacío'}>
      <BoxIcon /><span className="cart-w">Carrito</span><span className="cart-n" data-count>{n}</span>
    </button>
  )
}

export function Hero() {
  const root = useRef<HTMLElement>(null), canvas = useRef<HTMLCanvasElement>(null), engine = useRef<Engine | null>(null)
  const [progress, setProgress] = useState(0), [phase, setPhase] = useState<'loading' | 'leaving' | 'done' | 'error'>('loading')
  const active = useUI('active'), size = useUI('size'), ready = useUI('ready')

  useEffect(() => {
    const e = (engine.current = new Engine(root.current!, canvas.current!))
    let dead = false
    e.load((p) => !dead && setProgress(p))
      .then(() => { if (!dead) setPhase('leaving') })
      .catch((err) => { console.error(err); if (!dead) setPhase('error') })
    return () => { dead = true; e.destroy() }
  }, [])
  useEffect(() => { engine.current?.setSize(size) }, [size])

  const add = () => {
    const i = engine.current!.car.index, l = engine.current!.layout, r = root.current!.getBoundingClientRect()
    cart.add({ pizza: PIZZAS[i].id, size: getUI().size, removed: [], extras: [] })
    flyToCart(PIZZAS[i].id, { left: r.left + l.cx - 130, top: r.top + l.cy - 130, width: 260, height: 260 })
  }
  const custom = () => setUI({ editing: PIZZAS[engine.current!.car.index].id, panel: 'custom' })
  const p = PIZZAS[active]

  return (
    <section id="inicio" ref={root} className={`hero${ready ? ' is-ready' : ''}`} aria-roledescription="carrusel" aria-label="Nuestras pizzas">
      <canvas ref={canvas} className="stage" aria-hidden="true" />
      <div className="flat" aria-hidden="true"><b data-flat-name data-ink />{PIZZAS.map((q) => <img key={q.id} data-flat src={`./img/${q.id}-1024.webp`} alt="" loading="lazy" />)}</div>
      <div className="surface" data-surface />

      <header className="bar">
        <h1 className="bar-logo" data-ink><a href="#inicio" aria-label="PIZZA MANIA, inicio"><Logo /></a></h1>
        <nav className="bar-nav" data-ink aria-label="Principal"><a href="#inicio" aria-current="page">Pizzas</a><a href="#carta">Carta</a><a href="#contacto">Contacto</a></nav>
        <div className="bar-cart" data-ink><CartButton /></div>
      </header>

      <div className="col col-l" data-ink>
        <p className="num" aria-hidden="true"><span className="num-w"><span className="num-r" data-digits>{REEL.map((n, i) => <span key={i}>{pad(n)}</span>)}</span></span><span className="num-t">/ {pad(N)}</span></p>
        <div className="stack">
          {PIZZAS.map((q, i) => (
            <div key={q.id} className="slide" data-slide={i} aria-hidden={i !== active}>
              <h2 className="mask"><span data-line className="s-name">{q.name}</span></h2>
              <p className="mask"><span data-line className="s-style">{q.style}</span></p>
              <p className="mask s-text-m"><span data-line className="s-text">{q.text}</span></p>
            </div>
          ))}
        </div>
        <div className="arrows">
          <button type="button" className="arrow" onClick={() => engine.current?.car.step(-1)} aria-label="Pizza anterior"><Icon name="left" size={24} /></button>
          <button type="button" className="arrow" onClick={() => engine.current?.car.step(1)} aria-label="Pizza siguiente"><Icon name="right" size={24} /></button>
        </div>
      </div>

      <div className="col col-r" data-ink>
        <p className="price"><span className="sr">Precio: </span><span data-price>{p.price.toFixed(2).replace('.', ',')}</span><span className="eur"> €</span></p>
        <div className="stack ing">
          {PIZZAS.map((q, i) => (
            <ul key={q.id} className="slide" data-slide={i} aria-hidden={i !== active} aria-label="Ingredientes">
              {q.ingredients.map((g) => <li key={g.id} className="mask"><span data-line>{g.name}</span></li>)}
            </ul>
          ))}
        </div>
        <SizePicker value={size} onChange={(s) => setUI({ size: s })} name="hero-size" label={`Tamaño de la pizza: ${SIZES.find((s) => s.id === size)!.name}`} />
        <div className="buy">
          <button type="button" className="btn" onClick={add}><span data-on-ink>Añadir al carrito</span></button>
          <button type="button" className="link" onClick={custom}>Personalizar</button>
        </div>
      </div>

      <div className="thumbs" role="group" aria-label="Elegir pizza">
        {PIZZAS.map((q, i) => (
          <button type="button" key={q.id} data-thumb className="thumb" aria-label={`${q.name}, ${q.style}`} aria-current={i === 0 ? 'true' : undefined} onClick={() => engine.current?.car.goTo(i)}>
            <img src={`./img/${q.id}-256.webp`} alt="" width="52" height="52" draggable={false} />
          </button>
        ))}
      </div>
      <a className="down" data-ink href="#carta">Ver la carta <Icon name="down" size={18} /></a>

      <p className="sr" aria-live="polite">{ready ? `${p.name}, ${p.style}. ${p.price.toFixed(2).replace('.', ',')} euros. ${active + 1} de ${N}.` : ''}</p>
      {phase !== 'done' && <Preloader progress={progress} phase={phase} onExit={() => engine.current!.playIntro(() => setPhase('done'))} />}
    </section>
  )
}
