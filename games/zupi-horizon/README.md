# ZUPI Horizon 0.2 · Costa de Ámbar

Versión jugable individual para revisión. La publicación del catálogo principal se mantiene separada de esta rama. El proyecto aún necesita más trabajo para alcanzar el realismo y el rendimiento de la propuesta completa.

## Cómo probarlo

Desde esta carpeta, ejecuta `npm install`, `npm run build` y `npm test`. Para ejecutar el juego desde el catálogo, sirve la raíz del repositorio con un servidor HTTP y abre `play.html?play=zupi-horizon`. Para abrir únicamente el juego, usa `games/zupi-horizon/index.html`.

- `npm run portable` produce una copia autónoma en ZUPI-Horizon.html con fuentes, texturas, código y licencias integrados. Se puede abrir directamente con un navegador de escritorio compatible con WebGL 2. El almacenamiento en archivos locales depende del navegador. La copia descargada y la web tienen almacenes distintos.
- `npm run bake` vuelve a generar los cinco mapas WebP originales. Los recursos están incluidos en Git. No hace falta regenerarlos para jugar.
- `npm run build` genera bundle.js con Three.js y esbuild. El navegador no descarga dependencias de terceros.

## Controles

W o flecha arriba acelera. S o flecha abajo frena y después da marcha atrás. A y D giran. Espacio activa el freno de mano. C alterna entre seis cámaras, L enciende las luces y R recupera el coche. M abre el mapa. Esc abre la pausa. Q y E permiten cambiar de marcha en modo manual. El mando usa gatillos y joystick. Hay botones táctiles. El modo foto permite orbitar, acercarse y exportar una imagen PNG.

## Cambios de esta revisión

- Se han modelado de nuevo la carrocería, aletas, pasos de rueda, paragolpes, parrilla, cristales, tomas laterales, ópticas, difusor y bajos. Las ruedas tienen perfil de neumático, llanta, disco y pinza. El cuadro del habitáculo muestra velocidad, marcha y régimen a partir de la simulación.
- El paisaje incluye dos cadenas montañosas con paralaje, cielo animado, niebla, cambio de hora y lluvia. La pintura utiliza una sonda ambiental generada de forma procedural. La luz y el agarre reaccionan al clima. Los reflejos son aproximados.
- Asfalto con desgaste, márgenes y balizas. El terreno y la vegetación cercana se cargan por sectores. Los árboles usan planos cruzados con transparencia recortada, sombra de contacto, viento y colisión de tronco. Las montañas lejanas son decorativas.
- La dirección ahora corresponde a las teclas. La simulación a 120 Hz muestrea el suelo bajo cada rueda, inclina la carrocería y limita el agarre lateral durante frenadas. Los frenos mantienen el coche quieto durante la cuenta atrás. El polvo, las salpicaduras y las marcas de derrape reutilizan instancias.
- Cámara exterior con encuadre más bajo y seguimiento de la pendiente. El menú de escritorio permite ver el vehículo. El perfil Bajo inicia con menos geometría de fondo y se crean únicamente los vehículos de tráfico necesarios. El posprocesado de bloom se reserva al activarlo.
- El catálogo sigue identificando Horizon como individual y ahora incluye las texturas en sus recursos. Los cambios al catálogo en esta revisión se limitan a la versión y a la lista de recursos de Horizon.

## Juego y datos

La primera región de 1,6 km por lado tiene límites jugables dentro del mapa. Hay cinco rutas conectadas y cuatro contrarrelojes personales, descubrimientos, XP, créditos virtuales, tres coches, pintura, acabados y mejoras de potencia, neumáticos y frenos. El tráfico sigue un carril y frena ante el jugador. El mapa calcula itinerarios mediante un grafo de carreteras.

El adaptador del catálogo monta el juego en un iframe y transmite las órdenes del mismo origen para pausa, reanudación y cierre. Se conserva la clave local `zupi:g:zupi-horizon:local-driver:v1` con copia de la versión anterior válida. El usuario puede exportar sus datos desde Piloto. Si se restringe el almacenamiento, el juego sigue funcionando sin poder persistir la partida. Borrar los datos locales elimina el progreso. Esta versión no añade servidores, cuentas ni migraciones de base de datos.

## Pruebas y límites

Las 11 pruebas de Node comprueban aceleración y frenada, carreteras y rutas, compatibilidad del guardado y su respaldo, versiones futuras, índice espacial, dirección en los tres coches, bloqueo de salida, frenada por superficie, contacto de cuatro ruedas, impacto contra un obstáculo y restricciones de almacenamiento.

En Chromium se probaron la carga en el catálogo, la copia autónoma, la aceleración, el cambio de pintura, la escritura del guardado aislado y el comienzo de la cuenta atrás. Se revisaron capturas desde el exterior, el habitáculo y el modo foto. Las capturas con avance controlado de fotogramas solo sirven para comparar el aspecto visual.

El navegador de pruebas utilizó SwiftShader por software. El contador al inicio de estas pruebas cortas indicó entre 1 y 2 FPS en calidad baja. Esa muestra incluye arranque y compilación y no mide rendimiento sostenido en tarjeta gráfica. Entre dos revisiones de la copia autónoma, la escena inicial en Bajo pasó de 147 980 a 107 380 triángulos. Es una medición de geometría, no una promesa de FPS.

## Pendiente antes de una publicación completa

1. Probar rendimiento sostenido en GPU de escritorio y móviles, consumo, entrada táctil y mandos físicos. Validar todas las carreras completas y más casos de colisión, recuperación, compra y recarga.
2. Mejorar los detalles de ciudad y costa, la vegetación cercana, tráfico, retrovisores, reflejos dinámicos, interiores y variedad de carrocerías. Los tres vehículos comparten una base de malla. Los árboles no tienen ramas tridimensionales completas.
3. Profundizar en la simulación física de suspensión, diferencial y neumáticos. Las asistencias son simplificadas. Ampliar circuitos, IA, eventos y modos. El mundo completo de 8 a 16 km² y la flota de más de 30 vehículos siguen pendientes.
4. Implementar recuperación desde los datos exportados y almacenamiento autenticado por usuario.
5. Conectar un servidor dedicado para salas, validación de recompensas, progreso y clasificaciones. Verificarlo con clientes independientes. No hay multijugador online ni clasificaciones globales en esta versión.

Los modelos y texturas procedurales son originales de este proyecto. Las licencias de Three.js y Archivo se encuentran en licenses.
