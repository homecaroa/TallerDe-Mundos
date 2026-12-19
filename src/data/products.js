// Fuente única de datos de las piezas. Las entradas "Ejemplo" son de DEMOSTRACIÓN (provisional: true):
// sustitúyelas por tus creaciones reales. Cada pieza enlaza a su anuncio en Wallapop o Vinted (enlaces).
// precio = importe orientativo en € (vale el del anuncio). imagenes: rutas en assets/img/ (fotos reales).
// escala: texto (p. ej. '28 mm') o null. disponibilidad: disponible | encargo | vendido.
export const ESTADOS = ['borrador', 'publicado'];
export const DISPONIBILIDADES = ['disponible', 'encargo', 'vendido'];
export const ETIQUETA_DISPONIBILIDAD = { disponible: 'Disponible', encargo: 'Bajo encargo', vendido: 'Vendida' };

export const CATEGORIAS = {
  edificios: 'Edificios y construcciones',
  'zonas-rocosas': 'Zonas rocosas',
  rios: 'Ríos y terrenos acuáticos',
  marismas: 'Marismas y terrenos pantanosos',
  colinas: 'Colinas y elevaciones'
};

// Página de cada categoría: carpeta con index.html (URL limpia, texto propio para SEO).
export const CATEGORIA_URL = Object.fromEntries(Object.keys(CATEGORIAS).map((k) => [k, `${k}/`]));

// Foto representativa de cada categoría (ruta en assets/img/). null = imagen provisional.
export const CATEGORIA_IMG = { edificios: null, 'zonas-rocosas': null, rios: null, marismas: null, colinas: null };

export const PRODUCTS = [
  {
    id: 'ej-edificio-01', slug: 'ejemplo-torre-ruinas', nombre: 'Ejemplo: torre de vigía en ruinas', categoria: 'edificios',
    dimensiones: '22 x 22 x 30 cm', materiales: 'Foam, resina y pigmentos acrílicos', escala: '28 mm',
    descripcion: 'Descripción de ejemplo para ver cómo se presenta una pieza. Sustituir por la descripción real.',
    precio: 45, imagenes: [], enlaces: { wallapop: null, vinted: null },
    estado: 'publicado', disponibilidad: 'disponible', fecha: '2026-12-10', provisional: true,
    seo: { titulo: 'Torre en ruinas para wargames y juegos de mesa', descripcion: 'Torre de vigía en ruinas hecha a mano para wargames y juegos de mesa, con dimensiones, materiales y enlace de compra.' }
  },
  {
    id: 'ej-rocas-01', slug: 'ejemplo-acantilado', nombre: 'Ejemplo: formación rocosa con acantilado', categoria: 'zonas-rocosas',
    dimensiones: '35 x 20 x 15 cm', materiales: 'Foam, corcho y pintura acrílica', escala: '28 mm',
    descripcion: 'Descripción de ejemplo para ver cómo se presenta una pieza. Sustituir por la descripción real.',
    precio: 38, imagenes: [], enlaces: { wallapop: null, vinted: null },
    estado: 'publicado', disponibilidad: 'disponible', fecha: '2026-12-09', provisional: true,
    seo: { titulo: 'Formación rocosa y acantilado para wargames', descripcion: 'Formación rocosa con acantilado artesanal para campos de batalla de miniaturas, con dimensiones, materiales y enlace de compra.' }
  },
  {
    id: 'ej-rio-01', slug: 'ejemplo-tramo-rio', nombre: 'Ejemplo: tramo de río modular', categoria: 'rios',
    dimensiones: '40 x 15 x 3 cm', materiales: 'Resina transparente y base de MDF', escala: '28 mm',
    descripcion: 'Descripción de ejemplo para ver cómo se presenta una pieza. Sustituir por la descripción real.',
    precio: 29, imagenes: [], enlaces: { wallapop: null, vinted: null },
    estado: 'publicado', disponibilidad: 'encargo', fecha: '2026-12-08', provisional: true,
    seo: { titulo: 'Tramo de río modular para escenografía', descripcion: 'Tramo de río modular hecho a mano para escenografía de wargames, fabricado bajo encargo.' }
  },
  {
    id: 'ej-marisma-01', slug: 'ejemplo-pantano', nombre: 'Ejemplo: zona pantanosa', categoria: 'marismas',
    dimensiones: '30 x 30 x 5 cm', materiales: 'Resina, flocado y vegetación artesanal', escala: null,
    descripcion: 'Descripción de ejemplo para ver cómo se presenta una pieza. Sustituir por la descripción real.',
    precio: 32, imagenes: [], enlaces: { wallapop: null, vinted: null },
    estado: 'publicado', disponibilidad: 'disponible', fecha: '2026-12-07', provisional: true,
    seo: { titulo: 'Terreno pantanoso para wargames', descripcion: 'Zona pantanosa artesanal con vegetación acuática para campos de batalla de miniaturas.' }
  },
  {
    id: 'ej-colina-01', slug: 'ejemplo-colina', nombre: 'Ejemplo: colina modular', categoria: 'colinas',
    dimensiones: '40 x 30 x 8 cm', materiales: 'Foam y flocado', escala: '28 mm',
    descripcion: 'Descripción de ejemplo para ver cómo se presenta una pieza. Sustituir por la descripción real.',
    precio: 26, imagenes: [], enlaces: { wallapop: null, vinted: null },
    estado: 'publicado', disponibilidad: 'vendido', fecha: '2026-12-01', provisional: true,
    seo: { titulo: 'Colina modular para campos de batalla', descripcion: 'Colina modular artesanal para wargames y juegos de mesa, con acabado de flocado y dimensiones reales.' }
  }
];
