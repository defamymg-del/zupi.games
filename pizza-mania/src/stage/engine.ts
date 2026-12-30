import gsap from 'gsap'
import { Draggable } from 'gsap/Draggable'
import { PIZZAS, hex, moneyParts, sizeById, type RGB } from '../data/pizzas'
import { getUI, setUI } from '../store/ui'
import { Carousel, clamp } from './carousel'
import { computeLayout, type Layout } from './layout'
import { loadAll, loadImage } from './loader'
import { Stage, waveAt, waveMax, win, type Intro } from './Stage'

gsap.registerPlugin(Draggable)
const N = PIZZAS.length
const outQuint = (t: number) => 1 - (1 - t) ** 5
const reducedQ = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches
const css = (c: RGB) => `rgb(${c.map((v) => Math.round(v * 255)).join(' ')})`
const mixc = (a: RGB, b: RGB, t: number): RGB => [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t, a[2] + (b[2] - a[2]) * t]
const INK = PIZZAS.map((p) => hex(p.palette.ink)), BASE = PIZZAS.map((p) => hex(p.palette.base))

/** Une el carrusel, el escenario WebGL y los textos del hero en un solo reloj. */
export class Engine {
  car = new Carousel()
  stage: Stage | null = null
  layout: Layout
  intro: Intro = { bg: 0, name: 0, pizza: 0, items: 0 }
  private mouse = { x: 0, y: 0 }; private mouseTo = { x: 0, y: 0 }
  private size = { scale: 1, add: 0 }
  private visible = true
  private cleanup: (() => void)[] = []
  private slides: { el: HTMLElement; i: number; lines: HTMLElement[]; on: boolean }[] = []
  private inks: { el: HTMLElement; r: number; label: HTMLElement[]; last: string }[] = []
  private digits: HTMLElement; private price: HTMLElement; private lastPrice = ''
  private thumbs: HTMLElement[]
  private t0 = performance.now()
  private fallback: HTMLElement[] = []

  constructor(private root: HTMLElement, private canvas: HTMLCanvasElement) {
    this.layout = computeLayout(root.clientWidth, root.clientHeight)
    const all = (q: string) => [...root.querySelectorAll<HTMLElement>(q)]
    this.slides = all('[data-slide]').map((el) => ({ el, i: Number(el.dataset.slide), lines: [...el.querySelectorAll<HTMLElement>('[data-line]')], on: true }))
    this.digits = root.querySelector('[data-digits]')!; this.price = root.querySelector('[data-price]')!
    this.thumbs = all('[data-thumb]')
    this.car.onSettle = (i) => { setUI({ active: i }); this.markThumb(i); this.queueUpgrade() }
    this.car.onHeading = (i) => this.markThumb(i)
  }

  async load(onProgress: (p: number) => void) {
    const small = Math.max(this.layout.w, this.layout.h) * Math.min(devicePixelRatio || 1, 2) < 1500
    const assets = await loadAll(small, onProgress)
    const forced = Number(new URLSearchParams(location.search).get('dpr')) || undefined
    try {
      this.stage = new Stage(this.canvas, assets, forced)
    } catch (e) {
      // Sin WebGL: las mismas fotos y la misma lógica, movidas con transformaciones CSS.
      console.warn('WebGL no disponible, se usa la versión simple.', e)
      this.root.dataset.nogl = ''
      this.fallback = [...this.root.querySelectorAll<HTMLElement>('[data-flat]')]
    }
    this.bind()
    this.resize()
    gsap.ticker.add(this.tick)
    this.cleanup.push(() => gsap.ticker.remove(this.tick))
  }

