# Estado del proyecto

## Estado actual
Transformación de la web de ropa vintage a escenografía artesanal. Fase 1 (auditoría) y Fase 2 (identidad, estructura, categorías, limpieza) hechas. Fase 3 (fichas y datos definitivos) pendiente.

## Arquitectura confirmada
HTML/CSS/JS vanilla con módulos ES6, sin build ni tests, GitHub Pages en subcarpeta. Una página por `data-page` + `src/js/main.js`. Categorías en carpetas con `index.html` (`data-raiz="../"`: `ui.js` corrige los enlaces relativos creados por JS).

## Decisiones
- Nombre de marca: "Taller de Mundos" (elegido por la titular; comprobar disponibilidad). Logo (daga con "Caroa") provisional.
- URLs limpias por carpeta. Ficha: `pieza.html?id=<slug>`.
- Estados: disponible, bajo encargo (`encargo`), vendida. Plataformas: Wallapop y Vinted.
- Sin carrito, pagos, backend ni panel (restricción de esta fase).
- Repo con nombre antiguo ("RopaVintage"): renombrar al elegir dominio (cambia la URL).

## Implementado
Rediseño premium (paleta de materiales, tipografía propia alojada en `assets/fonts/`, portada editorial, láminas de pieza), calculadora interna de precios (`herramientas/calculadora.html`, noindex, datos solo en el navegador), portada nueva, menú, 5 categorías con texto SEO, catálogo con filtro, ficha (dimensiones, materiales, escala, estado), textos legales reescritos, validación de datos, 5 piezas de ejemplo con imagen provisional.

## Catálogo (26-12-2026)
5 piezas reales con fotos en `assets/img/`. Precio, medidas, materiales, escala, disponibilidad y enlaces sin confirmar (`disponibilidad: consultar`). Ruina de edificio añadida el 27-12-2026. Marismas: sin piezas (su imagen de categoría es la placa de la charca). Probado en local, no en la web publicada.

## Pendiente
- Datos de cada pieza en `products.js` y confirmar si las miniaturas se incluyen.
- Enlaces reales de Wallapop/Vinted/Instagram en `site.config.js`; datos del titular; textos legales revisados.
- Logo nuevo (lupa con tres losetas; favicon con castillo) e imagen para compartir `og-taller.png` aplicados. Regenerar solo si cambia el nombre. `og-caroa.png` y `logo-caroa.png` ya no se usan.
- Quitar `noindex` al lanzar y definir `SITE.dominio`; sitemap.

## Pruebas (Fase 2)
Hechas: `node --check` de todos los JS; 0 enlaces/rutas/imports rotos en los HTML y JS; validación de datos sin errores; búsqueda de restos de la tienda antigua.
Rediseño: revisado en navegador a 1280, 768 y 390 px sin errores de consola ni desbordes. No hecho: contraste de colores medido; enlaces reales de Wallapop/Vinted (aún sin configurar).

## Problemas conocidos
Las páginas de ficha, catálogo e información se leen con JavaScript (no indexables como páginas individuales hasta prerenderizar).

## Próxima tarea
Revisar el resultado en navegador y móvil; después, Fase 3.
