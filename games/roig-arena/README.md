# Roig Arena 3D

Maqueta interactiva del Roig Arena (València): eliges sector, eliges butaca y ves
el escenario desde ese punto antes de reservar. Three.js con shaders propios, sin
imágenes ni modelos externos.

**Es una demo no oficial.** Artista, fecha, precios, numeración de sectores y
disponibilidad son ficticios. No hay pagos ni se envía ningún dato.

## Uso

- `index.html`: la web. Necesita `bundle.js`, `style.css` y `archivo.woff2` al lado.
- `?demo`: recorrido automático con cursor simulado.
- `?sector=205`: entra directamente en un sector (`1` es la primera fila).

## Desarrollo

```
npm install
npm run build      # genera bundle.js
npm test           # geometría, grupos de butacas y visibilidad
npm run portable   # un único HTML autónomo
```

| Archivo | Contenido |
| --- | --- |
| `src/plan.js` | Planta, butacas, disponibilidad y cálculo de visibilidad (sin Three.js) |
| `src/bowl.js` | Graderío, butacas, público y montaje |
| `src/show.js` | Pantallas, haces, pirotecnia y cantante |
| `src/outside.js` | Fachada, cubierta, parque y ciudad |
| `src/director.js` | Cámara y transiciones |
| `src/post.js` | Desenfoque de movimiento y de primer plano, resplandor y revelado |

## Qué es real y qué no

Tomado de información publicada: unas 8.600 lamas cerámicas giradas entre 10° y 63°
con LED en cada una, piel de doble curvatura, ocho cerchas de cubierta de 123 m,
cinta LED perimetral y videomarcador central.

Aproximado: proporciones del graderío, número de filas, colores, entorno urbano y
Ciutat de les Arts. Las torres que tapan la vista en los sectores 204, 205, 210 y 211
pertenecen al montaje inventado del concierto, no al edificio.

La barra de visibilidad se calcula: lanza 150 rayos desde los ojos a la pantalla
central y cuenta los que chocan con torres y altavoces. No tiene en cuenta las
cabezas del público.