  private bind() {
    const on = <K extends keyof WindowEventMap>(k: K, f: (e: WindowEventMap[K]) => void, o?: AddEventListenerOptions) => {
      window.addEventListener(k, f, o); this.cleanup.push(() => window.removeEventListener(k, f, o))
    }
    const ro = new ResizeObserver(() => this.resize()); ro.observe(this.root); this.cleanup.push(() => ro.disconnect())
    const io = new IntersectionObserver(([e]) => { this.visible = e.isIntersecting }, { threshold: 0 }); io.observe(this.root); this.cleanup.push(() => io.disconnect())

    if (window.matchMedia('(hover:hover) and (pointer:fine)').matches)
      on('pointermove', (e) => { this.mouseTo.x = clamp((e.clientX / innerWidth) * 2 - 1, -1, 1); this.mouseTo.y = clamp(1 - (e.clientY / innerHeight) * 2, -1, 1) }, { passive: true })

    on('keydown', (e) => {
      if (getUI().panel || !getUI().ready || e.altKey || e.ctrlKey || e.metaKey || scrollY > innerHeight * 0.5) return
      if ((e.target as HTMLElement).closest?.('input,textarea,select,[role=radiogroup]')) return
      if (e.key === 'ArrowRight') { e.preventDefault(); this.car.step(1) }
      if (e.key === 'ArrowLeft') { e.preventDefault(); this.car.step(-1) }
    })

    // Rueda y trackpad: un gesto, una pizza, aunque el trackpad siga enviando inercia.
    let acc = 0, lastT = 0, lock = 0, peak = 0, lastScroll = 0
    on('scroll', () => { if (scrollY > 2) lastScroll = performance.now() }, { passive: true })
    const wheel = (e: WheelEvent) => {
      if (e.ctrlKey || !getUI().ready || getUI().panel || scrollY > 2) return
      e.preventDefault()
      const now = e.timeStamp
      if (now - lastScroll < 350) { lastScroll = now; return }
      const px = e.deltaMode === 1 ? 32 : e.deltaMode === 2 ? innerHeight : 1
      const d = (Math.abs(e.deltaX) > Math.abs(e.deltaY) ? e.deltaX : e.deltaY) * px, a = Math.abs(d)
      const gap = now - lastT; lastT = now
      if (gap > 160) { acc = 0; peak = 0 }
      if (now < lock) { peak = Math.max(peak * 0.92, a); return }
      if (gap <= 160 && peak && a <= peak * 1.35) { peak = Math.max(peak * 0.94, a); return }
      acc += d
      if (Math.abs(acc) >= 36) { this.car.step(acc > 0 ? 1 : -1); lock = now + 420; peak = a; acc = 0 }
    }
    this.root.addEventListener('wheel', wheel, { passive: false }); this.cleanup.push(() => this.root.removeEventListener('wheel', wheel))

    // Arrastre con ratón o dedo. En vertical la página sigue pudiendo desplazarse.
    const proxy = document.createElement('div'); let start = 0, px = 0
    // La última posición real del puntero, también si se suelta entre dos fotogramas.
    const seen = (e: PointerEvent) => { if (e.isPrimary) px = e.clientX }
    on('pointerdown', seen, { capture: true, passive: true }); on('pointermove', seen, { capture: true, passive: true })
    const car = this.car, root = this.root
    const [drag] = Draggable.create(proxy, {
      type: 'x', trigger: root.querySelector('[data-surface]'), allowNativeTouchScrolling: true, minimumMovement: 5, zIndexBoost: false, cursor: 'grab', activeCursor: 'grabbing',
      onPress() { start = px },
      onDragStart() { if (getUI().ready) { car.dragStart(); car.dragMove(px - start) } },
      onDrag() { car.dragMove(px - start) },
      onDragEnd() { car.dragMove(px - start); car.dragEnd() },
    })
    const cancel = () => { if (car.dragging) { car.dragEnd(true); drag.endDrag(new Event('pointercancel')) } }
    on('blur', cancel); on('pointercancel', () => cancel())
    this.cleanup.push(() => drag.kill())
  }

