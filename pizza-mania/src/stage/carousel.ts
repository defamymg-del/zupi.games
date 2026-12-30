import gsap from 'gsap'
import { CustomEase } from 'gsap/CustomEase'
import { PIZZAS } from '../data/pizzas'

gsap.registerPlugin(CustomEase)
const glide = CustomEase.create('pm-glide', '0.36,0,0.2,1')
const N = PIZZAS.length
const mod = (n: number) => ((n % N) + N) % N
export const clamp = (v: number, a = 0, b = 1) => (v < a ? a : v > b ? b : v)

/**
 * Carrusel circular sin animaciones apilables.
 *
 * Todo el escenario es una función pura de dos números: `pos` (continuo y sin
 * límites; la parte decimal es el progreso 0→1 de la transición) y `origin` (el
 * entero del que se partió, que decide quién sale y quién entra). Rueda, botones,
 * teclado, miniaturas y arrastre solo mueven `pos`, así que cualquier transición
 * se puede frenar, invertir o encadenar sin reinicios ni saltos.
 */
export class Carousel {
  pos = 0
  origin = 0
  /** Velocidad suavizada, en pizzas por segundo. */
  vel = 0
  dragging = false
  target = 0
  private offset = 0
  private over = new Map<number, number>()
  private tween: gsap.core.Tween | null = null
  private last = 0
  private rawVel = 0
  private travel = 1500
  private expo = 1.35
  onSettle: (index: number) => void = () => {}
  onHeading: (index: number) => void = () => {}
  reduced = false

  /** Qué pizza ocupa el hueco `n`. */
  at(n: number) { return this.over.get(n) ?? mod(n + this.offset) }
  get index() { return this.at(Math.round(this.pos)) }
  get resting() { return !this.tween && !this.dragging && Number.isInteger(this.pos) }

  setTravel(px: number, expo: number) { this.travel = px; this.expo = expo }

  /** Desplazamiento horizontal (en anchos de recorrido) de una pizza a distancia `d`. */
  xAt(d: number) { return Math.sign(d) * Math.abs(d) ** this.expo }

  private moved() {
    // Al cruzar un entero, ese hueco pasa a ser el nuevo origen.
    if (this.pos >= this.origin + 1) this.rebase(Math.floor(this.pos))
    else if (this.pos <= this.origin - 1) this.rebase(Math.ceil(this.pos))
  }
  private rebase(n: number) {
    const shown = this.at(n)
    this.origin = n
    this.offset = mod(shown - n)
    this.over.forEach((_, k) => { if (Math.sign(k - n) === 0 || !this.tween || k < Math.min(n, this.target) || k > Math.max(n, this.target)) this.over.delete(k) })
  }

  private animateTo(target: number, dur: number) {
    const from = this.pos, dist = target - from
    this.tween?.kill()
    this.tween = null
    this.target = target
    this.onHeading(this.at(target))
    if (Math.abs(dist) < 1e-4) { this.pos = target; this.settle(); return }
    // La curva conserva la velocidad que ya llevaba: retomar no produce tirones.
    const v0 = clamp((this.rawVel * dur) / dist, -3, 6)
    const D = this.reduced ? 0.45 : dur
    const o = { u: 0 }
    this.tween = gsap.to(o, {
      u: 1, duration: D, ease: 'none', overwrite: true,
      onUpdate: () => {
        const u = o.u
        this.pos = from + dist * (glide(u) + (this.reduced ? 0 : v0 * u * (1 - u) ** 5))
        this.moved()
      },
      onComplete: () => { this.tween = null; this.pos = target; this.moved(); this.settle() },
    })
  }
  private settle() {
    const n = Math.round(this.pos)
    if (n !== this.origin) this.rebase(n)
    this.over.clear()
    this.onSettle(this.at(n))
  }

  /** Avanza o retrocede. Pulsaciones rápidas alargan el viaje en marcha, no apilan otro. */
  step(dir: 1 | -1) {
    if (this.dragging) return
    const base = this.tween ? this.target : Math.round(this.pos)
    let t = base + dir
    if (Math.abs(t - this.pos) > 2.2) t = base
    this.animateTo(t, Math.abs(t - this.pos) > 1.05 ? 1.6 : 1.4)
  }

  /** Va directa a una pizza (miniaturas) por el lado más corto y sin pasar por las demás. */
  goTo(index: number) {
    if (this.dragging) return
    const here = Math.round(this.pos)
    if (!this.tween) {
      if (this.at(here) === index) return
      const diff = mod(index - this.at(here)), dir = diff <= N / 2 ? 1 : -1
      this.over.set(here + dir, index)
      this.animateTo(here + dir, 1.45)
      return
    }
    const lo = Math.floor(this.pos), hi = Math.ceil(this.pos)
    if (this.at(lo) === index) return this.animateTo(lo, 1.2)
    if (this.at(hi) === index) return this.animateTo(hi, 1.2)
    const dir = this.target >= this.pos ? 1 : -1, next = (dir > 0 ? hi : lo) + dir
    this.over.set(next, index)
    this.animateTo(next, 1.6)
  }

  // Arrastre: la pizza sigue al dedo 1:1 porque se invierte la misma curva que la mueve.
  private grab = 0
  private near = 0
  private track: { t: number; p: number }[] = []
  dragStart() {
    this.tween?.kill(); this.tween = null
    this.dragging = true
    this.near = Math.round(this.pos)
    this.grab = this.xAt(this.near - this.pos) * this.travel
    this.track = [{ t: performance.now(), p: this.pos }]
  }
  dragMove(dx: number) {
    if (!this.dragging) return
    const x = (this.grab + dx) / this.travel
    let d = -Math.sign(x) * Math.abs(x) ** (1 / this.expo)
    if (Math.abs(d) > 0.96) d = Math.sign(d) * (0.96 + (1 - Math.exp(-(Math.abs(d) - 0.96))) * 0.035)
    this.pos = this.near + d
    this.moved()
    const t = performance.now()
    this.track.push({ t, p: this.pos })
    while (this.track.length > 2 && t - this.track[0].t > 90) this.track.shift()
  }
  dragEnd(cancel = false) {
    if (!this.dragging) return
    this.dragging = false
    const a = this.track[0], b = this.track[this.track.length - 1]
    let v = 0
    if (a && b && b.t - a.t > 8) v = ((b.p - a.p) / (b.t - a.t)) * 1000
    this.rawVel = v
    const d = this.pos - this.near
    let to = this.near
    if (!cancel) {
      const projected = d + v * 0.16
      // Distancia o velocidad, pero un tirón de vuelta siempre cancela.
      if (Math.sign(projected) === Math.sign(d) && Math.abs(projected) > 0.3 && !(Math.abs(v) > 0.6 && Math.sign(v) !== Math.sign(d))) to = this.near + Math.sign(d)
    }
    const left = Math.abs(to - this.pos)
    this.animateTo(to, clamp(0.55 + left * 0.85 - Math.min(0.25, Math.abs(v) * 0.05), 0.5, 1.3))
  }

  tick(dt: number) {
    if (dt <= 0) return
    this.rawVel = (this.pos - this.last) / dt
    this.last = this.pos
    if (!this.tween && !this.dragging) this.rawVel = 0
    this.vel += (this.rawVel - this.vel) * (1 - Math.exp(-dt * 14))
    if (Math.abs(this.vel) < 1e-4) this.vel = 0
  }
}
