# ZUPI Horizon 0.8 · Costa de Ámbar

Primera región con conducción individual y salas privadas online desde el catálogo de ZUPI. El proyecto aún necesita más trabajo para alcanzar el realismo y el rendimiento de la propuesta completa.

## Luz del Cierzo · 0.8

Para ver el encuadre cercano, elige la primera cámara exterior con 60° de campo de visión. En Ajustes selecciona Sol del valle y en Eventos, Bajada del Cierzo. La pintura naranja se aplica a nuevas partidas del Vela GT. Se respetan los colores almacenados.

La cámara se separa al acelerar y en pantallas estrechas. La iluminación sigue el reloj, con reflejos del sol en el firme y variaciones de rugosidad. Los árboles lejanos se agrupan por zonas. Se mantiene la colisión de los árboles de los sectores cercanos. Las copas lejanas y los matojos son elementos visuales y usan planos texturizados. La mayor densidad puede aumentar el coste de renderizado.

La guía azul en carretera sigue las muestras del GPS o los controles de la carrera activa. Se oculta al alejarse del recorrido y se desactiva en Ajustes. El desenfoque lateral es un filtro radial de pantalla que responde a la velocidad en las dos cámaras de seguimiento. Se puede desactivar y requiere el modo cinematográfico en calidad Media o superior.

## Ámbar Norte · 0.7

Bajada del Cierzo, Rally del Barranco y Gran Vuelta del Norte se pueden correr en solitario o por código. Las siete pruebas utilizan las mismas puertas en ambos modos. Por la ampliación de coordenadas, las salas de esta versión tienen un prefijo distinto. Todos los pilotos deben actualizar la página. Los datos del garaje y las marcas anteriores conservan sus identificadores.

El mapa dibuja las curvas de nivel a partir del terreno. La vegetación cercana se carga por sectores. En modo individual hay tres itinerarios de tráfico con dos sentidos. Los globos, los veleros y los molinos son elementos ambientales animados localmente. El tráfico no circula en las salas compartidas.

## Salas privadas

1. Abre Horizon desde el catálogo de ZUPI con internet y elige **Online → Crear sala privada**. Envía el código de seis caracteres únicamente a las personas con las que quieres jugar.
2. El invitado escribe el código en **Online**, pulsa **Unirme** y comunica las cuatro letras o cifras de su solicitud al anfitrión. Comprueba el identificador antes de pulsar **Aceptar**. El anfitrión puede rechazar solicitudes y expulsar pilotos.
3. Pulsa **Conducir** para explorar. Los demás pilotos se ven en el mundo y en el mapa. El anfitrión elige uno de los siete recorridos desde **Online → Iniciar carrera**. La cuenta atrás es común. El reloj sigue en marcha aunque abras el menú. Desde Online también se puede volver al paseo libre.
4. Si pierdes la conexión, solicita acceso otra vez cuando la sala esté en conducción libre. Si el anfitrión sale, la sesión termina para todos. Al salir se recupera el coche de la partida individual.

Las salas admiten hasta ocho pilotos incluido el anfitrión. Los coches remotos se interpolan, usan una malla simplificada y no chocan entre sí. Se oculta el tráfico local durante la sesión. No hay bots que ocupen las plazas. El anfitrión coordina el clima, los pasos por las puertas y los tiempos de la sala. El progreso individual queda separado. Al carecer de árbitro dedicado, los participantes podrían manipular posiciones. Por ello, las carreras de sala no otorgan premios, XP ni marcas personales.

La página de ZUPI proporciona la implementación de PeerJS al iframe del mismo origen. El cliente solo abre conexiones al crear una sala o solicitar acceso. WebRTC puede revelar la IP a otros participantes y a la infraestructura de conexión. Se transmiten identificadores temporales, modelo y color, movimiento, luces, tiempos, clima y estado de carrera. No se envían partidas guardadas, matrículas, nombres de cuenta, cámaras, micrófonos ni chat. Algunas redes pueden bloquear la señalización o el canal de datos. El archivo autónomo y la página del juego abierta sin el catálogo conservan el modo individual.

## Cómo probarlo

Desde esta carpeta, ejecuta `npm install`, `npm run build` y `npm test`. Para ejecutar el juego desde el catálogo, sirve la raíz del repositorio con un servidor HTTP y abre `play.html?play=zupi-horizon`. Para abrir únicamente el juego, usa `games/zupi-horizon/index.html`.

- `npm run portable` produce una copia autónoma en ZUPI-Horizon.html con fuentes, texturas, código y licencias integrados. Se puede abrir directamente con un navegador de escritorio compatible con WebGL 2. El almacenamiento en archivos locales depende del navegador. La copia descargada y la web tienen almacenes distintos.
- `npm run bake` vuelve a generar los cinco mapas WebP originales. Los recursos están incluidos en Git. No hace falta regenerarlos para jugar.
- `npm run build` genera bundle.js con Three.js y esbuild. El navegador no descarga dependencias de terceros.

