# PIZZA MANIA

Web interactiva de una pizzería: seis pizzas a pantalla completa que cambian con una única transición continua, carta, personalización, carrito y contacto.

React, TypeScript, Vite, GSAP (Draggable, ScrollTrigger, CustomEase) y Three.js.

## Ponerla en marcha

```bash
npm install
npm run dev       # desarrollo
npm run build     # genera dist/
npm run preview   # sirve dist/
npm test          # pruebas en navegador (necesita build y Playwright)
```

`dist/` ya está compilada y usa rutas relativas: se puede subir a cualquier carpeta. Hay que servirla por HTTP; abrir el archivo con doble clic no funciona.

## Cómo está hecha

- `src/stage/carousel.ts`: un número continuo, `pos`. La parte decimal es el progreso de la transición. Botones, rueda, teclado, miniaturas y arrastre solo mueven ese número, por eso nada se apila ni se reinicia.
- `src/stage/Stage.ts`: dibuja el escenario WebGL como función de `pos`: fondo, letras, pizzas, sombras, ingredientes y luz.
- `src/stage/shaders.ts`: ola de color, iluminación con mapa de normales y desenfoque de movimiento.
- `src/stage/engine.ts`: une carrusel, escenario, textos y entrada. Si no hay WebGL usa transformaciones CSS.
- `src/data/pizzas.ts`: nombres, textos, precios, colores, tamaños y extras.
- `src/store/cart.ts`: carrito guardado en `localStorage`.

## Antes de publicarla de verdad

- Cambia la dirección, el horario, el teléfono y el correo de muestra en `src/ui/Contact.tsx`.
- Los precios de los tamaños S y L y los extras son de muestra (`src/data/pizzas.ts`).
- No hay pago ni envío de pedidos: el carrito prepara un texto para copiar.

## Cambiar las fotos

Cada pizza usa cuatro archivos en `public/img/`: `<id>-2048.webp`, `<id>-1024.webp`, `<id>-256.webp` (cenital, fondo transparente, centrada, con la pizza ocupando el 90,8 % del ancho) y `<id>-n.webp` (mapa de normales de 1024 px; el canal azul es el brillo).

Texto base para generarlas con Higgsfield u otro generador, cambiando los ingredientes:

> Top-down 90° studio food photograph of a whole artisan pizza, [INGREDIENTES], blistered airy crust, melted cheese, crisp texture, soft key light from the upper left, perfectly circular and centered, entire pizza visible, plain light grey background, no plate, no props, no text, 2048×2048

Los créditos de las fotos actuales están en [CREDITS.md](CREDITS.md).
