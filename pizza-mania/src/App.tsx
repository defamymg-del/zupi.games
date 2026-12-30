import { useEffect, useState } from 'react'
import { Cart } from './ui/Cart'
import { Contact, Footer } from './ui/Contact'
import { Customizer } from './ui/Customizer'
import { CartButton, Hero } from './ui/Hero'
import { Logo } from './ui/Icon'
import { Menu } from './ui/Menu'

/** Barra fija que aparece al dejar atrás el hero. */
function TopBar() {
  const [on, setOn] = useState(false)
  useEffect(() => {
    const io = new IntersectionObserver(([e]) => setOn(!e.isIntersecting && e.boundingClientRect.top < 0), { rootMargin: '-35% 0px 0px 0px' })
    io.observe(document.getElementById('inicio')!)
    return () => io.disconnect()
  }, [])
  return (
    <div className={`topbar${on ? ' is-on' : ''}`} inert={!on}>
      <a href="#inicio" className="bar-logo" aria-label="Volver a las pizzas"><Logo /></a>
      <nav className="bar-nav" aria-label="Secciones"><a href="#inicio">Pizzas</a><a href="#carta">Carta</a><a href="#contacto">Contacto</a></nav>
      <CartButton />
    </div>
  )
}

export function App() {
  return (
    <>
      <main><Hero /><Menu /><Contact /></main>
      <Footer /><TopBar /><Cart /><Customizer />
    </>
  )
}
