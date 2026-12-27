// Fuente única de datos de las piezas. Las entradas "Ejemplo" son de DEMOSTRACIÓN (provisional: true):
// sustitúyelas por tus creaciones reales. Cada pieza enlaza a su anuncio en Wallapop o Vinted (enlaces).
// precio = importe orientativo en € (vale el del anuncio). imagenes: rutas en assets/img/ (fotos reales).
// escala: texto (p. ej. '28 mm') o null. disponibilidad: disponible | encargo | vendido.
export const ESTADOS = ['borrador', 'publicado'];
export const DISPONIBILIDADES = ['disponible', 'encargo', 'vendido', 'consultar'];
export const ETIQUETA_DISPONIBILIDAD = { disponible: 'En stock', encargo: 'Bajo encargo', vendido: 'Vendida', consultar: 'Disponibilidad por confirmar' };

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
export const CATEGORIA_IMG = {
  edificios: 'assets/img/muralla-puerta-01.jpg',
  'zonas-rocosas': 'assets/img/rocas-lajas-03.jpg',
  rios: 'assets/img/placa-rio-colina-02.jpg',
  marismas: 'assets/img/placa-roca-charca-01.jpg',
  colinas: 'assets/img/colina-rocosa-02.jpg'
};

export const PRODUCTS = [
  {
    id: 'edificio-02', slug: 'ruina-dos-plantas', nombre: 'Ruina de dos plantas con ventanales', categoria: 'edificios',
    dimensiones: '23 x 17 x 25 cm', materiales: 'Materiales por confirmar', escala: null,
    descripcion: 'Edificio en ruinas con puerta en arco, ventanales, óculo y planta superior con suelo de tablas. Abierto por detrás para colocar miniaturas.',
    precio: 7, imagenes: ['assets/img/ruina-edificio-01.jpg', 'assets/img/ruina-edificio-02.jpg'], enlaces: { wallapop: 'https://www.wallapop.com/item/ruinas-templo-maqueta-1144032163', vinted: null },
    estado: 'publicado', disponibilidad: 'disponible', fecha: '2026-12-27', provisional: false,
    seo: { titulo: 'Ruina de dos plantas para wargames', descripcion: 'Edificio en ruinas artesanal de dos plantas con ventanales para wargames, juegos de mesa y dioramas.' }
  },
  {
    id: 'rio-01', slug: 'set-placas-rio-colina-charca', nombre: 'Set de placas: río, colina nevada y charca', categoria: 'rios',
    dimensiones: 'Medidas por confirmar', materiales: 'Materiales por confirmar', escala: null,
    descripcion: 'Set de placas modulares con un tramo de río, una colina nevada y una zona de arena con roca y charca.',
    precio: 35, imagenes: ['assets/img/placa-rio-colina-01.jpg', 'assets/img/placa-rio-colina-02.jpg', 'assets/img/placa-rio-colina-03.jpg', 'assets/img/placa-roca-charca-01.jpg'], enlaces: { wallapop: null, vinted: null },
    estado: 'publicado', disponibilidad: 'vendido', fecha: '2026-12-26', provisional: false,
    seo: { titulo: 'Set de placas con río, colina y charca', descripcion: 'Set artesanal de placas para wargames y dioramas: río, colina nevada, arena, roca y charca.' }
  },
  {
    id: 'edificio-01', slug: 'muralla-con-puerta', nombre: 'Muralla con puerta de madera', categoria: 'edificios',
    dimensiones: 'Medidas por confirmar', materiales: 'Materiales por confirmar', escala: null,
    descripcion: 'Tramo de muralla almenada con puerta de madera y contrafuertes.',
    precio: 7, imagenes: ['assets/img/muralla-puerta-01.jpg', 'assets/img/muralla-puerta-02.jpg'], enlaces: { wallapop: 'https://www.wallapop.com/item/escenografia-muralla-para-wargames-y-rol-1338046923', vinted: null },
    estado: 'publicado', disponibilidad: 'disponible', fecha: '2026-12-26', provisional: false,
    seo: { titulo: 'Muralla con puerta para wargames', descripcion: 'Muralla almenada artesanal con puerta de madera para wargames y juegos de mesa.' }
  },
  {
    id: 'colina-01', slug: 'colina-rocosa-en-rampa', nombre: 'Colina rocosa en rampa', categoria: 'colinas',
    dimensiones: 'Medidas por confirmar', materiales: 'Materiales por confirmar', escala: null,
    descripcion: 'Colina rocosa en rampa con vegetación y pared vertical en un extremo. Miniaturas no incluidas.',
    precio: 6, imagenes: ['assets/img/colina-rocosa-01.jpg', 'assets/img/colina-rocosa-02.jpg'], enlaces: { wallapop: 'https://www.wallapop.com/item/escenografia-rol-warhammer-1238969389', vinted: null },
    estado: 'publicado', disponibilidad: 'disponible', fecha: '2026-12-26', provisional: false,
    seo: { titulo: 'Colina rocosa en rampa para wargames', descripcion: 'Colina rocosa artesanal en rampa para campos de batalla de miniaturas y dioramas.' }
  },
  {
    id: 'rocas-01', slug: 'rocas-en-lajas', nombre: 'Rocas en lajas', categoria: 'zonas-rocosas',
    dimensiones: 'Medidas por confirmar', materiales: 'Materiales por confirmar', escala: null,
    descripcion: 'Zona rocosa con formaciones en lajas sobre una base irregular. Miniaturas no incluidas.',
    precio: 7, imagenes: ['assets/img/rocas-lajas-04.jpg', 'assets/img/rocas-lajas-03.jpg', 'assets/img/rocas-lajas-02.jpg', 'assets/img/rocas-lajas-01.jpg'], enlaces: { wallapop: 'https://www.wallapop.com/item/escenografia-rol-warhammer-figuras-rocas-1238972919', vinted: null },
    estado: 'publicado', disponibilidad: 'disponible', fecha: '2026-12-26', provisional: false,
    seo: { titulo: 'Rocas en lajas para wargames', descripcion: 'Zona rocosa artesanal con formaciones en lajas para wargames, juegos de mesa y dioramas.' }
  }
];
