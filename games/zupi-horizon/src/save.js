const KEY = 'zupi:g:zupi-horizon:local-driver:v1';
export function defaults() {
  return {
    v: 1,
    credits: 0,
    xp: 0,
    owned: ['vela'],
    selected: 'vela',
    paints: { vela: '#e65735' },
    finish: 'metal',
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
      hour: 16,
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
