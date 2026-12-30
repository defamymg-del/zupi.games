import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// Rutas relativas: el resultado funciona en cualquier carpeta o subdominio.
export default defineConfig({
  base: './',
  plugins: [react()],
  build: { target: 'es2022', assetsInlineLimit: 0, chunkSizeWarningLimit: 1200 },
})
