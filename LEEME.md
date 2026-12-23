# Menú online ELINE (Español / English)

- `index.html` + `data.js` + `img/` → la página del menú. Súbelos tal cual a cualquier hosting estático (Vercel, Netlify, GitHub Pages).
- Para cambiar un precio o platillo edita solo `data.js` (cada texto va como `['español', 'english']`).
- Idioma: botón ES/EN arriba; detecta el idioma del teléfono y lo recuerda. También se puede forzar con `?lang=en` o `?lang=es`.
- Enlaces directos: `#alimentos`, `#bebidas`, `#ninos` (p. ej. `.../#bebidas`).
- QR: `python qr/generar_qr.py https://tu-dominio.com` genera `qr/qr-eline.png` y `qr/tarjeta-qr.png` (tarjeta de mesa 10×15 cm).
