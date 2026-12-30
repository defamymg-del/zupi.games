// Pruebas de interacción en navegador real. Requiere haber ejecutado `npm run build`
// y tener Playwright disponible (npm i -D playwright && npx playwright install chromium).
import { createRequire } from 'node:module'
import { fileURLToPath } from 'node:url'
import { preview } from 'vite'
const { chromium } = createRequire(import.meta.url)('playwright')

const PORT = 4199, URL_ = `http://127.0.0.1:${PORT}/?dpr=0.3`
const srv = await preview({ root: fileURLToPath(new URL('..', import.meta.url)), logLevel: 'error', preview: { port: PORT, strictPort: true, host: '127.0.0.1' } })
const wait = (ms) => new Promise((r) => setTimeout(r, ms))

const NAMES = ['CLASSICA', 'INFERNO', 'VERDE', 'GOLDEN', 'SMOKE', 'TRUFFLE']
const GPU = ['--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist']
const only = process.argv[2]
let pass = 0, fail = 0
const ok = (c, m, extra = '') => { if (c) pass++; else { fail++; console.log(`  FALLA  ${m} ${extra}`) } }
const near = (a, b, e, m) => ok(Math.abs(a - b) <= e, m, `(${a} frente a ${b})`)

async function open(browser, o = {}) {
  const ctx = await browser.newContext({ viewport: { width: 1200, height: 750 }, ...o })
  const p = await ctx.newPage(); p.errs = []
  p.on('pageerror', (e) => p.errs.push(e.message)); p.on('requestfailed', (r) => p.errs.push('red ' + r.url()))
  p.on('console', (m) => m.type() === 'error' && p.errs.push(m.text()))
  await p.goto(URL_); await p.waitForSelector('.hero.is-ready', { timeout: 20000 }); await p.waitForSelector('.pre', { state: 'detached', timeout: 20000 })
  return p
}
const live = (p) => p.locator('.hero [aria-live]').first().textContent().then((t) => (t ?? '').split(',')[0])
/** Espera a que el carrusel se detenga y devuelve la pizza asentada. */
const settle = async (p) => {
  await wait(90)
  for (let i = 0, n = 0; i < 200 && n < 3; i++) { n = (await p.getAttribute('.hero', 'data-state')) === 'rest' ? n + 1 : 0; await wait(30) }
  return live(p)
}
const shown = (p) => p.evaluate(() => [...document.querySelectorAll('.col-l [data-slide]')].filter((e) => getComputedStyle(e).visibility === 'visible').map((e) => e.querySelector('.s-name').textContent))
const price = (p) => p.locator('[data-price]').textContent().then((t) => Number(t.replace(',', '.')))
const drag = async (p, pts, pause = 16) => { await p.mouse.move(...pts[0]); await p.mouse.down(); for (const q of pts.slice(1)) { await p.mouse.move(q[0], q[1]); await wait(pause) } }

/** Gesto a ritmo de fotograma: el ratón de Playwright llega con demasiado retraso para medir velocidad. */
const flick = (p, xs, y = 420) => p.evaluate(async ([xs, y]) => {
  const el = document.querySelector('[data-surface]'), frame = () => new Promise(requestAnimationFrame)
  const send = (t, n, x) => t.dispatchEvent(new PointerEvent(n, { bubbles: true, cancelable: true, pointerId: 1, isPrimary: true, pointerType: 'mouse', button: 0, buttons: n === 'pointerup' ? 0 : 1, clientX: x, clientY: y }))
  send(el, 'pointerdown', xs[0]); for (const x of xs.slice(1)) { await frame(); send(document, 'pointermove', x) }
  await frame(); send(document, 'pointerup', xs[xs.length - 1])
}, [xs, y])

