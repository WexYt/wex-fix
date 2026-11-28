# WEX FIX — app del taller (v1.0)

Una sola app para todo el taller: entrada de cliente, diagnóstico paso a paso,
precios, inventario SRJTEK (318 pantallas), entregas, herramientas, stickers y garantía, y guías.

## Cómo abrirla
- **En el cel / compu con internet:** súbela a GitHub Pages (como MolForge Pro) y
  ábrela desde el navegador. En Chrome (Android) → menú → "Instalar app" /
  "Añadir a pantalla principal": queda como app, sin entrar al chat.
- **Sin internet:** una vez abierta una vez, el service worker la deja cacheada
  y sigue funcionando offline. También hay un archivo único de respaldo en
  `~/workspace/your_files/wex-fix-app/wex-fix.html` (ábrelo directo, sin servidor).

## Datos
- Todo se guarda en el navegador de cada dispositivo (localStorage):
  `taller-precios-entregas-v1`, `taller-inventario-srjtek-v1`, `wexfix-herramientas-v1`.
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
- No publicar todavía en GitHub: proyecto listo para subir.
