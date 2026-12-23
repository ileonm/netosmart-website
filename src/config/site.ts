/**
 * Configuracion del sitio de Neto Smart.
 *
 * ESTE ES EL UNICO ARCHIVO QUE HAY QUE TOCAR PARA CAMBIAR DATOS DEL NEGOCIO.
 * Todo lo que diga PENDIENTE sale marcado en el sitio hasta que se llene.
 */

/** Valor todavia no definido por el dueno. Sale visible como marcador. */
export const PENDIENTE = null;

export const sitio = {
  nombre: 'Neto Smart',

  /**
   * DOMINIO. netosmart.com (comprado en Spaceship, DNS en Cloudflare). Si
   * algun dia cambia, se cambia SOLO esta linea (y en Cloudflare Pages se
   * agrega el dominio personalizado).
   */
  dominio: 'https://netosmart.com',

  /**
   * Identificador de la app. Es el mismo en Android y en iPhone, y sale del
   * archivo app.json del repositorio de la app.
   */
  idApp: 'com.netosmart.app',

  /**
   * Ficha en Google Play. La direccion se arma sola con el identificador de
   * arriba, asi que no hay que copiarla de ningun lado.
   *
   * OJO: este enlace solo funciona cuando la ficha ya este publicada en
   * Google Play. Antes de eso, da pagina no encontrada.
   */
  urlPlayStore:
    'https://play.google.com/store/apps/details?id=com.netosmart.app',

  /**
   * La misma ficha, con etiqueta, para el boton del sitio (/ir/play). En Play
   * Console las instalaciones que lleguen por aqui salen como fuente "sitio".
   * Facebook e Instagram usan sus propios enlaces con etiqueta (ver
   * ENLACES.md). La direccion sin etiqueta (urlPlayStore) queda para los datos
   * estructurados y los terminos.
   */
  urlPlayStoreSitio:
    'https://play.google.com/store/apps/details?id=com.netosmart.app&utm_source=sitio&utm_medium=web&utm_campaign=lanzamiento',

  /**
   * Ficha en la App Store de iPhone. PENDIENTE: la version para iPhone
   * todavia no sale.
   *
   * Cuando salga, se pone aca la direccion de la ficha y el sitio solo
   * empieza a mostrar el boton de iPhone y a cambiar los textos que hoy
   * dicen "viene en camino". Es una sola linea.
   */
  urlAppStore: PENDIENTE as string | null,

  /**
   * Correo de contacto. Sale en soporte, en privacidad (para el borrado de
   * cuenta) y en el pie de todas las paginas.
   */
  correoContacto: 'contacto@netosmart.com' as string | null,

  /**
   * Redes sociales. Direccion COMPLETA de la pagina de Facebook y del perfil de
   * Instagram (por ejemplo https://www.facebook.com/lo-que-sea). Si una es
   * null, su boton no se muestra ni existe su pagina de paso /ir/<red>.
   * Los botones no enlazan directo: pasan por /ir/facebook e /ir/instagram para
   * contar los clics (ver pages/ir/[destino].astro).
   */
  urlFacebook: 'https://www.facebook.com/netosmartcr/' as string | null,
  urlInstagram: 'https://www.instagram.com/netosmartcr' as string | null,

  /**
   * WhatsApp de soporte, solo los digitos y con el codigo de pais (506 es Costa
   * Rica). Sale en soporte y en el pie. Es solo para AYUDA con la app: no es
   * una forma de pago (se paga por Google Play, o por SINPE Movil, ver sinpe)
   * ni el canal para pedir borrado o datos personales, que van por correo.
   */
  whatsapp: '50663420635' as string | null,

  /**
   * Numero de SINPE Movil donde se paga Pro, sin el codigo de pais. Es el mismo
   * del WhatsApp de soporte. SOLO sale en /pagar, en terminos y en privacidad:
   * la app NO lo menciona (Google Play no deja mandar a pagar por fuera), asi
   * que ninguna pagina que abra la app puede llevar a /pagar.
   */
  sinpe: '63420635',

  /**
   * Nombre con el que se ve la cuenta de SINPE Movil. Solo sale en /pagar. No
   * es el responsable legal: ese es `responsable`, con el nombre completo.
   */
  nombreSinpe: 'Isaac Leon',

  /**
   * RESPONSABLE de los datos y del servicio: nombre de la persona o razon
   * social de la empresa. PENDIENTE.
   *
   * Bloquea: privacidad y terminos (Google los revisa y piden un responsable).
   * Puede ser el nombre de una persona, no hace falta una empresa.
   */
  // Persona fisica por ahora (5-oct): todavia no hay sociedad. Cuando exista,
  // se cambia por la razon social y la cedula juridica.
  responsable: 'Isaac Leon Murillo' as string | null,

  /**
   * PRECIO de Neto Smart Pro. Decidido: ₡3.500 al mes, el mismo que cobra
   * Google Play (suscripcion premium_mensual).
   *
   * El precio queda fijo para cada cuenta: si un dia sube, solo lo pagan las
   * cuentas nuevas. Si hay que cambiarlo, es esta linea y los textos que lo
   * mencionan salen solos.
   */
  precioPremium: '₡3.500 al mes',

  /**
   * Definicion de Neto Smart en un parrafo. Sale visible arriba en el inicio y
   * se reusa en los datos estructurados, en /que-es y en llms.txt: asi nunca se
   * desfasan.
   */
  definicion:
    'Neto Smart es una app para conductores de Uber, DiDi e InDrive en Costa Rica. Lleva la cuenta de lo que ganás, resta la gasolina, los peajes, el mantenimiento y lo que cuesta tener el carro, y te dice cuánto te quedó de verdad. Con Pro anota sola las ganancias.',

  /**
   * true SOLO cuando la ficha de Google Play ya es publica (se abre en un
   * telefono que no es el tuyo). Mientras sea false, los datos estructurados no
   * llevan downloadUrl.
   */
  fichaPlayPublica: true,

  /** Dias de prueba de Pro, sin tarjeta. Una por persona. */
  diasPrueba: 14,

  /** Minutos que hay que quedarse en un lugar de descanso para que la app
   *  pregunte si se termina el turno. */
  minutosDescanso: 7,

  /** Minutos en un lavacar para que la app recuerde anotar el lavado. */
  minutosLavacar: 15,

  /**
   * Token de Cloudflare Web Analytics.
   * Se saca en el panel de Cloudflare: Analytics -> Web Analytics.
   * Mientras sea null, el sitio no carga ningun script de medicion.
   */
  tokenAnalytics: '44ec51eca021444a83f4c28feebd6d2b' as string | null,

  /** Fecha de la ultima revision de las paginas legales. */
  fechaLegal: '22 de diciembre de 2026',

  /**
   * Simbolo de marca que acompana al nombre en el pie.
   *
   * Hoy va (TM), que es el que se usa para una marca que se esta usando pero
   * que todavia no esta registrada. NO cambiar a (R) hasta tener el registro
   * en el Registro de la Propiedad Industrial: usar (R) sin registro es
   * declarar algo falso.
   */
  simboloMarca: '\u2122',
} as const;

