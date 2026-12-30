const P = {
  left: 'M20 12H4.5M11 5.2 4.2 12l6.8 6.8', right: 'M4 12h15.5M13 5.2l6.8 6.8-6.8 6.8', down: 'M12 4v15.5M5.2 13l6.8 6.8 6.8-6.8',
  close: 'M5.5 5.5l13 13M18.5 5.5l-13 13', plus: 'M12 5v14M5 12h14', minus: 'M5 12h14', check: 'M4.8 12.6l4.7 4.7L19.4 7.2',
} as const
export function Icon({ name, size = 22 }: { name: keyof typeof P; size?: number }) {
  return <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="square" aria-hidden="true"><path d={P[name]} /></svg>
}
/** Caja de reparto: el carrito de una pizzería. */
export function BoxIcon() {
  return <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinejoin="round" aria-hidden="true"><path d="M3 10.2h18v9.3H3zM3 10.2 5.4 4h13.2L21 10.2M9.3 13.6h5.4" /></svg>
}
export function Logo() {
  return (
    <span className="logo">
      <svg viewBox="0 0 34 38" width="28" height="32" aria-hidden="true"><path d="M1.5 7.5C11 1.2 23 1.2 32.5 7.5L17 36.5Z" fill="currentColor" /><g data-on-ink fill="currentColor"><circle cx="12.4" cy="12.4" r="3" /><circle cx="21.6" cy="15.6" r="3" /><circle cx="16" cy="23.4" r="2.4" /></g></svg>
      <span className="logo-t">PIZZA<br />MANIA</span>
    </span>
  )
}
