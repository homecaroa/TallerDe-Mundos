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
Tema oscuro, portada nueva, menú, 5 categorías con texto SEO, catálogo con filtro, ficha (dimensiones, materiales, escala, estado), textos legales reescritos, validación de datos, 5 piezas de ejemplo con imagen provisional.

## Pendiente
- Fotos reales (`assets/img/`, `CATEGORIA_IMG`, hero en `index.html`) y piezas reales en `products.js`.
- Enlaces reales de Wallapop/Vinted/Instagram en `site.config.js`; datos del titular; textos legales revisados.
- Regenerar `og-caroa.png` y logos con el nombre definitivo (pueden contener el nombre antiguo).
- Quitar `noindex` al lanzar y definir `SITE.dominio`; sitemap.

## Pruebas (Fase 2)
Hechas: `node --check` de todos los JS; 0 enlaces/rutas/imports rotos en los HTML y JS; validación de datos sin errores; búsqueda de restos de la tienda antigua.
No hechas: revisión visual en navegador y móvil; contraste de colores medido.

## Problemas conocidos
Las páginas de ficha, catálogo e información se leen con JavaScript (no indexables como páginas individuales hasta prerenderizar).

## Próxima tarea
Revisar el resultado en navegador y móvil; después, Fase 3.
