import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import tailwind from "@tailwindcss/vite";
import { viteSingleFile } from "vite-plugin-singlefile";
import { fileURLToPath } from "node:url";

const at = (p: string) => fileURLToPath(new URL(p, import.meta.url));

export default defineConfig(({ mode }) => {
  const single = mode === "single";
  return {
    base: "./",
    plugins: [react(), tailwind(), ...(single ? [viteSingleFile()] : [])],
    resolve: { alias: { "@img": at(single ? "./src/assets/img-s" : "./src/assets/img"), "@": at("./src") } },
    build: {
      outDir: single ? "dist-single" : "..",
      emptyOutDir: single,
      target: "es2022",
      chunkSizeWarningLimit: 900,
      ...(single ? { assetsInlineLimit: 1e8 } : { assetsInlineLimit: 2048 }),
    },
    test: { environment: "node" },
  };
});