  resize() {
    const w = this.root.clientWidth, h = this.root.clientHeight
    if (!w || !h) return
    const top = this.price.getBoundingClientRect().top - this.root.getBoundingClientRect().top
    const l = (this.layout = computeLayout(w, h, top))
    this.car.setTravel(l.travel, 1.35); this.car.reduced = reducedQ()
    this.stage?.resize(l)
    const r = this.root.getBoundingClientRect()
    // Cada bloque cambia de tinta justo cuando la ola de color pasa por él.
    const seen = this.inks.length ? this.inks.map((k) => k.el) : [...document.querySelectorAll<HTMLElement>('[data-ink]')]
    this.inks = seen.map((el) => {
      const b = el.getBoundingClientRect(), x = b.left + b.width / 2 - r.left, fixed = el.dataset.ink === 'fixed', y = b.top + b.height / 2 - (fixed ? 0 : r.top)
      return { el, r: Math.hypot(x - l.cx, y - l.cy), label: [...el.querySelectorAll<HTMLElement>('[data-on-ink]')], last: '' }
    })
    this.root.style.setProperty('--pizza-top', `${Math.round(l.cy - l.d / 2)}px`)
    this.root.style.setProperty('--pizza-bottom', `${Math.round(l.cy + l.d / 2)}px`)
    this.root.style.setProperty('--pizza-d', `${Math.round(l.d)}px`)
    if (!this.visible || !getUI().ready) this.draw(0)
  }

  /** Cambia el tamaño: la pizza crece o mengua y el precio cuenta hasta el nuevo. */
  setSize(id: 'S' | 'M' | 'L') {
    const s = sizeById(id)
    gsap.to(this.size, { scale: s.scale, add: s.add, duration: reducedQ() ? 0 : 0.7, ease: 'back.out(1.6)', overwrite: true })
  }

  private markThumb(i: number) { this.thumbs.forEach((t, k) => { if (k === i) t.setAttribute('aria-current', 'true'); else t.removeAttribute('aria-current') }) }

  private state = ''
  private tick = (_: number, ms: number) => {
    const dt = Math.min(ms, 250) / 1000
    this.car.tick(dt)
    const st = this.car.dragging ? 'drag' : this.car.resting ? 'rest' : 'move'
    if (st !== this.state) this.root.dataset.state = this.state = st
    if (!this.visible || document.hidden) return
    this.draw(dt)
  }

  private draw(dt: number) {
    const k = 1 - Math.exp(-dt * 5)
    this.mouse.x += (this.mouseTo.x - this.mouse.x) * k; this.mouse.y += (this.mouseTo.y - this.mouse.y) * k
    const reduced = this.car.reduced
    this.stage?.render({ car: this.car, time: (performance.now() - this.t0) / 1000, dt, layout: this.layout, mouse: reduced ? { x: 0, y: 0 } : this.mouse, intro: this.intro, size: this.size.scale, reduced })
    this.overlay()
  }

  /** Textos, precio, contador y tintas: la misma línea de tiempo que la pizza. */
  private overlay() {
    const c = this.car, adv = c.pos - c.origin, dir = adv < 0 ? -1 : 1, t = Math.min(1, Math.abs(adv))
    const a = c.at(c.origin), b = c.at(c.origin + dir), reduced = c.reduced
    for (const s of this.slides) {
      const role = s.i === a && t < 1 ? 'out' : s.i === b && t > 0 ? 'in' : null
      const on = role === 'out' ? t < 0.62 : role === 'in' ? t > 0.4 : false
      if (on !== s.on) { s.on = on; s.el.style.visibility = on ? 'visible' : 'hidden' }
      if (!on) continue
      s.lines.forEach((ln, j) => {
        let y: number
        if (role === 'out') { const w = win(t, 0.02 + j * 0.035, 0.36 + j * 0.045); y = -w * w * 112 }
        else { const w = win(t, 0.44 + j * 0.04, 0.8 + j * 0.05); y = (1 - outQuint(w)) * 112 }
        if (reduced) { ln.style.opacity = String(role === 'out' ? 1 - win(t, 0, 0.45) : win(t, 0.5, 0.95)); y = 0 }
        ln.style.transform = y ? `translate3d(0,${y.toFixed(2)}%,0)` : 'none'
      })
    }
    // Contador vertical: con miniaturas puede saltar varias cifras y rueda por el camino corto.
    const ease = win(t, 0.1, 0.9), e = ease * ease * (3 - 2 * ease)
    let jump = b - a; if (jump > N / 2) jump -= N; if (jump < -N / 2) jump += N
    const at = (((a + jump * e) % N) + N) % N
    this.digits.style.transform = `translate3d(0,${(-(at + 1) * (100 / (N + 2))).toFixed(3)}%,0)`
    const w = win(t, 0.12, 0.86), p = PIZZAS[a].price + (PIZZAS[b].price - PIZZAS[a].price) * (w * w * (3 - 2 * w)) + this.size.add
    const txt = moneyParts(p); if (txt !== this.lastPrice) this.price.textContent = this.lastPrice = txt
    const R = waveAt(t) * waveMax(this.layout)
    for (const k of this.inks) {
      const m = this.intro.bg < 1 ? 0 : clamp((R - k.r) / 36 + 0.5)
      const col = css(mixc(INK[a], INK[b], m)), lab = css(mixc(BASE[a], BASE[b], m)), key = col + lab
      if (key === k.last) continue
      k.last = key; k.el.style.color = col; k.label.forEach((x) => { x.style.color = lab })
    }
    if (this.fallback.length) this.flat(a, b, adv, dir, t)
  }

