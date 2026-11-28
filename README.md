# WEX FIX — app del taller (v1.8)

Una sola app para todo el taller: entrada de cliente, diagnóstico paso a paso,
precios, inventario SRJTEK (318 pantallas), entregas, herramientas, stickers y garantía, y guías.

## Marca (v1.1)
- **WEX FIX — Reparación electrónica avanzada** · Jalpa de Méndez, Tabasco
- Colores del logo: negro (#111111), azul (#0b5ed7), blanco.
- WhatsApp del taller: **938 116 8388** · enlace: https://wa.me/message/NURRQPDPGK4JO1
  (botón verde de WhatsApp en el encabezado y en la sección QR).
- Logo circular, logo horizontal, póster de servicios y QR de WhatsApp en
  `assets/branding/`.
- Servicios del póster (en Inicio): Celulares — Pantallas, Marcos, Baterías,
  Centros de carga, Software. Computadoras & Más — Placas, Limpieza,
  Mantenimiento, Microsoldadura, Electrónica en general.
  "Mantenimiento y limpieza profesional".

## Cómo abrirla
- **En el cel / compu con internet:** https://wexyt.github.io/wex-fix/
  (GitHub Pages, repo público WexYt/wex-fix). En Chrome (Android) → menú →
  "Instalar app" / "Añadir a pantalla principal": queda como app, sin entrar al chat.
- **Sin internet:** una vez abierta una vez, el service worker la deja cacheada
  y sigue funcionando offline. También hay un archivo único de respaldo en
  `~/workspace/your_files/wex-fix-app/wex-fix.html` (ábrelo directo, sin servidor;
  lleva el logo y los QR incrustados).

## QR y etiquetas (v1.1)
- En Stickers y garantía → **QR y etiquetas**: QR de WhatsApp y QR de la app,
  más una etiqueta imprimible (logo + QR WhatsApp + teléfono + ubicación).
- Los QR se generaron en local con Python (`qrcode`): no se usó ninguna API
  externa. El QR de WhatsApp codifica el mismo enlace que Wex dio
  (https://wa.me/message/NURRQPDPGK4JO1); no es una copia píxel por píxel de
  su captura, pero abre el mismo chat. El QR de la app codifica
  https://wexyt.github.io/wex-fix/
- Archivos: `assets/branding/qr-whatsapp.png`, `assets/branding/qr-app.png`.

## Herramientas — cámara (v1.1)
- Botón **"Añadir con cámara"**: abre la cámara del teléfono
  (`<input type="file" accept="image/*" capture="environment">`).
- Flujo honesto: la app sola, sin internet, **no puede reconocer la foto**.
  La foto se muestra solo como referencia para identificar, con el texto de
  que hay que mandarla en el chat Herramientas WEX FIX para que Artemis diga
  qué herramienta es, sus especificaciones y para qué sirve, y haga el dibujo
  digital. La foto **nunca** queda como imagen de la herramienta: al añadirla,
  su imagen es siempre un dibujo digital SVG. La foto pendiente vive solo en
  memoria (no se sube ni se guarda en localStorage) y se puede descartar.
- El formulario de añadir tiene: nombre, para qué sirve, especificaciones
  (medida, tipo, marca si se sabe), tengo/falta, prioridad, precio aprox.

## Datos
- Todo se guarda en el navegador de cada dispositivo (localStorage):
  `taller-precios-entregas-v1`, `taller-inventario-srjtek-v1`,
  `wexfix-herramientas-v1`, `wexfix-guias-v1`.
- **localStorage NO se sincroniza solo entre dispositivos.** Para pasar los datos
  de un equipo a otro usa Inicio → Exportar respaldo (.json) → Importar en el
  otro dispositivo.
- Precios reales WEX FIX 2026. Venta de piezas = costo Mercado Libre × 1.45.
- Herramientas: 43 en total — 23 reales de Wex (multímetro Klein Tools
  MM400, juego de desarmadores Truper, 3 desarmadores Truper Phillips #000/#00/#1,
  2 cajas organizadoras transparentes, 2 memorias USB booteables para Windows,
  SSD Western Digital M.2 512GB, microSD ADATA 512GB, SSD Kingston SA400S37/240G
  240GB, disco duro externo / enclosure USB 3.0, imantador/desimantador para
  desarmadores, kit de apertura para celulares, programador CH341A Mini Programmer,
  adaptador 1.8V para CH341A, adaptadores y sockets SOP para CH341A, pinza de
  prueba SOP8 con cable, pulsera antiestática ESD, cautín Pretul 30W, pasta SILER,
  2 pelacables, estuche Phoenix Contact, crimpadora CRIMPFOX CENTRUS 6S,
  terminales/punteras y fusibles CM-SI-2AF) en "Tengo", y la plantilla de 20 típicas, todas "Por confirmar". Precios aproximados por verificar, con dibujos
  digitales SVG fieles (sin fotos). Sin precios inventados para las reales.
- Stickers y garantía: 5 ideas de sticker, papel de garantía (15 días en software),
  cláusulas SRJTEK y mensaje al proveedor.
- Guías: lista para ir agregando; referencia recomendada iFixit (solo enlaces).

## Archivos
- `index.html` + `assets/app.css`, `assets/app.js`, `assets/inventario.js`, `assets/diagnostico.js`
- `manifest.webmanifest`, `sw.js`, `favicon.svg`, `icon-192.png`, `icon-512.png`
- `assets/branding/`: logo-circular.jpg, logo-horizontal.jpg, servicios-poster.jpg,
  banner-qr-whatsapp.jpg, whatsapp-qr-screenshot.jpg, qr-whatsapp.png, qr-app.png
  (y versiones optimizadas *-256 / *-800 / *-900 para el archivo único)
- Repo público: https://github.com/WexYt/wex-fix · en vivo: https://wexyt.github.io/wex-fix/

## v1.2 — herramientas reales de Wex (28 nov 2026)
- Las 5 herramientas de sus fotos ya están como TENGO al inicio de Herramientas,
  con dibujo digital SVG fiel a cada una (multímetro naranja/negro con pantalla y
  selector, estuche Truper naranja con mango y puntas, 3 desarmadores naranja/negro,
  cajas transparentes con compartimentos, imantador/desimantador gris con hueco
  central y ranuras + / −).
- La pieza plástica gris ES un imantador / desimantador para desarmadores: Wex lo
  aclaró el 28 nov 2026. Ya no es "por confirmar": está en TENGO como
  "Imantador / desimantador para desarmadores", con su uso (imantar para agarrar
  los tornillitos, desimantar cuando no debe atraer).
- Si el navegador ya tenía guardada la plantilla vieja de 20, la app agrega arriba
  las 5 reales que falten, sin duplicar y sin borrar cambios del usuario.
- Especificaciones tomadas solo de las fotos (Klein MM400: V~, Hz, Ω, continuidad,
  diodo, capacitancia, °F, µA/mA, 10A, CAT III 600V MÁX; Truper: Torx T4–T15 /
  TS7–TS15, Phillips PH000–PH2, planos 0.7–3.5 mm, hex 0.7–3.0 mm, PZ00/PZ0/PZ1,
  más de 30 puntas). Sin precios inventados para estas 5.

## v1.2 (2da parte) — almacenamiento de Wex (28 nov 2026)
- 5 más como TENGO: USBs booteables x2 (capacidad no legible en la foto, no inventada),
  SSD Western Digital M.2 512GB (2022/04/21, Rev F.00, SPS L85364-001), microSD ADATA
  512GB microSDXC UHS-I A1 V10, SSD Kingston SA400S37/240G 240GB SATA 2.5"
  (serie 50026B7784870C78, DC +5.0V 1A) y disco duro externo / enclosure USB 3.0 negro
  con cable (marca no visible). Cada uno con su dibujo SVG fiel, especificaciones
  solo de la foto y "Se usa para".

## v1.3 — kit de apertura y programador BIOS (28 nov 2026)
- 5 más como TENGO: kit de apertura para celulares (2 spudgers azules, 3 púas
  azul/naranja, tarjetas ayake / Disassembly Tool Card / de colores, pinzas de
  plástico negras, cuchilla GB-5A "THE OPENING TOOL", navajas, extractor de SIM);
  programador CH341A Mini Programmer (USB-A, socket ZIF TFXTDOL PAT.NO.3507448,
  LEDs POWER/RUN, BIOS 25 SPI / EEPROM 24 I2C); adaptador 1.8V para CH341A (PCB
  verde, socket verde azulado TFXTDOL PAT.NO.3201339, para no quemar los chips de
  1.8V con 3.3V); adaptadores y sockets SOP para CH341A (SOP16-DIP8-300mil
  OTS-28-1.27-04, SOP8 200-209mil OTS-20-1.27-01, SOP8/16 150mil OTS-16-03,
  placas 25XXX y YFT-266 K78932b5); pinza de prueba SOP8 con cable de 8 hilos de
  colores para leer el BIOS sin desoldar. Cada uno con su dibujo SVG fiel,
  especificaciones solo de la foto y "Se usa para". Sin precios inventados.
- El merge por nombre agrega las 5 nuevas arriba de la lista guardada, sin
  duplicar y sin borrar cambios del usuario. El archivo único se regenera con
  build-single.py (reproduce el v1.2 byte a byte).

## v1.4 — soldadura, antiestática y Phoenix Contact (28 nov 2026)
- 8 más como TENGO: pulsera antiestática ESD (banda negra con velcro, placa
  amarilla, cable espiral negro, pinza cocodrilo, para descargar la estática
  antes de tocar placas/chips); cautín Pretul tipo lápiz 30W (mango negro con
  etiqueta amarilla, clavija de 2 patas, para soldar/desoldar componentes,
  cables, centros de carga y pines); pasta para soldar SILER (lata azul/blanca,
  flux para que la soldadura corra y pegue bien); 2 pelacables/cortadores negros
  para cable de red/coaxial (uno con cuchillas visibles); estuche Phoenix Contact
  negro con cierre, ribete verde azulado y ventanilla para tarjeta; crimpadora
  Phoenix Contact CRIMPFOX CENTRUS 6S (negra/verde azulado, Made in Sweden);
  terminales/punteras huecas para cable (bolsas azules y caja roja con punteras
  blancas, rojas, negras y azules); fusibles Phoenix Contact CM-SI-2AF, 10 pcs
  (Ord.No. 25 39 02 7, Ch.No. 3009428311, Date: 2021-03-11, Made in Germany,
  repuesto de fusible de 2A). Cada uno con su dibujo SVG fiel, especificaciones
  solo de la foto y "Se usa para". Sin precios inventados.
- El merge por nombre agrega las 8 nuevas arriba de la lista guardada, sin
  duplicar y sin borrar cambios del usuario. El archivo único se regenera con
  build-single.py.

## v1.5 — logo nuevo WEX FIX (28 nov 2026)
- Logo nuevo aprobado por Wex: círculo negro/azul, desarmador negro y cautín
  azul cruzados, "WEX FIX" grande y "Reparación electrónica avanzada" en azul.
- Geometría del círculo cuidada: el logo fuente mide 1600×1600 y su círculo
  mide 1004×1007 px centrado en (800, 652). El recorte del círculo es un
  cuadrado de 1088×1088 centrado en ese punto (40 px de margen blanco parejo),
  así el círculo queda centrado y redondo, sin achatar ni recortar. De ese
  recorte salen logo-circular.jpg (1024×1024), logo-circular-256.jpg,
  icon-192.png e icon-512.png — todos cuadrados, sin distorsión.
- El logo completo (círculo + texto) va en Inicio y en la etiqueta para
  imprimir, con ancho máximo de 420 px en Inicio para que el cuadrado no
  ocupe toda la pantalla. El logo circular anterior queda guardado como
  logo-circular-anterior.jpg y el horizontal anterior como
  logo-horizontal-anterior.jpg. Favicon rediseñado con el mismo círculo
  (anillo negro, arco azul arriba a la izquierda, herramientas cruzadas).
- Sin cambios de contenido: 24 servicios, 318 pantallas, 43 herramientas
  (23 Tengo + 20 Por confirmar), mismas claves de localStorage.

## v1.6 — encabezado legible en modo oscuro + Stickers visible (28 nov 2026)
- Bug de la captura de Wex (cel en modo oscuro): el encabezado usaba
  `background:var(--ink)` y en modo oscuro `--ink` es CLARO (#f0f4f8), así
  que la tarjeta se volvía clara con el texto blanco fijo encima: blanco
  sobre blanco, no se leía nada (título, eslogan, ubicación ni el badge
  V1.5). Arreglo: el encabezado, el hero de Inicio y la cabecera del
  volante usan ahora fondo negro fijo #111111 con texto claro fijo
  (título blanco, FIX azul #5b9dff, eslogan blanco, ubicación #c7d2de,
  badge azul #0b5ed7 con texto blanco). Regla: fondos oscuros con texto
  claro usan colores fijos, nunca variables que se invierten con el tema.
  También se aclaró el rojo de vencidos en modo oscuro (#f87171).
- Stickers y garantía "no aparecía": la pestaña sí existía y está completa
  (5 ideas de sticker, QR, etiqueta para imprimir, papel de garantía de
  15 días, cláusulas SRJTEK, mensaje a SRJTEK), pero la barra de pestañas
  era de scroll lateral y Stickers (7ª de 8) quedaba fuera de pantalla en
  el cel. Ahora en móvil las pestañas se parten en 2 filas y se ven las 8
  sin deslizar. Además hay una tarjeta en Inicio "🏷️ Stickers y garantía"
  con botón que salta directo a esa pestaña. El botón de imprimir de la
  pestaña decía "Imprimir esta sección" pero solo imprime la etiqueta:
  ahora dice "🖨️ Imprimir etiqueta".
- Sin cambios de contenido: 24 servicios, 318 pantallas, 43 herramientas
  (23 Tengo + 20 Por confirmar), logo nuevo v1.5, mismas claves.

## v1.8 — precios que se ven, logo con círculo perfecto y garantía primero (28 nov 2026)
- **Precios perdidos, causa encontrada:** dos causas. (1) El campo de precio era `type="number"`: los defaults con rango ("150–250", "200–300") y texto ("Sin costo", "+30", "+60") los **borra el navegador** al cargar, por eso se veían casillas vacías aunque el precio sí estaba en la lista. Ahora el campo es texto y los rangos/textos se ven. (2) Antes de v1.7 `STORAGE_KEY` no existía, así que lo que Wex editó en el teléfono nunca se guardó: eso no se puede recuperar, pero desde v1.7 persiste y el merge ahora rellena precios vacíos en todas las categorías (nunca pisa un precio ya editado). Placeholder "Según pieza" donde no hay precio fijo; ningún precio inventado (celulares según pieza/modelo).
- **Logo rehecho (círculo perfecto):** el logo de IA no era un círculo perfecto y la punta del cautín se salía por abajo ("esfera rara con una agujita"). Redibujado como SVG exacto (`assets/branding/logo-wexfix.svg`, símbolo `#logo-wexfix` en index.html, mismo contenido en `favicon.svg`): anillo r=176 y círculo interior r=112, herramientas recortadas al círculo interior r=104, puntas a 62 px del centro. Medido en el icono 512: círculo 451×451 px, centrado. Iconos 192/512 y JPG de logo regenerados con PIL (`render-logo.py`); el logo anterior queda en `logo-circular-anterior.jpg` / `logo-horizontal-anterior.jpg`.
- **Garantía primero y exacta:** el papel de garantía (ficha técnica) ahora es lo primero de la pestaña Stickers y garantía, tal como se imprime: campos (cliente, folio, equipo/modelo, falla, pieza instalada, fecha de entrega, fecha límite, válida hasta), qué cubre (software 15 días; pantallas/piezas defecto de fábrica), qué no cubre, si algo falla, IMPORTANTE (sticker roto o caja abierta anulan la garantía) y firmas. Botón propio "Imprimir papel de garantía"; la etiqueta tiene el suyo. La impresión ahora muestra solo la sección pedida (`printOnly('label'|'paper')`).
- **Nada cortado en el celular:** números de Inventario ($213,183.65 y $309,116.37) con tamaño responsivo que cabe en tarjetas de 2 columnas; filas de Precios con el nombre a todo lo ancho en móvil (ya no se parten palabras a la mitad); el enlace wa.me de la etiqueta va en su propia línea y se parte sin salirse.
- **Tipografía:** sin fuente monoespaciada en el texto de la app (la única "monospace" que queda es la pantallita del multímetro en su dibujo SVG, a propósito). La letra "pixel" de las capturas de Wex era la versión vieja en caché del teléfono (service worker anterior); el caché v1.8 fuerza la actualización al reabrir.
- Sin cambios de contenido: 24 servicios (precios byte a byte idénticos a v1.7), 318 pantallas, 43 herramientas (23 Tengo + 20 Por confirmar), mismas claves de localStorage. No publicado en GitHub (pendiente).

## v1.7 — compañera diaria + diseño y marketing pulidos (28 nov 2026)
- Visión de Wex: "más que una aplicación, es una herramienta súper útil, que
  sea parte de mí". La abre cada mañana, registra cada cliente, diagnostica,
  cobra y entrega, todo en un solo lugar. El flujo diario es la prioridad:
  Inicio ya no es solo presentación, es su tablero de trabajo.
- **Hoy en el taller (Inicio, lo primero):** vencidas, para hoy, listas para
  recoger y total por cobrar, con la lista de los 5 equipos urgentes
  (vencida / hoy / listo) y botón a Entregas. Se actualiza solo con cada
  cambio de entregas.
- **Acciones rápidas:** 5 botones grandes — Nueva entrada (baja al formulario
  y enfoca Cliente), Diagnosticar, Precios, Entregas, Stickers y garantía.
- **Entrada de cliente simplificada:** solo lo esencial visible (cliente,
  WhatsApp, equipo, falla, servicio, fecha prometida — ya viene en hoy —,
  total, anticipo); "Desde cuándo / se cayó o se mojó / tipo / notas" queda
  plegado en "Más detalles (opcional)". Tipo por defecto: Reparación. Al
  guardar, la fecha vuelve a hoy. Botón "Diagnosticar esta falla" junto al
  de guardar.
- **Diagnóstico → precio → entrega:** en Diagnóstico hay botones "Ver precio
  de la reparación" y "Registrar en Entregas". En cada entrega, botón
  "🏷️ Sellar con garantía" que salta a Stickers y garantía en un toque. Los
  atajos ahora usan un listener delegado, así funcionan también en botones
  creados después (entregas, diagnóstico).
- **Corrección de persistencia (bug real):** `STORAGE_KEY` nunca estaba
  definido en app.js — `loadData()` y `saveData()` caían en su try/catch y
  precios y entregas NO se guardaban entre recargas. Ahora es
  `var STORAGE_KEY="taller-precios-entregas-v1"` (la misma clave documentada,
  sin cambiar claves ni migrar nada). Verificado con prueba de ida y vuelta
  en Node (guardar → recargar → el precio editado sigue ahí).
- **Tipografía (capturas 14:36-14:37):** el CSS pedía Archivo, Inter e
  IBM Plex Mono, fuentes que nunca se cargan (app 100% offline, sin Google
  Fonts) y el navegador caía a sustitutos monoespaciados. Ahora todo usa la
  pila del sistema, cuerpo 16px con interlineado 1.6, títulos con jerarquía
  clara, números tabulares, y sin texto cortado: `overflow-wrap:anywhere` en
  textos largos (el enlace wa.me/message/NURRQPDPGK4JO1 ya no se sale de la
  etiqueta), `min-width:0` en hijos de flex/grid y más padding en tarjetas.
  Encabezado negro fijo #111111 intacto, verificado legible en modo oscuro.
- **Marketing (solo hechos reales, nada inventado):** hero "Tu celular y tu
  compu, reparados hoy" con CTA grande de WhatsApp; "Cómo trabajamos" en 4
  pasos (su flujo real); "Qué reparamos" con sus servicios del póster;
  Paquete Full $550 Reforma / $650 Jalpa centro con visita; distintivos de
  confianza (garantía 15 días en software, sticker intacto = garantía válida,
  servicio a domicilio, 318 piezas en inventario). Sin reseñas, conteos ni
  promesas inventadas.
- Texto viejo corregido: la intro de Herramientas decía "10 herramientas
  reales" (era de v1.2); ahora dice 23 reales, como corresponde. README
  también actualizado (43 herramientas: 23 Tengo + 20 Por confirmar).
- Sin cambios de contenido: 24 servicios (ningún precio tocado), 318
  pantallas, 43 herramientas (23 Tengo + 20 Por confirmar), logo v1.5,
  mismas claves de localStorage. No publicado en GitHub (pendiente).