## Controles

W o flecha arriba acelera. S o flecha abajo frena y después da marcha atrás. A y D giran. Espacio activa el freno de mano. C alterna entre seis cámaras, L enciende las luces y R recupera el coche. M abre el mapa. Esc abre la pausa. Q y E permiten cambiar de marcha en modo manual. El mando usa gatillos y joystick. Hay botones táctiles. El modo foto permite orbitar, acercarse y exportar una imagen PNG.

## Texturas de la versión 0.5

- La carretera usa un mapa de 1024 × 2048 y la tierra y la hierba usan 1024 × 1024 cada una. La superficie combina grietas, áridos, desgaste en las rodadas y grava en las cunetas. En el campo se mezclan dos escalas de vegetación y se introducen zonas secas y arena cerca de la costa. Se mantiene la carga por sectores.
- Bajo el pórtico del Festival Ámbar hay una línea a cuadros. Las posiciones numeradas y las marcas de goma se integran en el material de la calzada y reaccionan a la iluminación y la lluvia. Son señalización del recinto. Las pruebas siguen siendo contrarrelojes individuales.
- Se han renovado el atlas de árboles y hierbas, la corteza de las palmeras, las hojas y los paños de cristal de edificios y pabellones. Los troncos y copas de los árboles lejanos siguen usando planos cruzados.
- Los neumáticos del coche del jugador llevan surcos y relieve. La capa de reflejos de la vista exterior usa grano en la pintura y pequeñas gotas que alteran el reflejo de los cristales y la chapa. Se requiere Medio o superior con Reflejos del coche activado. Elige Lluvia y deja que se moje el coche. Las gotas son una textura adherida a las superficies, sin simulación de fluidos.
- El generador de texturas admite una lista opcional de mapas, por ejemplo `node bake.mjs grass earth road trees`. Los cinco archivos WebP suman menos de 2 MiB en disco. La memoria gráfica necesaria es mayor porque el navegador los descomprime y genera niveles de detalle. La descarga autónoma pesa unos 3 MB.
- Solo cambia la versión de Horizon en el archivo común del catálogo. La versión 0.5 conserva el formato y la clave de la partida anterior, sin modificar otros juegos.

## Cómo probar el cambio visual de la versión 0.4

1. Abre Ajustes, elige Medio o superior y activa Realismo cinematográfico. Deja los dos tipos de reflejo activos. El perfil Bajo evita estas vistas y el filtro de cine.
2. Pulsa Lluvia y vuelve al volante. El asfalto se moja gradualmente. Con el coche cerca del festival, observa las banderas sobre la calzada y las nubes en las ventanas. Prueba también Mediodía, Atardecer y Noche. Estos controles permiten cambiar la hora y el tiempo a voluntad. No hay un ciclo de 24 horas automático.
3. En Resolución dinámica puedes elegir una frecuencia objetivo de 30, 60, 120 o 144 FPS. Por defecto la escala es fija. El ajuste dinámico usa los tiempos de fotograma durante la conducción, reduce la resolución 3D en pasos de 5 o 10 puntos porcentuales hasta el 55 % y vuelve a subirla con cuatro ventanas estables. La escala máxima sirve de techo. El modo foto usa siempre el valor máximo configurado. Mostrar FPS indica también qué porcentaje se está usando al conducir con cine.
4. Si el rendimiento cae con lluvia, prueba a desactivar primero Reflejos en la lluvia. La conducción sobre mojado conserva su respuesta física. Luego puedes desactivar los reflejos de carrocería o las sombras de contacto de forma independiente.

### Renderizado

- El cielo combina nubes en movimiento, dispersión de la luz aproximada, sol, luna y estrellas. Cambian los tonos de las crestas montañosas y la niebla. El agua tiene oleaje animado y la lluvia usa trazos orientados en 3D. Las farolas del festival proyectan zonas de luz sobre el asfalto mediante una textura calculada a partir de sus posiciones.
- La pintura y el cristal reciben reflejos del escenario con una cámara cúbica que excluye el propio coche. Se reparte la captura en seis fotogramas durante la conducción. Puede haber desfase al circular rápido. La captura inicial en modo foto puede actualizar las seis caras a la vez. El habitáculo y el garaje tienen su tratamiento de iluminación propio.
- El asfalto combina grano, rugosidad, zonas de agua y una vista reflejada de la escena. El plano de reflexión sigue la pendiente bajo el coche y el efecto se atenúa a distancia y en cambios de rasante. No hay trazado de rayos. Los reflejos pueden perder precisión en pendientes pronunciadas.
- El filtro WebGL 2 usa profundidad para sombras de contacto y rayos solares, suavizado de contornos, nitidez adaptada al contraste, bloom opcional y ajuste de color. Usa un búfer HDR de media precisión cuando está disponible. La reconstrucción espacial solo usa la imagen actual. No incluye NVIDIA DLSS, IA ni generación de fotogramas. No altera la resolución del HUD ni la frecuencia de la simulación.
- Los ajustes ópticos se añaden a los datos locales de la versión 0.3 al leerlos. Se mantiene la misma clave de partida y el formato de exportación. La portada del catálogo se ha compuesto con una captura del juego bajo la lluvia. En el archivo compartido zupi.js solo cambia el identificador de versión de Horizon.

