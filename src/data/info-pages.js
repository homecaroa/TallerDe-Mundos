// Contenido de las páginas informativas y legales (info.html?p=<clave>).
// Marcadores: {titular} {nif} {domicilio} {email} {telefono} {marca} {wallapop} {vinted} {instagram}
//   → se rellenan desde site.config.js; si falta el dato aparece "Pendiente de confirmar".
// {?Texto} → dato pendiente de decidir (se muestra resaltado). [texto](info.html?p=faq) → enlace interno.
// Los textos legales son ORIENTATIVOS: deben revisarse con un profesional antes de vender.
export const INFO = {
  faq: {
    titulo: 'Preguntas frecuentes',
    descripcion: 'Preguntas frecuentes sobre cómo comprar escenografía artesanal para wargames en Wallapop o Vinted: medidas, materiales, encargos, envíos y devoluciones en Caroa Escenografía.',
    secciones: [
      { h: '¿Cómo compro una pieza?', p: ['Entra en la ficha de la pieza y pulsa el botón de compra. La compra, el pago y el envío se hacen en Wallapop o Vinted.'] },
      { h: '¿Se paga o se piden datos en esta web?', p: ['No. Esta web es un escaparate: no procesa pagos ni pedidos y no guarda datos de compra.'] },
      { h: '¿Cómo sé si encaja en mi mesa de juego?', p: ['Cada ficha indica las dimensiones y, cuando corresponde, la escala. Compáralas con tu mesa y tus miniaturas antes de comprar.'] },
      { h: '¿Qué materiales y acabados tienen?', p: ['Cada ficha indica los materiales y el acabado. Son piezas hechas a mano: puede haber pequeñas variaciones respecto a las fotografías.'] },
      { h: '¿Cuánto cuesta el envío y puedo devolver?', p: ['Depende de la plataforma y del anuncio. Más información en [Envíos y devoluciones](info.html?p=envios-devoluciones).'] },
      { h: '¿Las piezas de la web son reales?', p: ['Mientras se construye la web, las piezas marcadas como ejemplo son de demostración y se sustituirán por piezas reales con fotos propias.'] }
    ]
  },
  'quienes-somos': {
    titulo: 'Quiénes somos',
    descripcion: 'Conoce Caroa Escenografía: edificios, rocas, ríos, marismas y colinas hechos a mano para campos de batalla de wargames, juegos de mesa y dioramas.',
    secciones: [
      { h: 'Qué es {marca}', p: ['{marca} crea a mano escenografía para wargames, juegos de mesa y dioramas: edificios, zonas rocosas, ríos, marismas y colinas. Las piezas se venden a través de Wallapop o Vinted.'] },
      { h: 'Cómo trabajamos', p: ['Cada pieza se construye y pinta a mano. Cada ficha incluye fotografías propias, dimensiones, materiales y escala cuando corresponde.'] },
      { h: 'Nuestra historia', p: ['{?Historia y propósito del proyecto}.'] },
      { h: 'Dónde comprar', p: ['Perfil en Wallapop: {wallapop}.', 'Perfil en Vinted: {vinted}.', 'Instagram: {instagram}.'] }
    ]
  },
  'envios-devoluciones': {
    titulo: 'Envíos y devoluciones',
    descripcion: 'Cómo funcionan los envíos, las devoluciones y las reclamaciones al comprar escenografía de Caroa Escenografía a través de Wallapop o Vinted.',
    revisionLegal: true,
    secciones: [
      { h: 'Cómo se gestiona', p: ['Esta web no vende ni envía directamente. Cada compra se hace en Wallapop o Vinted, que gestionan el pago, el envío y las reclamaciones según sus propias condiciones.'] },
      { h: 'Envío', p: ['Los costes, plazos y métodos de envío se muestran en el anuncio de cada pieza, antes de comprar.'] },
      { h: 'Devoluciones y desistimiento', p: ['Las condiciones dependen de la plataforma y de si el vendedor actúa como profesional. {?Política propia de devoluciones y desistimiento, según la normativa aplicable}.'] },
      { h: 'Incidencias', p: ['Si hay un problema con una pieza, escribe por la mensajería de la plataforma donde la compraste o a {email}.'] }
    ]
  },
  contacto: {
    titulo: 'Contacto',
    descripcion: 'Contacta con Caroa Escenografía para dudas sobre medidas, materiales, disponibilidad o encargos de escenografía artesanal.',
    secciones: [
      { h: 'Consultas y encargos', p: ['Lo más rápido es escribir por la mensajería del anuncio en Wallapop ({wallapop}) o Vinted ({vinted}), o por mensaje directo en Instagram ({instagram}).'] },
      { h: 'Otros asuntos', p: ['Correo electrónico: {email}.', 'Teléfono: {telefono}.'] }
    ]
  },
  'aviso-legal': {
    titulo: 'Aviso legal',
    descripcion: 'Aviso legal de Caroa Escenografía: datos identificativos del titular de esta web de escaparate de escenografía artesanal.',
    revisionLegal: true,
    secciones: [
      { h: 'Titular del sitio', p: ['Titular: {titular}.', 'NIF: {nif}.', 'Domicilio: {domicilio}.', 'Correo electrónico: {email}.', 'Teléfono: {telefono}.'] },
      { h: 'Objeto', p: ['Este sitio ({marca}) es un escaparate de escenografía artesanal. No procesa ventas: las compras se realizan en Wallapop o Vinted.'] },
      { h: 'Actividad y obligaciones', p: ['{?Alta censal, IVA y régimen aplicable a la actividad; consultar con una gestoría}.'] },
      { h: 'Propiedad intelectual y responsabilidad', p: ['{?Redacción legal sobre propiedad intelectual, responsabilidad y legislación aplicable}.'] }
    ]
  },
  condiciones: {
    titulo: 'Condiciones de uso y de compra',
    descripcion: 'Condiciones de uso de la web de Caroa Escenografía y funcionamiento de las compras a través de Wallapop o Vinted.',
    revisionLegal: true,
    secciones: [
      { h: 'Qué es esta web', p: ['Un escaparate con las piezas disponibles. No se puede comprar ni pagar aquí.'] },
      { h: 'Compra en plataformas', p: ['La compraventa se formaliza en Wallapop o Vinted, bajo sus condiciones. Wallapop, Vinted e Instagram son servicios de terceros con sus propias políticas de privacidad.'] },
      { h: 'Precios y disponibilidad', p: ['Los precios de esta web son orientativos: vale el precio del anuncio en el momento de la compra. Cada pieza es artesanal y única; si aparece como vendida puede que ya no esté disponible. Las piezas bajo encargo tienen un plazo de fabricación que se acuerda antes de comprar.'] },
      { h: 'Envíos y devoluciones', p: ['Consulta [Envíos y devoluciones](info.html?p=envios-devoluciones).'] },
      { h: 'Reclamaciones', p: ['{?Hojas de reclamaciones y resolución de conflictos, según normativa aplicable}.'] }
    ]
  },
  privacidad: {
    titulo: 'Política de privacidad',
    descripcion: 'Política de privacidad de Caroa Escenografía: esta web no recoge datos personales; qué ocurre al visitar Wallapop, Vinted o Instagram.',
    revisionLegal: true,
    secciones: [
      { h: 'Responsable', p: ['{titular}, NIF {nif}, {domicilio}. Contacto: {email}.'] },
      { h: 'Qué datos se tratan', p: ['Esta web no tiene registro, formularios ni pagos y no recoge datos personales. {?Actualizar si se añade un formulario de contacto o analítica}.'] },
      { h: 'Enlaces a otras plataformas', p: ['Al pulsar un enlace a Wallapop, Vinted o Instagram sales de esta web. Esas plataformas tratan tus datos según sus propias políticas.'] },
      { h: 'Tus derechos', p: ['Puedes ejercer los derechos de acceso, rectificación, supresión, oposición, limitación y portabilidad escribiendo a {email}. También puedes reclamar ante la Agencia Española de Protección de Datos (aepd.es).'] }
    ]
  },
  cookies: {
    titulo: 'Política de cookies',
    descripcion: 'Política de cookies de Caroa Escenografía: esta web no instala cookies ni usa analítica ni publicidad.',
    revisionLegal: true,
    secciones: [
      { h: 'Qué usa esta web hoy', p: ['El código de esta web no instala cookies ni usa servicios de analítica, publicidad o almacenamiento local.'] },
      { h: 'Enlaces externos', p: ['Wallapop, Vinted e Instagram pueden usar sus propias cookies cuando las visitas; consulta sus políticas.'] },
      { h: 'Si se añaden cookies no necesarias', p: ['Si se incorporan analítica o publicidad, se pedirá tu consentimiento antes de activarlas y se actualizará esta página. {?Actualizar al añadir analítica o publicidad}.'] }
    ]
  }
};
