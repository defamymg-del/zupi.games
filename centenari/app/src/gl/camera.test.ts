import { describe, expect, it } from "vitest";
import { camera, nest, project, zoomToCover } from "./camera";
import cfg from "../assets/facade.json";
describe("cámara de entrada", () => {
  for (const [vw, vh, k] of [[1440, 900, "facade"], [390, 844, "facade-tall"], [820, 1180, "facade-tall"], [2560, 1080, "facade"]] as const) {
    const f = { ...cfg[k], door: nest(cfg[k].inset, cfg.opening) }, Z = zoomToCover(vw, vh, f.ratio, f.door);
    it(`${vw}x${vh}: al empezar no enseña bordes y al final la puerta cubre la pantalla`, () => {
      const a = project(camera(vw, vh, f.ratio, f.center, f.door, 1, Z), [0, 0, 1, 1], vw, vh);
      expect(a.x).toBeLessThanOrEqual(0.01); expect(a.y).toBeLessThanOrEqual(0.01); expect(a.x + a.w).toBeGreaterThanOrEqual(vw - 0.01); expect(a.y + a.h).toBeGreaterThanOrEqual(vh - 0.01);
      const b = project(camera(vw, vh, f.ratio, f.center, f.door, Z, Z), f.door, vw, vh);
      expect(b.x).toBeLessThanOrEqual(0); expect(b.x + b.w).toBeGreaterThanOrEqual(vw); expect(b.y).toBeLessThanOrEqual(0); expect(b.y + b.h).toBeGreaterThanOrEqual(vh);
    });
    it(`${vw}x${vh}: nunca se sale de la foto durante el recorrido`, () => {
      for (let z = 1; z < Z; z *= 1.15) { const a = project(camera(vw, vh, f.ratio, f.center, f.door, z, Z), [0, 0, 1, 1], vw, vh); expect(a.x).toBeLessThanOrEqual(0.01); expect(a.y + a.h).toBeGreaterThanOrEqual(vh - 0.01); }
    });
  }
});