## Cambios de la versión 0.3

- El Festival Ámbar tiene un pórtico, tribunas, banderolas, farolas y palmeras. El paseo del puerto comparte la vegetación. Las palmeras usan dos niveles de detalle y se agrupan en instancias según la distancia al coche. La rasante de las carreteras se unifica en los cruces para mejorar el contacto con el suelo.
- El Vela GT lleva un dorsal y franjas que siguen la curva de la chapa, detalles de fibra de carbono, rejilla de panal, salidas de aire y un alerón desmontable. Se han añadido rotulación en los neumáticos y discos perforados. El Bruma R conserva su alerón fijo.
- La vista interior incluye costuras, levas decorativas, salpicadero, reloj del juego y mapa de navegación. La dirección y la ruta se actualizan con el vehículo y el destino del mapa. Una cámara posterior compartida alimenta el retrovisor central y recortes para los espejos laterales. El refresco se limita a unas diez veces por segundo como máximo. En Bajo se omite esta segunda vista para reducir la carga.
- El garaje tiene un espacio de exposición 3D con iluminación propia. Permite girar la cámara, cambiar de coche, comprar mejoras y ajustar acabados, vinilos, colores de carrocería, franjas, llantas, pinzas, alerón y matrícula de ocho caracteres. Al estar quieto, solo se vuelve a dibujar cuando un cambio afecta a la vista. Los ajustes se guardan por vehículo. La personalización visual no cambia las prestaciones.
- Se conserva la clave de guardado de las versiones anteriores. Para pasar de una descarga a otra, abre Piloto en la anterior, pulsa Exportar progreso y guarda el JSON. En la nueva descarga usa Piloto, Importar progreso y Combinar partidas. La importación se puede hacer fuera de una carrera. Se conservan los coches y descubrimientos de ambas partidas, el mejor tiempo, el nivel de mejora más alto, los mayores valores de distancia, saldo y experiencia y los ajustes del dispositivo. No se suman dos veces los premios. Si ya hay personalizaciones locales, tienen prioridad. Solo se usa para la partida individual local. Se guarda una copia anterior a la última importación en la clave terminada en `:before-import` cuando ya hay datos locales.
- Se actualiza la portada y la versión en el catálogo, sin cambiar el código del resto de los juegos.

## Cambios de la versión 0.2

- Se han modelado de nuevo la carrocería, aletas, pasos de rueda, paragolpes, parrilla, cristales, tomas laterales, ópticas, difusor y bajos. Las ruedas tienen perfil de neumático, llanta, disco y pinza. El cuadro del habitáculo muestra velocidad, marcha y régimen a partir de la simulación.
- El paisaje incluye dos cadenas montañosas con paralaje, cielo animado, niebla, cambio de hora y lluvia. La pintura utiliza una sonda ambiental generada de forma procedural. La luz y el agarre reaccionan al clima. Los reflejos son aproximados.
- Asfalto con desgaste, márgenes y balizas. El terreno y la vegetación cercana se cargan por sectores. Los árboles usan planos cruzados con transparencia recortada, sombra de contacto, viento y colisión de tronco. Las montañas lejanas son decorativas.
- La dirección ahora corresponde a las teclas. La simulación a 120 Hz muestrea el suelo bajo cada rueda, inclina la carrocería y limita el agarre lateral durante frenadas. Los frenos mantienen el coche quieto durante la cuenta atrás. El polvo, las salpicaduras y las marcas de derrape reutilizan instancias.
- Cámara exterior con encuadre más bajo y seguimiento de la pendiente. El menú de escritorio permite ver el vehículo. El perfil Bajo inicia con menos geometría de fondo y se crean únicamente los vehículos de tráfico necesarios. El posprocesado de bloom se reserva al activarlo.
- El catálogo sigue identificando Horizon como individual y ahora incluye las texturas en sus recursos. Los cambios al catálogo en esta revisión se limitan a la versión y a la lista de recursos de Horizon.

