import gsap from 'gsap'
import { useEffect, useRef } from 'react'
import { Logo } from './Icon'

export function Preloader({ progress, phase, onExit }: { progress: number; phase: string; onExit: () => void }) {
  const el = useRef<HTMLDivElement>(null), num = useRef<HTMLSpanElement>(null), ring = useRef<SVGCircleElement>(null), s = useRef({ v: 0 })
  useEffect(() => {
    const t = gsap.to(s.current, {
      v: progress, duration: 0.5, ease: 'power2.out', overwrite: true,
      onUpdate: () => { if (num.current) num.current.textContent = String(Math.round(s.current.v * 100)); if (ring.current) ring.current.style.strokeDashoffset = String(1 - s.current.v) },
    })
    return () => { t.kill() }
  }, [progress])
  useEffect(() => {
    if (phase !== 'leaving') return
    const q = gsap.utils.selector(el.current)
    // La pizza del cargador cae girando y deja paso a la grande, que sube desde abajo.
    const tl = gsap.timeline({ delay: 0.25 })
      .to(q('.pre-ring'), { scale: 1.25, opacity: 0, duration: 0.35, ease: 'power2.out' }, 0)
      .to(q('.pre-txt'), { yPercent: -60, opacity: 0, duration: 0.3, ease: 'power2.out' }, 0)
      .to(q('.pre-pizza'), { y: () => innerHeight * 0.75, rotation: 300, duration: 0.7, ease: 'back.in(1.5)' }, 0.05)
      .add(onExit, 0.12)
    return () => { tl.kill() }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [phase])
  return (
    <div ref={el} className={`pre pre-${phase}`} role="status">
      <div className="pre-in">
        <div className="pre-disc">
          <svg className="pre-ring" viewBox="0 0 200 200" aria-hidden="true"><circle cx="100" cy="100" r="96" pathLength={1} className="t" /><circle ref={ring} cx="100" cy="100" r="96" pathLength={1} className="p" /></svg>
          <div className="pre-pizza"><img src="./img/classica-256.webp" alt="" width="256" height="256" /></div>
        </div>
        <div className="pre-txt"><Logo />{phase === 'error'
          ? <p>No se han podido cargar las imágenes. <button type="button" className="link" onClick={() => location.reload()}>Volver a intentarlo</button></p>
          : <p><span className="sr">Cargando </span><span ref={num}>0</span> %</p>}</div>
      </div>
    </div>
  )
}
