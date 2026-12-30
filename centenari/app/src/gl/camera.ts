/** Cámara de la escena de entrada. Matemática pura, compartida por el shader y por la puerta en el DOM. */
export type Cam = { c0: [number, number]; v: [number, number]; l: [number, number]; t: number; z: number };
export type Rect = { x: number; y: number; w: number; h: number };
const cl = (v: number, a: number, b: number) => Math.min(b, Math.max(a, v));

/** z = aumento de la fachada; con z = zMax la puerta queda centrada y cubre la pantalla. */
export function camera(vw: number, vh: number, ratio: number, center: number[], door: number[], z: number, zMax: number): Cam {
  const va = vw / vh, v: [number, number] = va > ratio ? [1, ratio / va] : [va / ratio, 1];
  const c0: [number, number] = [cl(center[0], v[0] / 2, 1 - v[0] / 2), cl(center[1], v[1] / 2, 1 - v[1] / 2)];
  // El encuadre gira hacia la puerta antes de llegar: sin el exponente, la puerta se quedaría siempre abajo.
  const t = 1 - 1 / z, k = (1 - z ** -1.5) / (1 - zMax ** -1.5);
  const l = [0, 1].map((i) => { const half = v[i] / z / 2; return cl((door[i] + door[i + 2] / 2 - c0[i]) * k, half - c0[i], 1 - half - c0[i]); }) as [number, number];
  return { c0, v, t, z, l };
}
/** Aumento con el que la puerta cubre todo el encuadre. */
export function zoomToCover(vw: number, vh: number, ratio: number, door: number[]) {
  const va = vw / vh, v = va > ratio ? [1, ratio / va] : [va / ratio, 1];
  return Math.max(v[0] / door[2], v[1] / door[3]) * 1.04;
}
/** Rectángulo de la foto (plano de fachada) en píxeles de pantalla. */
export function project(c: Cam, r: number[], vw: number, vh: number): Rect {
  const X = (u: number) => ((u - c.c0[0] - c.l[0]) * c.z / c.v[0] + 0.5) * vw, Y = (u: number) => ((u - c.c0[1] - c.l[1]) * c.z / c.v[1] + 0.5) * vh;
  const x = X(r[0]), y = Y(r[1]); return { x, y, w: X(r[0] + r[2]) - x, h: Y(r[1] + r[3]) - y };
}
/** Hueco de la puerta, medido en la foto de cerca, llevado a coordenadas de la fachada. */
export const nest = (box: number[], r: number[]) => [box[0] + r[0] * box[2], box[1] + r[1] * box[3], r[2] * box[2], r[3] * box[3]];
