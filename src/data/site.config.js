// Configuración central. Lo marcado como PENDIENTE debe completarse antes de publicar.
export const PENDIENTE = 'PENDIENTE DE CONFIRMAR';

export const SITE = {
  version: 'escenografia-01',
  idioma: 'es-ES',
  moneda: 'EUR',
  enConstruccion: true, // aviso de contenido provisional en el pie; poner false al publicar piezas reales
  marca: {
    nombre: 'Taller de Mundos', // Elegido; comprobar que Instagram, Wallapop, dominio y OEPM están libres
    esProvisional: true,
    logo: 'assets/logo-512.png', // PROVISIONAL (logo anterior)
    logoCabecera: 'assets/logo-cabecera.png',
    ogImagen: 'assets/og-caroa.png', // PROVISIONAL: regenerar con el nombre nuevo
    eslogan: 'Mundos en miniatura, hechos a mano.',
    descripcion: 'Escenografía artesanal para wargames, juegos de mesa y dioramas: edificios, zonas rocosas, ríos, marismas y colinas hechos a mano.'
  },
  dominio: null, // p. ej. 'https://midominio.es' cuando exista
  empresa: { titular: 'Caroa', nif: null, domicilio: null, email: null, telefono: null },
  // URL de TUS perfiles de venta (https y de la plataforma; si no, se ignoran).
  plataformas: {
    wallapop: { nombre: 'Wallapop', perfil: 'https://www.wallapop.com/user/andresc-30987190' },
    vinted: { nombre: 'Vinted', perfil: 'https://www.vinted.es/member/50242504-gurruel' }
  },
  redes: {
    instagram: { nombre: 'Instagram', perfil: null }
  }
};