/** Paquetes de Android que la app lee. Se usan en privacidad y accesibilidad. */
export const paquetesLeidos = [
  { app: 'Uber Driver', paquete: 'com.ubercab.driver' },
  { app: 'DiDi Driver', paquete: 'com.didiglobal.driver' },
  { app: 'InDrive', paquete: 'sinet.startup.inDriver' },
] as const;

export const navegacion = [
  { texto: 'Inicio', url: '/' },
  { texto: 'Qué es Neto Smart', url: '/que-es' },
  { texto: 'Descargar', url: '/descargar' },
  { texto: 'Soporte', url: '/soporte' },
  { texto: 'Pagar por SINPE', url: '/pagar' },
  { texto: 'Privacidad', url: '/privacidad' },
  { texto: 'Accesibilidad', url: '/accesibilidad' },
  { texto: 'Términos', url: '/terminos' },
  { texto: 'Borrar mi cuenta', url: '/borrar-cuenta' },
] as const;

/** El precio mensual de Pro como numero (3500), sacado de sitio.precioPremium. */
export function montoPremium(): number {
  return Number(sitio.precioPremium.replace(/\D/g, ''));
}

/** Formatea un numero como colones de Costa Rica: ₡12.500,50 */
export function colones(monto: number): string {
  const [entero, decimal] = Math.abs(monto).toFixed(2).split('.');
  const conPuntos = entero!.replace(/\B(?=(\d{3})+(?!\d))/g, '.');
  const signo = monto < 0 ? '-' : '';
  return decimal === '00'
    ? `${signo}₡${conPuntos}`
    : `${signo}₡${conPuntos},${decimal}`;
}

/** Muestra un numero de WhatsApp legible: 50663420635 pasa a +506 6342 0635 */
export function telefonoLegible(digitos: string): string {
  // Espacios que no se separan (\u00A0): que el numero no se parta en dos renglones.
  return `+${digitos.slice(0, 3)}\u00A0${digitos.slice(3, 7)}\u00A0${digitos.slice(7)}`;
}

/** Muestra el SINPE legible: 63420635 pasa a 6342-0635 */
export function sinpeLegible(digitos: string): string {
  return `${digitos.slice(0, 4)}-${digitos.slice(4)}`;
}

/** Primer mensaje del WhatsApp que sale de la pagina /pagar. */
export const mensajeWhatsappPagar =
  'Hola, pagué Pro por SINPE Móvil y necesito ayuda. El código de mi cuenta es: ';

/** Enlace que abre WhatsApp con un primer mensaje ya escrito. */
export function urlWhatsapp(
  digitos: string,
  mensaje = 'Hola, necesito ayuda con Neto Smart.'
): string {
  return `https://wa.me/${digitos}?text=${encodeURIComponent(mensaje)}`;
}
