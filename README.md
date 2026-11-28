# WEX FIX — app del taller (v1.1)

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
- Herramientas: plantilla de 20, todas "Por confirmar", precios aproximados
  por verificar, con dibujos digitales SVG (sin fotos).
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