const T = {
  async botones(b) {
    const p = await open(b)
    ok((await settle(p)) === 'CLASSICA', 'empieza en CLASSICA')
    for (let i = 1; i <= 6; i++) { await p.getByLabel('Pizza siguiente').click(); ok((await settle(p)) === NAMES[i % 6], `siguiente → ${NAMES[i % 6]}`) }
    for (let i = 5; i >= 0; i--) { await p.getByLabel('Pizza anterior').click(); ok((await settle(p)) === NAMES[i], `anterior → ${NAMES[i]}`); ok((await shown(p)).join() === NAMES[i], 'un solo texto visible') }
    ok(!p.errs.length, 'sin errores', p.errs.join(' | '))
  },
  async teclado_y_rafaga(b) {
    const p = await open(b)
    await p.keyboard.press('ArrowRight'); ok((await settle(p)) === 'INFERNO', 'flecha derecha')
    await p.keyboard.press('ArrowLeft'); ok((await settle(p)) === 'CLASSICA', 'flecha izquierda')
    await p.evaluate(() => { window.__j = 0; let l = null; const d = document.querySelector('[data-digits]'); const f = () => { const y = Number(/,([-\d.]+)%/.exec(d.style.transform)?.[1] ?? 0) / 12.5; if (l !== null) { let k = Math.abs(y - l); k = Math.min(k, Math.abs(6 - k)); window.__j = Math.max(window.__j, k) } l = y; requestAnimationFrame(f) }; f() })
    for (let i = 0; i < 12; i++) { await p.keyboard.press(i % 5 === 4 ? 'ArrowLeft' : 'ArrowRight'); await wait(45) }
    await settle(p); const s = await shown(p)
    ok(s.length === 1, 'tras una ráfaga queda una sola pizza', s.join()); ok(s[0] === (await live(p)), 'texto y estado coinciden')
    ok((await p.evaluate(() => window.__j)) < 0.75, 'sin saltos de posición entre fotogramas', String(await p.evaluate(() => window.__j)))
    ok(!p.errs.length, 'sin errores', p.errs.join(' | '))
  },
  async rueda(b) {
    const p = await open(b); await p.mouse.move(600, 400)
    const burst = (sign) => p.evaluate(async (sign) => { const el = document.querySelector('[data-surface]'); for (const d of [12, 40, 70, 60, 44, 30, 20, 12, 7, 4, 2]) { el.dispatchEvent(new WheelEvent('wheel', { bubbles: true, cancelable: true, deltaY: d * sign })); await new Promise(requestAnimationFrame) } }, sign)
    await burst(1); ok((await settle(p)) === 'INFERNO', 'un gesto con inercia avanza una', await live(p))
    await burst(1); ok((await settle(p)) === 'VERDE', 'segundo gesto', await live(p))
    await burst(-1); ok((await settle(p)) === 'INFERNO', 'gesto inverso', await live(p))
    await p.mouse.wheel(0, 100); ok((await settle(p)) === 'VERDE', 'rueda de ratón: un clic', await live(p))
    ok((await p.evaluate(() => scrollY)) === 0, 'la página no se mueve')
  },
  async arrastre(b) {
    const p = await open(b), y = 420
    await drag(p, [[700, y], [600, y], [500, y], [400, y], [340, y]]); await wait(120)
    const mid = await price(p); ok(mid > 12 && mid < 14.9, 'arrastrar adelanta la transición', String(mid))
    await p.mouse.move(520, y, { steps: 4 }); await wait(120); ok((await price(p)) < mid, 'y también la rebobina')
    await p.mouse.move(700, y, { steps: 4 }); await wait(500); near(await price(p), 11.9, 0.02, 'vuelve al punto de partida exacto')
    await p.mouse.up(); ok((await settle(p)) === 'CLASSICA', 'soltar en origen se queda')
    await drag(p, [[700, y], [660, y], [600, y], [540, y], [440, y], [300, y]]); await wait(150); await p.mouse.up(); ok((await settle(p)) === 'INFERNO', 'distancia suficiente avanza', await live(p))
    await drag(p, [[600, y], [590, y], [580, y]]); await wait(150); await p.mouse.up(); ok((await settle(p)) === 'INFERNO', 'arrastre corto y lento regresa', await live(p))
    await flick(p, [600, 570, 530, 490]); ok((await settle(p)) === 'VERDE', 'un tirón rápido y corto avanza', await live(p))
    await flick(p, [700, 600, 500, 420, 450, 490, 530]); ok((await settle(p)) === 'VERDE', 'un tirón de vuelta cancela', await live(p))
    await drag(p, [[400, y], [520, y], [660, y], [800, y]]); await wait(120); await p.mouse.up(); ok((await settle(p)) === 'INFERNO', 'hacia la derecha retrocede', await live(p))
    await p.keyboard.press('ArrowRight'); await wait(420)
    await drag(p, [[700, y], [712, y], [724, y]]); const s = await shown(p); ok(s.length >= 1, 'se puede agarrar en pleno vuelo'); await wait(100); await p.mouse.up(); await settle(p); ok((await shown(p)).length === 1, 'y se asienta')
    ok(!p.errs.length, 'sin errores', p.errs.join(' | '))
  },
  async miniaturas(b) {
    const p = await open(b)
    for (const i of [3, 1, 5, 2, 4, 0]) { await p.locator('.thumb').nth(i).click(); ok((await settle(p)) === NAMES[i], `miniatura → ${NAMES[i]}`, await live(p)) }
    await p.locator('.thumb').nth(3).click(); await wait(300); await p.locator('.thumb').nth(5).click(); ok((await settle(p)) === 'TRUFFLE', 'cambiar de idea a mitad', await live(p))
    await p.keyboard.press('ArrowRight'); ok((await settle(p)) === 'CLASSICA', 'el orden circular se conserva', await live(p))
  },
  async tactil(b) {
    const p = await open(b, { viewport: { width: 390, height: 844 }, hasTouch: true, isMobile: true, deviceScaleFactor: 2 })
    const c = await p.context().newCDPSession(p)
    const swipe = async (x0, y0, x1, y1) => { const at = (x, y) => [{ x, y }]; await c.send('Input.dispatchTouchEvent', { type: 'touchStart', touchPoints: at(x0, y0) }); for (let i = 1; i <= 8; i++) { await c.send('Input.dispatchTouchEvent', { type: 'touchMove', touchPoints: at(x0 + ((x1 - x0) * i) / 8, y0 + ((y1 - y0) * i) / 8) }); await wait(16) } await c.send('Input.dispatchTouchEvent', { type: 'touchEnd', touchPoints: [] }) }
    await swipe(320, 360, 90, 368); ok((await settle(p)) === 'INFERNO', 'deslizar a la izquierda avanza', await live(p))
    await swipe(80, 360, 310, 352); ok((await settle(p)) === 'CLASSICA', 'deslizar a la derecha retrocede', await live(p))
    await swipe(200, 600, 205, 200); await wait(700); ok((await p.evaluate(() => scrollY)) > 80, 'deslizar en vertical desplaza la página', String(await p.evaluate(() => scrollY))); ok((await live(p)) === 'CLASSICA', 'sin cambiar de pizza')
    ok((await p.evaluate(() => document.documentElement.scrollWidth <= innerWidth)), 'sin desplazamiento horizontal')
  },
  async carrito(b) {
    const p = await open(b), cart = p.locator('.cart')
    await p.locator('.col-r .size').nth(2).click(); await wait(1000); near(await price(p), 16.4, 0.01, 'tamaño L actualiza el precio')
    await p.locator('.col-r .size').nth(1).click(); await p.locator('.col-r .btn').click(); await p.locator('.col-r .btn').click()
    ok(await p.locator('.flyer').count() > 0, 'la pizza vuela al carrito')
    await p.locator('.col-r .link').click(); await wait(500)
    await p.keyboard.press('ArrowRight'); await wait(200); ok((await live(p)) === 'CLASSICA', 'con un panel abierto las flechas no mueven el carrusel')
    await p.locator('.custom .opts label').filter({ hasText: 'Albahaca' }).click(); await p.locator('.custom .opts label').filter({ hasText: 'Trufa' }).click(); await p.locator('.custom .size').nth(0).click(); await p.locator('.custom [aria-label="Añadir una"]').click(); await wait(600)
    ok((await p.locator('.custom .c-foot .btn .sr').textContent()) === '27,80 €'.replace(' ', '\u00a0') || (await p.locator('.custom .c-foot .btn .sr').textContent()).startsWith('27,80'), 'precio en vivo al personalizar', await p.locator('.custom .c-foot .btn').textContent())
    await p.locator('.custom .c-foot .btn').click(); await wait(1100)
    ok((await p.locator('.hero [data-count]').textContent()) === '4', 'contador del carrito')
    await p.locator('.hero [data-cart-button]').click(); await wait(500)
    const total = () => cart.locator('.total .sr').textContent(); ok((await total()).startsWith('51,60'), 'total', await total())
    ok((await cart.textContent()).includes('Sin albahaca, extra de trufa'), 'detalle de la personalización')
    await cart.locator('[aria-label="Añadir una"]').first().click(); ok((await total()).startsWith('63,50'), 'sumar cantidad', await total())
    await cart.locator('.line .link').nth(1).click(); await wait(500); ok((await total()).startsWith('35,70'), 'eliminar', await total())
    await cart.locator('.undo .link').click(); ok((await total()).startsWith('63,50'), 'deshacer', await total())
    await p.context().grantPermissions(['clipboard-read', 'clipboard-write']); await cart.locator('footer .btn').click(); await wait(150)
    ok((await p.evaluate(() => navigator.clipboard.readText())).includes('Total: 63,50 €'), 'copiar pedido')
    await p.keyboard.press('Tab'); ok(await p.evaluate(() => !!document.activeElement.closest('.cart')), 'el foco no sale del panel')
    await p.keyboard.press('Escape'); await wait(400); ok(await p.evaluate(() => document.querySelector('.cart').inert && document.activeElement.hasAttribute('data-cart-button')), 'Escape cierra y devuelve el foco')
    await p.reload(); await p.waitForSelector('.hero.is-ready'); ok((await p.locator('.hero [data-count]').textContent()) === '5', 'el carrito sobrevive a recargar')
    await p.evaluate(() => localStorage.setItem('pizza-mania:carrito:v1', '[{"pizza":"x"},{"pizza":"verde","size":"M","qty":-3},7,null]')); await p.reload(); await p.waitForSelector('.hero.is-ready')
    ok((await p.locator('.hero [data-count]').textContent()) === '1', 'datos guardados corruptos se limpian', await p.locator('.hero [data-count]').textContent()); ok(!p.errs.length, 'sin errores', p.errs.join(' | '))
  },
  async pantallas(b) {
    const p = await open(b)
    for (const [w, h] of [[320, 640], [360, 740], [390, 844], [430, 932], [768, 1024], [844, 390], [1024, 768], [1280, 720], [1440, 900], [1920, 1080], [2560, 1440]]) {
      await p.setViewportSize({ width: w, height: h }); await wait(260)
      const r = await p.evaluate(() => {
        const vis = (e) => { const b = e?.getBoundingClientRect(); return b && b.width && getComputedStyle(e).visibility !== 'hidden' ? b : null }
        const q = (s) => [...document.querySelectorAll(s)].filter((e) => vis(e) && getComputedStyle(e).display !== 'none')
        const boxes = q('.hero .btn, .hero .link, .hero .thumbs, .hero .price, .hero .arrows, .hero .sizes, .hero [data-line], .bar-cart, .bar-logo').map((e) => ({ n: e.className || e.dataset.line === '' ? (e.className || 'line:' + e.textContent.slice(0, 12)) : e.tagName, b: vis(e) }))
        const bad = []
        for (const { n, b } of boxes) if (b.left < -1 || b.right > innerWidth + 1 || b.top < -1 || b.bottom > document.querySelector('.hero').getBoundingClientRect().bottom + 1) bad.push('fuera:' + n)
        for (let i = 0; i < boxes.length; i++) for (let j = i + 1; j < boxes.length; j++) { const a = boxes[i].b, c = boxes[j].b, ox = Math.min(a.right, c.right) - Math.max(a.left, c.left), oy = Math.min(a.bottom, c.bottom) - Math.max(a.top, c.top); if (ox > 3 && oy > 3) bad.push(`${boxes[i].n}×${boxes[j].n}`) }
        return { bad, over: document.documentElement.scrollWidth - innerWidth }
      })
      ok(!r.bad.length, `${w}×${h} sin solapes`, r.bad.join(', ')); ok(r.over <= 0, `${w}×${h} sin desplazamiento horizontal`, String(r.over))
    }
  },
  async alternativas(b) {
    const p = await open(b, { reducedMotion: 'reduce' }); await p.keyboard.press('ArrowRight'); ok((await settle(p)) === 'INFERNO', 'movimiento reducido')
    const b2 = await chromium.launch({ args: ['--disable-gpu', '--disable-3d-apis'] }); const q = await open(b2); await q.keyboard.press('ArrowRight'); ok((await settle(q)) === 'INFERNO', 'sin WebGL sigue funcionando')
    ok(await q.evaluate(() => document.querySelector('.hero').hasAttribute('data-nogl') && [...document.querySelectorAll('[data-flat]')].filter((e) => getComputedStyle(e).visibility === 'visible').length === 1), 'sin WebGL se ve una pizza'); await b2.close()
  },
  async secciones(b) {
    const p = await open(b); await p.locator('.bar-nav a').nth(1).click(); await wait(1300); ok(await p.locator('.topbar.is-on').count() === 1, 'aparece la barra fija')
    ok(Math.abs(await p.evaluate(() => document.querySelector('#carta').getBoundingClientRect().top)) < 90, 'el menú lleva a la carta')
    await p.locator('.band').nth(2).locator('.btn').click(); await wait(1000); ok((await p.locator('.topbar [data-count]').textContent()) === '1', 'añadir desde la carta')
    await p.locator('#contacto .btn').click(); ok(await p.locator('.err').count() === 2, 'el formulario valida')
    await p.locator('.topbar .bar-logo').click(); await wait(1500); ok((await p.evaluate(() => scrollY)) < 3, 'el logo vuelve arriba')
  },
}

const names = Object.keys(T).filter((n) => !only || n.includes(only))
const run = async (n) => { const b = await chromium.launch({ args: GPU }); try { await T[n](b); console.log('ok ', n) } catch (e) { fail++; console.log('ERROR', n, e.message.split('\n').slice(0, 3).join(' ')) } finally { await b.close() } }
const queue = [...names]
await Promise.all([0, 1, 2].map(async () => { while (queue.length) await run(queue.shift()) }))
srv.httpServer.close()
console.log(`${pass} comprobaciones superadas, ${fail} fallidas`)
process.exit(fail ? 1 : 0)
