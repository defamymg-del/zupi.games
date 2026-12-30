// Borra solo los artefactos de compilaciones anteriores (../assets), nunca el código fuente.
import { rmSync } from "node:fs";
rmSync(new URL("../../assets", import.meta.url), { recursive: true, force: true });