## Juego y datos

La región se extiende de −1700 a 1700 m en X y de −1810 a 690 m en Z. Hay once rutas conectadas y siete contrarrelojes personales, descubrimientos, XP, créditos virtuales, tres coches, pintura, acabados y mejoras de potencia, neumáticos y frenos. El tráfico sigue un carril y frena ante el jugador. El mapa calcula itinerarios mediante un grafo de carreteras.

El adaptador del catálogo monta el juego en un iframe y transmite las órdenes del mismo origen para pausa, reanudación y cierre. Se conserva la clave local `zupi:g:zupi-horizon:local-driver:v1` con copia de la versión anterior válida. El usuario puede exportar sus datos desde Piloto. Si se restringe el almacenamiento, el juego sigue funcionando sin poder persistir la partida. Borrar los datos locales elimina el progreso. Esta versión no añade servidores, cuentas ni migraciones de base de datos.

## Pruebas y límites

Las primeras 24 pruebas de Node comprueban aceleración y frenada, carreteras y rutas, compatibilidad del guardado y su respaldo, versiones futuras, índice espacial, dirección en los tres coches, bloqueo de salida, frenada por superficie, contacto de cuatro ruedas, impacto contra un obstáculo y restricciones de almacenamiento. También cubren migración, personalización por coche, importación y rasante de cruces. Las seis pruebas de óptica comprueban la carga de ajustes antiguos, la frecuencia de los reflejos, la restauración de la escena ante errores, el reparto de la captura cúbica y la reducción y recuperación de la escala dinámica.

Las tres pruebas de texturas comprueban la decodificación y el tamaño de los WebP, las capas de gotas y pintura, la señalización y el relieve del neumático.

En Chromium se probaron el cambio de coche, la importación de una partida de prueba con la estructura antigua, la personalización por vehículo, la carga en el catálogo, la copia autónoma, la aceleración, el cambio de pintura, la escritura del guardado aislado y el comienzo de la cuenta atrás. En la 0.5 se comparó la misma escena de la 0.4 con cámara exterior y de capó. Se revisó la pista en seco y con lluvia. Los cambios de clima, escala de imagen y cuenta atrás se probaron tanto en el archivo autónomo como en el catálogo local. Las capturas con avance controlado de fotogramas solo sirven para comparar el aspecto visual.

El navegador de pruebas utilizó SwiftShader por software. En calidad Baja a 800 × 450, el contador de la copia autónoma indicó 6 FPS en una muestra al comenzar a conducir en la 0.5. La escena inicial registró 139 054 triángulos. La muestra es corta y la renderización por software es demasiado lenta para evaluar la conducción normal. No se han medido FPS sostenidos con GPU física. La prueba vertical de la 0.3 a 390 × 844 muestra el diseño del garaje en una ventana de Chromium y no garantiza rendimiento en un móvil real.

En la 0.6 hay 28 pruebas de Node en total. Las cuatro nuevas comprueban códigos y datos de sesión, puntuación de los cuatro recorridos, límite de ocho plazas, salida, expulsión y control de rondas. Para la prueba de integración se abrieron dos procesos independientes de Chromium en el catálogo local con señalización y STUN locales de prueba. Se verificaron la solicitud y aceptación, la transmisión de movimiento por WebRTC, la visualización del segundo coche, la salida de carrera y la restauración de ambos jugadores. La prueba utilizó avance de fotogramas controlado para limitar el coste de SwiftShader. No mide la latencia o la velocidad de una partida entre redes distintas.

## Pendiente para futuras versiones

1. Probar rendimiento sostenido en GPU de escritorio y móviles, consumo, entrada táctil y mandos físicos. Validar todas las carreras completas y más casos de colisión, recuperación, compra y recarga.
2. Mejorar los detalles de ciudad y costa, la vegetación cercana, tráfico, ángulos independientes de retrovisores, precisión de reflejos en pendientes y al girar, interiores y variedad de carrocerías. Los tres vehículos comparten una base de malla. Los árboles no tienen ramas tridimensionales completas.
3. Profundizar en la simulación física de suspensión, diferencial y neumáticos. Las asistencias son simplificadas. Ampliar circuitos, IA, eventos y modos. La región cubre 8,5 km². Queda ampliar la flota.
4. Implementar almacenamiento autenticado por usuario, independiente de la partida local.
5. Probar ocho dispositivos simultáneos y conexiones entre distintas redes. Añadir salas públicas, reconexión de sesión automática y un servidor dedicado para validar progreso, recompensas y clasificaciones globales.

Los modelos y texturas procedurales son originales de este proyecto. Las licencias de Three.js y Archivo se encuentran en licenses.
