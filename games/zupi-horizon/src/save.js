const KEY = 'zupi:g:zupi-horizon:local-driver:v1';
export function defaults() {
  return {
    v: 1,
    credits: 0,
    xp: 0,
    owned: ['vela'],
    selected: 'vela',
    paints: { vela: '#ff721b' },
    finish: 'metal',
    custom: {},
    upgrades: {},
    races: {},
    discovered: [],
    distance: 0,
    settings: {
      quality: 'medium',
      volume: 0.35,
      radio: 0.12,
      abs: true,
      traction: true,
      stability: true,
      manual: false,
      deadzone: 0.13,
      sensitivity: 1,
      hour: 17.2,
      cinematic: true,
      guidance: true,
      motionBlur: true,
      contactShadows: true,
      sunRays: true,
      renderScale: 1,
      adaptiveFps: '0',
      detailStrength: 0.6,
      reflections: true,
      wetReflections: true,
      weather: 'clear',
    },
  };
}
export function load(store) {
  try {
    store ??= localStorage;
    const d = JSON.parse(store.getItem(KEY));
    if (!d) return defaults();
    if (d.v !== 1) throw Error('version');
    return { ...defaults(), ...d, settings: { ...defaults().settings, ...d.settings } };
  } catch {
    return defaults();
  }
}
export function save(data, store) {
  try {
    store ??= localStorage;
    const old = store.getItem(KEY);
    if (old) {
      const d = JSON.parse(old);
      if (d.v !== 1) return false;
      store.setItem(KEY + ':backup', old);
    }
    store.setItem(KEY, JSON.stringify(data));
    return true;
  } catch {
    return false;
  }
}

// Import only known local progression fields. Never grant server rewards from a file.
// Preserve local customisations and combine best results without adding duplicate prizes.
export function mergeProgress(local, raw, carIds, eventIds, poiIds) {
  const src = JSON.parse(raw);
  const check = (v) => {
    if (!v) throw Error('Copia de Horizon no válida');
  };
  const amount = (n) => Number.isFinite(n) && n >= 0 && n <= Number.MAX_SAFE_INTEGER;
  const rgb = (x) => typeof x === 'string' && /^#[a-f0-9]{6}$/i.test(x);
  check(
    src?.v === 1 &&
      Array.isArray(src.owned) &&
      src.owned.includes('vela') &&
      src.owned.every((id) => carIds.includes(id)),
  );
  check(
    src.owned.includes(src.selected) &&
      Array.isArray(src.discovered) &&
      src.discovered.every((id) => poiIds.includes(id)),
  );
  check(amount(src.distance) && amount(src.credits) && amount(src.xp));
  check(src.paints && src.races && src.upgrades && ['metal', 'gloss', 'matte'].includes(src.finish));
  const out = JSON.parse(JSON.stringify(local));
  const fresh =
    !out.distance &&
    !out.xp &&
    !out.credits &&
    out.owned.length === 1 &&
    !Object.keys(out.custom).length &&
    out.paints.vela === defaults().paints.vela;
  if (fresh) {
    out.selected = src.selected;
    out.finish = src.finish;
  }
  for (const key of ['distance', 'credits', 'xp']) out[key] = Math.max(local[key], src[key]);
  for (const key of ['owned', 'discovered']) out[key] = [...new Set([...local[key], ...src[key]])];
  for (const id of src.owned) {
    const u = src.upgrades[id];
    if (u) {
      out.upgrades[id] ??= {};
      for (const k of ['engine', 'tires', 'brakes']) {
        const v = u[k] ?? 0;
        check(Number.isInteger(v) && v >= 0 && v <= 3);
        out.upgrades[id][k] = Math.max(out.upgrades[id][k] ?? 0, v);
      }
    }
    if (src.paints[id] !== undefined) {
      check(rgb(src.paints[id]));
      if (fresh || !out.paints[id]) out.paints[id] = src.paints[id];
    }
    const style = src.custom?.[id];
    if (style) {
      const parts = {};
      if (style.finish !== undefined) {
        check(['metal', 'gloss', 'matte'].includes(style.finish));
        parts.finish = style.finish;
      }
      for (const key of ['stripe', 'rims', 'caliper'])
        if (style[key] !== undefined) {
          check(rgb(style[key]));
          parts[key] = style[key];
        }
      for (const key of ['wing', 'vinyl'])
        if (style[key] !== undefined) {
          check(typeof style[key] === 'boolean');
          parts[key] = style[key];
        }
      if (style.plate !== undefined) {
        check(typeof style.plate === 'string' && /^[A-Z0-9 -]{0,8}$/.test(style.plate));
        parts.plate = style.plate;
      }
      out.custom[id] = { ...parts, ...out.custom[id] };
    }
  }
  for (const id of eventIds) {
    const record = src.races[id];
    if (!record) continue;
    check(amount(record.best) && record.best > 0 && Number.isSafeInteger(record.count) && record.count > 0);
    out.races[id] = {
      best: Math.min(record.best, out.races[id]?.best ?? Infinity),
      count: Math.max(record.count, out.races[id]?.count ?? 0),
    };
  }
  return out;
}
export function restoreProgress(data, store) {
  try {
    store ??= localStorage;
    const old = store.getItem(KEY);
    if (old) {
      if (JSON.parse(old).v !== 1) return false;
      store.setItem(KEY + ':before-import', old);
    }
    return save(data, store);
  } catch {
    return false;
  }
}
