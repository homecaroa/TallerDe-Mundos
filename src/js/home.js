// Portada: últimas creaciones, piezas disponibles, las cinco categorías y botones a tus perfiles de venta.
import { PRODUCTS, CATEGORIAS, CATEGORIA_URL } from '../data/products.js';
import { SITE } from '../data/site.config.js';
import { h, tarjetaPrenda, ordenarPrendas, botonPlataforma, imagenCategoria } from './ui.js';

function pintar(id, lista, textoVacio) {
  document.getElementById(id)?.replaceChildren(...(lista.length ? lista.map((p) => tarjetaPrenda(p)) : [h('p', { class: 'vacio', text: textoVacio })]));
}

const DESCRIPCION = {
  edificios: 'Casas medievales, ruinas, torres y fortificaciones.',
  'zonas-rocosas': 'Formaciones rocosas, acantilados, montañas y cuevas.',
  rios: 'Ríos, arroyos, orillas y cascadas modulares.',
  marismas: 'Pantanos, zonas fangosas y vegetación acuática.',
  colinas: 'Colinas, lomas, mesetas y desniveles.'
};

export function iniciar() {
  const visibles = PRODUCTS.filter((p) => p.estado === 'publicado');
  pintar('ultimas', ordenarPrendas(visibles, 'recientes').slice(0, 4), 'Pronto habrá nuevas creaciones.');
  pintar('disponibles', ordenarPrendas(visibles.filter((p) => ['disponible', 'encargo'].includes(p.disponibilidad)), 'recientes').slice(0, 4), 'Ahora mismo no hay piezas disponibles. Escríbenos si quieres un encargo.');

  const disponibles = document.getElementById('disponibles-sec');
  if (disponibles) disponibles.hidden = !visibles.some((p) => ['disponible', 'encargo'].includes(p.disponibilidad));

  document.getElementById('categorias-lista')?.replaceChildren(...Object.entries(CATEGORIAS).map(([k, texto]) => {
    const n = visibles.filter((p) => p.categoria === k).length;
    return h('a', { class: 'cat', href: CATEGORIA_URL[k] }, imagenCategoria(k), h('div', { class: 'cat-txt' }, h('strong', { text: texto }), h('em', { text: DESCRIPCION[k] || '' }),
      h('span', { text: n ? `${n} ${n === 1 ? 'pieza' : 'piezas'}` : 'Próximamente' })));
  }));

  document.getElementById('plataformas-botones')?.replaceChildren(
    ...Object.entries(SITE.plataformas).map(([clave, pl], i) => botonPlataforma(clave, pl.perfil, `Mi perfil en ${pl.nombre}`, i ? 'btn btn-sec' : 'btn btn-primario')),
    ...Object.entries(SITE.redes).map(([clave, r]) => botonPlataforma(clave, r.perfil, `Síguenos en ${r.nombre}`, 'btn btn-sec')));
}
