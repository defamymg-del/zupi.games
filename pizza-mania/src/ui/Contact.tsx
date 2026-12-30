import { useState, type FormEvent } from 'react'
import { CREDITS, commons } from '../data/credits'

// Datos de muestra: sustitúyelos por los reales antes de publicar.
const MAIL = 'hola@pizzamania.example'

export function Contact() {
  const [err, setErr] = useState<Record<string, string>>({}), [sent, setSent] = useState('')
  const submit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    const f = new FormData(e.currentTarget), name = String(f.get('nombre')).trim(), text = String(f.get('mensaje')).trim(), er: Record<string, string> = {}
    if (!name) er.nombre = 'Escribe tu nombre.'
    if (text.length < 5) er.mensaje = 'Escribe tu mensaje.'
    setErr(er)
    if (Object.keys(er).length) { (e.currentTarget.elements.namedItem(Object.keys(er)[0]) as HTMLElement).focus(); return }
    setSent(`${text}\n\n${name}`)
    location.href = `mailto:${MAIL}?subject=${encodeURIComponent(`Mensaje de ${name}`)}&body=${encodeURIComponent(`${text}\n\n${name}`)}`
  }
  return (
    <section id="contacto" className="contact" aria-labelledby="c-h">
      <h2 id="c-h">Ven a por ella</h2>
      <div className="c-grid">
        <dl>
          <div><dt>Dónde</dt><dd>Calle del Horno, 12<br />28000 Madrid</dd></div>
          <div><dt>Cuándo</dt><dd>De martes a domingo<br />13:00 a 16:00 y 20:00 a 00:00</dd></div>
          <div><dt>Teléfono</dt><dd>900 000 000</dd></div>
          <div><dt>Correo</dt><dd><a href={`mailto:${MAIL}`}>{MAIL}</a></dd></div>
          <p className="sample">Dirección, horario, teléfono y correo de muestra.</p>
        </dl>
        <form onSubmit={submit} noValidate>
          <label>Nombre<input name="nombre" autoComplete="name" aria-invalid={!!err.nombre} aria-describedby={err.nombre ? 'e-n' : undefined} /></label>
          {err.nombre && <p className="err" id="e-n">{err.nombre}</p>}
          <label>Mensaje<textarea name="mensaje" rows={4} aria-invalid={!!err.mensaje} aria-describedby={err.mensaje ? 'e-m' : undefined} /></label>
          {err.mensaje && <p className="err" id="e-m">{err.mensaje}</p>}
          <button type="submit" className="btn">Escribir correo</button>
          <p className="note" role="status">{sent ? `Se abre tu aplicación de correo con el mensaje listo. Si no se abre, escribe a ${MAIL}.` : 'Se abrirá tu aplicación de correo con el mensaje escrito.'}</p>
        </form>
      </div>
    </section>
  )
}

export function Footer() {
  return (
    <footer className="foot">
      <p>PIZZA MANIA</p>
      <details>
        <summary>Créditos de las fotos</summary>
        <p>Fotos de Wikimedia Commons, recortadas, retocadas y combinadas. Los montajes se comparten con licencia CC BY-SA 4.0.</p>
        <ul>{CREDITS.map((c) => <li key={c.title}>{c.use}: <a href={commons(c.title)} target="_blank" rel="noreferrer">{c.title.replace(/\.\w+$/, '')}</a>, {c.author}, {c.license}</li>)}</ul>
      </details>
    </footer>
  )
}
