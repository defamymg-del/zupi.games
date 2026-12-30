import gsap from 'gsap'
import { pizzaById } from '../data/pizzas'

const visible = (q: string) => [...document.querySelectorAll<HTMLElement>(q)].find((e) => { const r = e.getBoundingClientRect(); return r.width && r.bottom > 0 && r.top < innerHeight && !e.closest('[inert]') })

/** Una miniatura de la pizza vuela hasta el carrito en un arco y lo hace botar. */
export function flyToCart(id: string, from: DOMRect | { left: number; top: number; width: number; height: number }) {
  const cartBtn = visible('[data-cart-button]')
  if (!cartBtn || !pizzaById(id)) return
  const bump = () => gsap.fromTo(cartBtn.querySelector('[data-count]'), { scale: 1.55 }, { scale: 1, duration: 0.5, ease: 'back.out(3)', overwrite: true, clearProps: 'transform' })
  if (matchMedia('(prefers-reduced-motion: reduce)').matches) return bump()
  const to = cartBtn.getBoundingClientRect(), size = Math.min(260, from.width)
  const el = document.createElement('img')
  el.src = `./img/${id}-256.webp`; el.alt = ''; el.className = 'flyer'
  el.style.width = el.style.height = `${size}px`
  document.body.append(el)
  const x0 = from.left + from.width / 2 - size / 2, y0 = from.top + from.height / 2 - size / 2
  const x1 = to.left + to.width / 2 - size / 2, y1 = to.top + to.height / 2 - size / 2
  gsap.timeline({ onComplete: () => { el.remove(); bump() } })
    .set(el, { x: x0, y: y0, scale: 1 })
    .to(el, { x: x1, duration: 0.72, ease: 'power1.in' }, 0)
    .to(el, { y: y1, duration: 0.72, ease: 'power3.out' }, 0)
    .to(el, { rotation: 420, duration: 0.72, ease: 'power1.inOut' }, 0)
    .to(el, { scale: 0.11, duration: 0.72, ease: 'power2.in' }, 0)
}