  private flat(a: number, b: number, adv: number, dir: number, t: number) {
    this.root.style.backgroundColor = css(mixc(BASE[a], BASE[b], win(t, 0.2, 0.8)))
    const name = this.root.querySelector('[data-flat-name]')!, text = PIZZAS[t < 0.5 ? a : b].name
    if (name.textContent !== text) name.textContent = text
    this.fallback.forEach((el, i) => {
      const d = i === a ? -adv : i === b && t > 0 ? dir - adv : null
      el.style.visibility = d === null || Math.abs(d) >= 1 ? 'hidden' : 'visible'
      if (d === null) return
      const x = this.car.xAt(d) * this.layout.travel, y = (1 - Math.cos(Math.min(1, Math.abs(d)) * 1.35)) * this.layout.drop + (1 - outQuint(this.intro.pizza)) * this.layout.h
      el.style.transform = `translate3d(${x}px,${y}px,0) rotate(${((x / (this.layout.d / 2)) * 1.18 * 180) / Math.PI}deg)`
    })
  }

  playIntro(done: () => void) {
    const i = this.intro
    if (reducedQ()) { Object.assign(i, { bg: 1, name: 1, pizza: 1, items: 1 }); setUI({ ready: true }); done(); this.queueUpgrade(); return }
    gsap.timeline({ onComplete: () => { done(); this.queueUpgrade() } })
      .to(i, { bg: 1, duration: 1.15, ease: 'power3.inOut' }, 0)
      .to(i, { name: 1, duration: 1.15, ease: 'none' }, 0.5)
      .to(i, { pizza: 1, duration: 1.5, ease: 'power1.out' }, 0.55)
      .to(i, { items: 1, duration: 1.35, ease: 'none' }, 0.95)
      .add(() => setUI({ ready: true }), 1.25)
  }

  // Las fotos de 2048 px solo se cargan si la pantalla las aprovecha, y solo en reposo.
  private upTimer = 0
  private queueUpgrade() {
    clearTimeout(this.upTimer)
    this.upTimer = window.setTimeout(async () => {
      const s = this.stage
      if (!s || this.layout.d * Math.min(devicePixelRatio || 1, 2) < 960) return
      const a = this.car.index, i = [a, a + 1, a - 1, a + 2, a - 2, a + 3].map((n) => (n + N) % N).find((n) => !s.hi[n])
      if (i === undefined) return
      try {
        const im = await loadImage(`${PIZZAS[i].id}-2048`)
        if (this.stage && this.car.resting) { this.stage.upgrade(i, im); this.queueUpgrade() } else if (this.stage) this.queueUpgrade()
      } catch { /* se queda la de 1024, que ya está en pantalla */ }
    }, 700)
  }

  destroy() { clearTimeout(this.upTimer); this.cleanup.forEach((f) => f()); this.cleanup = [] }
}
