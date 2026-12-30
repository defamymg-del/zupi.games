(() => {
'use strict';
const S = MB.sabores, N = S.length, $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
const raiz = document.documentElement, vitrina = $('#vitrina'), lienzo = $('#lienzo'), capa = $('.capa');
const quieto = matchMedia('(prefers-reduced-motion: reduce)').matches, movil = Math.min(innerWidth, innerHeight) < 700;
const PASOS = N + 1; // portada -> N sabores -> final
const corto = s => s.corto || s.nombre;

/* ---------- contenido ---------- */
const crea = (t, c, x) => { const e = document.createElement(t); if (c) e.className = c; if (x != null) e.textContent = x; return e; };
const fichas = S.map((s, i) => { const a = crea('article', 'ficha'); a.append(crea('p', 'familia', MB.familias[s.familia]), crea('h2', 'oculto', s.nombre), crea('p', 'texto', s.texto));
  const d = crea('p', 'alergenos'); if (s.alergia) d.textContent = 'Relleno de praliné. Pregunta por los alérgenos en tu store.'; else { d.append(crea('b', '', 'Contiene '), s.contiene + '. ', crea('b', '', 'Trazas de '), s.trazas + '.'); } a.append(d); $('#fichas').append(a); return a; });
const tira = S.map((s, i) => { const b = crea('button', '', corto(s)); b.type = 'button'; b.addEventListener('click', () => ir(i + 1)); $('#tira').append(b); return b; });
const huecos = S.map((s, i) => { const b = crea('button', 'hueco'); b.type = 'button'; b.append(crea('i'), crea('span', '', corto(s))); b.addEventListener('click', () => ir(i + 1)); $('#todos').append(b); return b; });

/* ---------- posición: el scroll manda, sin secuestrarlo ---------- */
let paso = 1, s = 0, objetivo = 0, salto = null, cola = null, actual = -1, visible = true, escena = null, arrancado = false, entrada = 0;
const medirPaso = () => { paso = (vitrina.offsetHeight - $('.escena').offsetHeight) / PASOS; };
const leer = () => Math.min(PASOS, Math.max(0, (scrollY - vitrina.offsetTop) / paso));
const meseta = r => { // cada sabor descansa un rato en el centro antes de girar
  const k = Math.min(PASOS - 1, Math.floor(r)), f = r - k; let p = Math.min(1, Math.max(0, (f - .2) / .6)); return { a: k, b: k + 1, p: p * p * (3 - 2 * p) * .35 + p * .65 }; };
function ir(i) {
  if (!escena || quieto) { scrollTo({ top: vitrina.offsetTop + i * paso, behavior: 'instant' }); return; }
  if (salto) { cola = i; return; } // se termina el giro en marcha y se sigue desde ahí
  const m = meseta(s);
  if (m.p > 0 && m.p < 1) { const h = i > m.a ? 1 : 0, d = h ? m.b : m.a; salto = { a: m.a, b: m.b, de: m.p, hasta: h, t: 0, fin: d }; cola = d === i ? null : i; return; }
  const de = m.p ? m.b : m.a; if (i !== de) salto = { a: de, b: i, de: 0, hasta: 1, t: 0, fin: i };
}
function centrarTira(i) { const t = $('#tira'), b = tira[i]; if (!b) return; const ancho = t.parentElement.clientWidth, lim = Math.max(0, t.scrollWidth - ancho), x = Math.min(lim, Math.max(0, b.offsetLeft + b.offsetWidth / 2 - ancho / 2)); t.style.transform = `translate3d(${lim ? -x : 0}px,0,0)`; }
// la tinta cambia cuando el glaseado llega a cada altura: primero la cabecera, al final la ficha
let ficha = -2, cabecera = -1; const esClara = i => i === 0 || (i <= N && !!S[i - 1].clara);
function vestir({ a, b, p }) {
  const c = p < .36 ? a : b, f = p < .16 ? a : p > .8 ? b : -1; if (c !== cabecera) { cabecera = c; raiz.classList.toggle('clara', esClara(c)); }
  if (f !== ficha) { ficha = f; if (f >= 0) capa.classList.toggle('abajo-clara', esClara(f)); fichas.forEach((x, k) => x.classList.toggle('on', k === f - 1)); raiz.dataset.zona = f < 0 ? 'giro' : f === 0 ? 'portada' : f > N ? 'final' : 'sabor'; }
}
function marcar(i) {
  if (i === actual) return; actual = i;
  tira.forEach((b, k) => k === i - 1 ? b.setAttribute('aria-current', 'true') : b.removeAttribute('aria-current'));
  raiz.classList.toggle('sin-carril', i === 0 || i > N); centrarTira(i - 1);
  const c = i === 0 ? '#003F2F' : i > N ? '#F3EFE9' : S[i - 1].fondo; $('meta[name=theme-color]').content = c;
}
function medirHuecos() { if (!escena) return; const o = capa.getBoundingClientRect(); escena.huecos = huecos.map(b => { const r = b.firstChild.getBoundingClientRect(); return { x: r.left - o.left + r.width / 2, y: r.top - o.top + r.height / 2, l: Math.min(r.width * 1.12, r.height * 1.62) }; }); }

let ultimo = 0;
function cuadro(ahora) {
  requestAnimationFrame(cuadro); const dt = Math.min(.05, (ahora - ultimo) / 1000 || .016); ultimo = ahora; if (!visible || !arrancado || !escena || document.hidden) return;
  objetivo = leer(); let e;
  if (salto) {
    salto.t += dt / .95; if (salto.t >= 1) { scrollTo({ top: vitrina.offsetTop + salto.fin * paso, behavior: 'instant' }); s = objetivo = salto.fin; salto = null; e = meseta(s); if (cola !== null) { const i = cola; cola = null; ir(i); } }
    else { const k = salto.t < .5 ? 2 * salto.t * salto.t : 1 - 2 * (1 - salto.t) * (1 - salto.t); e = { a: salto.a, b: salto.b, p: salto.de + (salto.hasta - salto.de) * k }; } }
  else { s += (objetivo - s) * (quieto ? 1 : 1 - Math.exp(-dt * 11)); if (Math.abs(objetivo - s) < .0004) s = objetivo; e = meseta(s); if (quieto) e.p = e.p < .5 ? 0 : 1; }
  marcar(e.p < .5 ? e.a : e.b); vestir(e);
  if (escena) { for (const k of [0, 1]) escena.pSuave[k] += (escena.puntero[k] - escena.pSuave[k]) * (1 - Math.exp(-dt * 5)); e.quieto = quieto; escena.pintar(e, ahora / 1000); }
}

/* ---------- carga: todo antes de empezar, en una sola calidad ---------- */
const ruta = (d, f) => MB.ruta ? MB.ruta(d, f) : `img/${d}/${f}.webp`;
async function cargar() {
  const dir = movil ? 'movil' : 'alta', total = S.length * 2; let hecho = 0; const barra = $('#cortina i');
  const trae = async f => { const im = new Image(); im.src = ruta(dir, f); await im.decode(); barra.style.transform = `scaleX(${++hecho / total})`; return im; };
  const [imgs] = await Promise.all([Promise.all(S.map(async x => Promise.all([trae(x.id), trae(x.id + '_m')]))), document.fonts.load('900 100px Jost', 'Ñá')]);
  return imgs;
}
const respiro = () => new Promise(r => requestAnimationFrame(() => r()));
const precargar = () => setTimeout(() => $$('main img[loading]').forEach(i => { i.loading = 'eager'; }), 600); // las fotos de abajo, listas antes de llegar
function enPlano() { // sin WebGL2: la carta entera, quieta
  raiz.classList.remove('clara'); raiz.classList.add('plana', 'lista', 'sin-carril'); arrancado = true; medirPaso(); precargar();
  huecos.forEach((b, i) => { b.disabled = true; b.firstChild.style.backgroundImage = `url("${new URL(ruta('carta', S[i].id), document.baseURI)}")`; });
}
async function arrancar() {
  medirPaso();
  try {
    if (!Vitrina.disponible()) throw Error('sin WebGL2');
    const imgs = await cargar(); const v = new Vitrina(lienzo, imgs, movil); if (!v.preparar()) throw Error('sin contexto');
    for (let i = 0; i < N; i++) { v.subir(i); await respiro(); }
    escena = v; v.medir(true); medirHuecos(); v.calentar();
  } catch (e) { console.warn('Vitrina sin 3D:', e.message); escena = null; enPlano(); return; }
  s = objetivo = leer(); arrancado = true; marcar(Math.round(s)); vestir({ a: Math.round(s), b: Math.round(s), p: 0 }); await respiro(); await respiro(); raiz.classList.add('lista'); precargar(); $('#cortina').addEventListener('transitionend', e => e.currentTarget.remove());
}

let ancho = innerWidth, alto = innerHeight, tm = 0;
addEventListener('resize', () => { clearTimeout(tm); tm = setTimeout(() => { // la barra del móvil solo cambia el alto: se ignora
  if (innerWidth === ancho && (movil || innerHeight === alto)) return; const r = actual; ancho = innerWidth; alto = innerHeight; medirPaso(); if (escena) { escena.medir(); medirHuecos(); }
  if (visible && r > 0 && r < PASOS) scrollTo({ top: vitrina.offsetTop + r * paso, behavior: 'instant' }); centrarTira(actual - 1); }, 120); });
if (matchMedia('(hover:hover)').matches) addEventListener('pointermove', e => { if (escena) escena.puntero = [(e.clientX / innerWidth) * 2 - 1, (e.clientY / innerHeight) * 2 - 1]; }, { passive: true });
new IntersectionObserver(([e]) => { visible = e.isIntersecting; }).observe(vitrina);
new IntersectionObserver(([e]) => raiz.classList.toggle('fuera', !e.isIntersecting), { rootMargin: '-76px 0px 0px 0px' }).observe(vitrina);
$('#empezar').addEventListener('click', () => ir(1));
$$('a[href="#sabores"]').forEach(a => a.addEventListener('click', e => { e.preventDefault(); menu(false); if (visible) ir(N + 1); else scrollTo({ top: vitrina.offsetTop + PASOS * paso, behavior: 'instant' }); }));

/* ---------- menú y cajas ---------- */
const bm = $('#menu'), nav = $('#nav'); const menu = x => { bm.setAttribute('aria-expanded', x); nav.classList.toggle('abierto', x); raiz.classList.toggle('con-menu', x); };
bm.addEventListener('click', () => menu(bm.getAttribute('aria-expanded') !== 'true')); addEventListener('keydown', e => { if (e.key === 'Escape') menu(false); });
nav.addEventListener('click', e => { if (e.target.closest('a')) menu(false); });
const cajas = $$('.caja'); $$('#tipos button').forEach((b, i) => b.addEventListener('click', () => { $$('#tipos button').forEach(x => x.setAttribute('aria-pressed', x === b)); cajas.forEach((c, k) => c.classList.toggle('on', k === i)); }));

if ('scrollRestoration' in history) history.scrollRestoration = 'manual';
window.__mb = { get estado() { return { s, objetivo, salto, actual, arrancado, gl: !!escena }; }, ir, escena: () => escena, paso: () => paso };
arrancar(); requestAnimationFrame(cuadro);
})();
