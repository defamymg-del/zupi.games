import { COLUMNS, ZONES } from './plan.js';

const $ = (id) => document.getElementById(id);
export const euro = (n) => n + '\u00a0€';
export const seatNames = (seats) => (seats.length > 1 ? `Butacas ${seats[0].n}–${seats.at(-1).n}` : `Butaca ${seats[0].n}`);
export const rowName = (section, seats) => `Fila ${section.rows[seats[0].row].name}`;

// Precio con cifras que ruedan, como un contador mecánico.
function roll(el, value) {
  const text = String(value);
  el.setAttribute('aria-label', euro(value));
  if (el.children.length !== text.length) {
    el.innerHTML = [...text].map(() => `<span class="d" aria-hidden="true"><b>${[...'0123456789'].map((n) => `<i>${n}</i>`).join('')}</b></span>`).join('');
    void el.offsetWidth;
  }
  [...text].forEach((n, i) => {
    const b = el.children[i].firstChild;
    b.style.transitionDelay = i * 70 + 'ms';
    b.style.transform = `translateY(${-n * 10}%)`;
  });
}

export function verdict(section, view) {
  if (view.blocked > 0.25) return ['bad', 'Visión reducida', `Una torre del montaje tapa el ${Math.round(view.blocked * 100)} % de la pantalla.`];
  if (view.blocked > 0.11) return ['mid', 'Algo tapada', `El montaje tapa el ${Math.round(view.blocked * 100)} % de la pantalla.`];
  if (view.angle > 60) return ['mid', 'Vista muy lateral', 'La pantalla central se ve en escorzo.'];
  if (section.zone === 'floor') return ['ok', 'Nada por delante', 'Solo la valla te separa del escenario.'];
  return ['ok', 'Vista limpia', view.blocked > 0.02 ? `El montaje solo roza un ${Math.round(view.blocked * 100)} % de la pantalla.` : 'Ves la pantalla central completa.'];
}

export class UI {
  constructor(sections) {
    this.card = $('card');
    this.tip = $('tip');
    $('meter').innerHTML = Array.from({ length: COLUMNS }, (_, i) => `<i style="--k:${Math.abs((i + 0.5) / COLUMNS - 0.5) * 2}"></i>`).join('');
    const groups = [['floor', 'Pista'], [0, 'Grada baja'], [1, 'Grada alta']];
    $('sector').insertAdjacentHTML('beforeend', groups.map(([z, name]) =>
      `<optgroup label="${name}">${sections.filter((s) => s.zone === z).map((s) => `<option value="${s.id}">${s.label} · ${euro(s.price)}</option>`).join('')}</optgroup>`).join(''));
  }
  mode(name) {
    document.body.dataset.mode = name;
    for (const id of ['card', 'ticket']) $(id).inert = (id === 'card' ? 'seat' : 'ticket') !== name;
    this.hint(null);
  }
  hint(content, x = 0, y = 0) {
    const t = this.tip;
    if (!content) {
      t.classList.remove('on');
      return;
    }
    const { zone, over, title, price, note } = content;
    t.dataset.zone = zone;
    $('tip-over').textContent = over || '';
    $('tip-title').textContent = title;
    $('tip-price').textContent = price;
    $('tip-note').textContent = note || '';
    const w = t.offsetWidth, h = t.offsetHeight;
    const px = x + 24 + w > innerWidth - 10 ? x - w - 18 : x + 24;
    const py = y > innerHeight * 0.62 ? y - h - 14 : Math.max(70, y + 14);
    t.style.transform = `translate(${Math.max(10, px)}px,${py}px)`;
    t.classList.add('on');
  }
  seat(section, seats, view) {
    this.card.dataset.zone = section.zone;
    $('c-title').textContent = section.label;
    $('c-seat').textContent = `${section.zone === 'floor' && seats[0].row === 0 ? 'Pegado a la valla' : rowName(section, seats)} · ${seatNames(seats)}`;
    roll($('c-price'), section.price);
    [...$('meter').children].forEach((bar, i) => {
      bar.style.transitionDelay = i * 14 + 'ms';
      bar.classList.toggle('off', view.columns[i] < 0.5);
    });
    const [level, title, detail] = verdict(section, view);
    $('meter').setAttribute('aria-label', `Se ve el ${Math.round((1 - view.blocked) * 100)} % de la pantalla central`);
    $('c-verdict').dataset.level = level;
    $('c-verdict-title').textContent = title;
    $('c-detail').textContent = detail;
    $('c-dist').textContent = Math.round(view.distance) + ' m';
    $('buy').textContent = `Reservar ${seats.length} ${seats.length > 1 ? 'entradas' : 'entrada'}: ${euro(section.price * seats.length)}`;
    $('front').hidden = section.zone === 'floor';
    $('front').textContent = `Ver primera fila: ${euro(ZONES.floor.price)}`;
  }
  ticket(section, seats) {
    $('t-title').textContent = section.label;
    $('t-seat').textContent = `${rowName(section, seats)} · ${seatNames(seats)}`;
    $('t-total').textContent = euro(section.price * seats.length);
    $('t-count').textContent = '×' + seats.length;
    let s = section.id * 7411 + seats[0].row * 131 + seats[0].n * 17;
    const digits = Array.from({ length: 12 }, () => (s = (s * 48271 + 11) % 2147483647) % 10);
    $('t-code').textContent = digits.join('').replace(/(.{4})(?=.)/g, '$1 ');
    let x = 0, bars = '';
    for (const n of [...digits, ...digits]) {
      const w = 1 + (n % 4);
      bars += `<rect x="${x}" width="${w}" height="40"/>`;
      x += w + 1 + (n % 3);
    }
    $('t-bars').setAttribute('viewBox', `0 0 ${x - 1} 40`);
    $('t-bars').innerHTML = bars;
  }
}
