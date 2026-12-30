import gsap from 'gsap'
import { useEffect, useRef } from 'react'
import { money } from '../data/pizzas'

/** Importe que cuenta hasta su nuevo valor. */
export function Money({ value }: { value: number }) {
  const el = useRef<HTMLSpanElement>(null), s = useRef({ v: value })
  useEffect(() => {
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) { s.current.v = value; el.current!.textContent = money(value); return }
    const t = gsap.to(s.current, { v: value, duration: 0.45, ease: 'power3.out', overwrite: true, onUpdate: () => { if (el.current) el.current.textContent = money(s.current.v) } })
    return () => { t.kill() }
  }, [value])
  return <><span ref={el} className="money" aria-hidden="true">{money(s.current.v)}</span><span className="sr">{money(value)}</span></>
}
