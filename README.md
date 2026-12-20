# Taller de Mundos

Escaparate estático de escenografía artesanal para wargames, juegos de mesa y dioramas. HTML + CSS + JavaScript (módulos ES6), sin build ni dependencias. Se publica en GitHub Pages. No procesa pagos: cada pieza enlaza a su anuncio en Wallapop o Vinted.

- Piezas: `src/data/products.js` (única fuente de datos; las entradas "Ejemplo" son de demostración).
- Marca, perfiles y datos del titular: `src/data/site.config.js`.
- Textos legales y de ayuda: `src/data/info-pages.js` (orientativos; revisar con un profesional).
- Categorías: carpetas `edificios/`, `zonas-rocosas/`, `rios/`, `marismas/`, `colinas/` (URL limpia).
- Probar en local: `python3 -m http.server` y abrir http://localhost:8000
- Estado y pendientes: `docs/ESTADO.md`. SEO: `docs/SEO.md`.
- Calculadora interna de precios: `herramientas/calculadora.html` (no enlazada; datos solo en tu navegador).
