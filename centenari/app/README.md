# Grand Hotel Centenari, propuesta conceptual

Web independiente, sin relación con el hotel, Marriott International ni Autograph Collection. Lleva `noindex` y un aviso en el pie.

```
npm install
npm run dev            # desarrollo
npm test               # pruebas del buscador y de la cámara
npm run build          # publica en ../ (index.html y assets/)
npm run build:single   # un único HTML en dist-single/
```

- **Imágenes.** `fuentes/origen.json` dice de dónde sale cada foto del hotel. Los originales en alta (`fuentes/hd/`) no se guardan en el repositorio; con ellos en su sitio, `npm run images` regenera los WebP.
- **Entrada.** `src/assets/facade.json` guarda dónde está la puerta en la foto de la fachada y dónde se abre en la foto de cerca. `scripts/depth.py` dibuja los mapas de profundidad. `src/gl/camera.ts` es la cámara, compartida por el shader y la puerta.
- **Contenido.** Todo en `src/lib/data.ts`, en español e inglés. Solo datos con fuente; las fuentes están en `src/lib/credits.ts` y en la página de créditos.

Antes de publicarla hace falta permiso del hotel para usar sus fotografías y su marca.
