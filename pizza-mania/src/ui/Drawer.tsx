import { useEffect, useRef, type ReactNode } from 'react'
import { setUI } from '../store/ui'
import { Icon } from './Icon'

/** Panel lateral accesible: atrapa el foco, Escape lo cierra y devuelve el foco al salir. */
export function Drawer({ open, title, children, foot, className = '' }: { open: boolean; title: string; children: ReactNode; foot?: ReactNode; className?: string }) {
  const el = useRef<HTMLElement>(null), back = useRef<HTMLElement | null>(null)
  const close = () => setUI({ panel: null })
  useEffect(() => {
    if (!open) return
    back.current = document.activeElement as HTMLElement
    const n = el.current!
    n.querySelector<HTMLElement>('[data-close]')?.focus({ preventScroll: true })
    const w = window.innerWidth - document.documentElement.clientWidth
    document.documentElement.style.overflow = 'hidden'; document.body.style.paddingRight = w ? `${w}px` : ''
    const key = (e: KeyboardEvent) => {
      if (e.key === 'Escape') { e.preventDefault(); close() }
      if (e.key !== 'Tab') return
      const f = [...n.querySelectorAll<HTMLElement>('a[href],button:not(:disabled),input:not(:disabled),textarea')].filter((x) => x.offsetParent !== null)
      const a = f[0], z = f[f.length - 1]
      if (e.shiftKey && document.activeElement === a) { e.preventDefault(); z.focus() } else if (!e.shiftKey && document.activeElement === z) { e.preventDefault(); a.focus() }
    }
    document.addEventListener('keydown', key)
    return () => { document.removeEventListener('keydown', key); document.documentElement.style.overflow = ''; document.body.style.paddingRight = ''; if (back.current?.isConnected) back.current.focus({ preventScroll: true }) }
  }, [open])
  return (
    <div className={`drawer ${className}${open ? ' is-open' : ''}`} inert={!open}>
      <div className="scrim" onClick={close} />
      <aside ref={el} role="dialog" aria-modal="true" aria-label={title}>
        <header><h2>{title}</h2><button type="button" className="x" data-close onClick={close} aria-label="Cerrar"><Icon name="close" /></button></header>
        <div className="body">{children}</div>
        {foot && <footer>{foot}</footer>}
      </aside>
    </div>
  )
}
export function Qty({ value, onChange, min = 0, what }: { value: number; onChange: (n: number) => void; min?: number; what: string }) {
  return (
    <div className="qty" role="group" aria-label={`Cantidad de ${what}`}>
      <button type="button" onClick={() => onChange(value - 1)} disabled={value <= min} aria-label="Quitar una"><Icon name="minus" size={18} /></button>
      <output aria-live="polite">{value}</output>
      <button type="button" onClick={() => onChange(value + 1)} disabled={value >= 20} aria-label="Añadir una"><Icon name="plus" size={18} /></button>
    </div>
  )
}
