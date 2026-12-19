// Utilidades compartidas: DOM seguro, formato de precios, enlaces a plataformas, ordenación y tarjeta de pieza.
import { CATEGORIAS, CATEGORIA_URL, CATEGORIA_IMG, ETIQUETA_DISPONIBILIDAD } from '../data/products.js';
import { SITE } from '../data/site.config.js';

export const euros = new Intl.NumberFormat(SITE.idioma, { style: 'currency', currency: SITE.moneda });
export const precioTexto = (p) => (typeof p.precio === 'number' ? euros.format(p.precio) : 'Consultar');

// Las páginas de categoría viven en una carpeta (data-raiz="../"): los enlaces relativos creados aquí se corrigen solos.
const RAIZ = (typeof document !== 'undefined' && document.body && document.body.dataset.raiz) || '';
const ABSOLUTA = /^(?:[a-z][a-z0-9+.-]*:|#|\/|\.\.\/)/i;

export function h(tag, props = {}, ...hijos) {
  const nodo = document.createElement(tag);
  for (const [clave, valor] of Object.entries(props || {})) {
    if (valor == null || valor === false) continue;
    if (clave === 'class') nodo.className = valor;
    else if (clave === 'text') nodo.textContent = valor;
    else if (clave.startsWith('on') && typeof valor === 'function') nodo.addEventListener(clave.slice(2), valor);
    else nodo.setAttribute(clave, valor === true ? '' : (RAIZ && (clave === 'href' || clave === 'src') && typeof valor === 'string' && !ABSOLUTA.test(valor) ? RAIZ + valor : valor));
  }
  for (const hijo of hijos.flat()) if (hijo != null && hijo !== false) nodo.append(hijo);
  return nodo;
}

// Solo se aceptan enlaces https a Wallapop, Vinted o Instagram.
const HOSTS = {
  wallapop: /^https:\/\/([a-z0-9-]+\.)*wallapop\.com(\/|$)/i,
  vinted: /^https:\/\/([a-z0-9-]+\.)*vinted\.[a-z]{2,}(\/|$)/i,
  instagram: /^https:\/\/([a-z0-9-]+\.)*instagram\.com(\/|$)/i
};
export function urlPlataforma(clave, url) {
  return typeof url === 'string' && HOSTS[clave] && HOSTS[clave].test(url) ? url : null;
}

export function botonPlataforma(clave, url, texto, clase = 'btn btn-sec') {
  const ok = urlPlataforma(clave, url);
  const nombre = (SITE.plataformas[clave] || SITE.redes[clave]).nombre;
  if (!ok) return h('span', { class: 'btn btn-pendiente', 'aria-disabled': 'true', text: `${nombre}: enlace pendiente` });
  return h('a', { class: clase, href: ok, target: '_blank', rel: 'noopener noreferrer' },
    texto || `Ver en ${nombre}`, h('span', { class: 'sr-only', text: ' (se abre en una pestaña nueva)' }));
}

// Vendidas al final; después, según el modo.
export function ordenarPrendas(lista, modo = 'recientes') {
  const vendida = (p) => (p.disponibilidad === 'vendido' ? 1 : 0);
  const precio = (p, vacio) => (typeof p.precio === 'number' ? p.precio : vacio);
  const comparar = {
    recientes: (a, b) => String(b.fecha || '').localeCompare(String(a.fecha || '')),
    'precio-asc': (a, b) => precio(a, Infinity) - precio(b, Infinity),
    'precio-desc': (a, b) => precio(b, -Infinity) - precio(a, -Infinity)
  }[modo] || (() => 0);
  return [...lista].sort((a, b) => vendida(a) - vendida(b) || comparar(a, b));
}

const ICONO_SVG =
  '<svg viewBox="0 0 120 90" aria-hidden="true" focusable="false"><path d="M6 80 L38 28 L56 54 L74 20 L114 80 Z" fill="none" stroke="currentColor" stroke-width="3" stroke-linejoin="round"/><path d="M26 80 V62 h8 v-6 h8 v6 h8 v18" fill="none" stroke="currentColor" stroke-width="3" stroke-linejoin="round"/></svg>';

function marco(src, alt, nombre) {
  const m = h('div', { class: 'media' });
  if (src) {
    m.append(h('img', { src, alt, loading: 'lazy', width: 600, height: 450 }));
  } else {
    const ph = h('div', { class: 'media-ph', role: 'img', 'aria-label': `Imagen provisional de ${nombre}` });
    ph.innerHTML = ICONO_SVG; // constante estática
    ph.append(h('span', { text: 'Imagen provisional' }));
    m.append(ph);
  }
  return m;
}

export const imagenPrenda = (p) => marco(p.imagenes && p.imagenes[0], `${p.nombre}: escenografía artesanal para wargames`, p.nombre);
export const imagenCategoria = (k) => marco(CATEGORIA_IMG[k], `${CATEGORIAS[k]}: escenografía artesanal`, CATEGORIAS[k]);

export function tarjetaPrenda(p, { nivel = 3 } = {}) {
  const vendida = p.disponibilidad === 'vendido';
  const etiqueta = p.disponibilidad !== 'disponible' ? ETIQUETA_DISPONIBILIDAD[p.disponibilidad] : null;
  return h('article', { class: 'card' + (vendida ? ' card-agotado' : '') },
    imagenPrenda(p),
    h('div', { class: 'card-body' },
      h('a', { class: 'chip', href: CATEGORIA_URL[p.categoria] || 'catalogo.html', text: CATEGORIAS[p.categoria] || p.categoria }),
      h(`h${nivel}`, {}, h('a', { href: `pieza.html?id=${encodeURIComponent(p.slug)}` }, p.nombre)),
      h('p', { class: 'card-resumen', text: p.dimensiones }),
      h('p', { class: 'card-meta', text: p.escala ? `Escala ${p.escala}` : p.materiales }),
      h('p', { class: 'precio', text: precioTexto(p) }),
      etiqueta ? h('p', { class: 'badge badge-estado', text: etiqueta }) : null,
      p.provisional ? h('p', { class: 'badge', text: 'Ejemplo de demostración' }) : null));
}
