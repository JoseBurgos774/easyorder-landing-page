// Interruptores "Kill" de la landing.
//
// Catalogo unico FF_* (ver FEATURE-FLAGS.md en la raiz de easyorder/). Todas
// nacen apagadas (= funcion oculta) y NO se borra codigo: activar = poner la
// variable de entorno en "true" (y reiniciar/reconstruir el sitio).
//
// En Next.js las variables NEXT_PUBLIC_* solo llegan al navegador si se
// referencian de forma literal (process.env.NEXT_PUBLIC_XXX), por eso no se
// leen por indice dinamico.
export const FEATURES = {
  // Asistente de IA en vivo del demo (/demo-pedido): agente de voz/chat de
  // ElevenLabs (DemoOrderWidget). Apagado = el formulario solo confirma que
  // el equipo contactara a mano.
  asistenteIa: process.env.NEXT_PUBLIC_FF_ASISTENTE_IA === 'true',
  // Resto del catalogo: en la landing no hay UI de estas funciones hoy; se
  // declaran para que el catalogo tenga la misma forma en todos los repos.
  // El QR por mesa (menu digital de esa mesa) no se quita; nace encendido.
  asignarQr: process.env.NEXT_PUBLIC_FF_ASIGNAR_QR !== 'false',
  reels: process.env.NEXT_PUBLIC_FF_REELS === 'true',
  mapaCalor: process.env.NEXT_PUBLIC_FF_MAPA_CALOR === 'true',
  vistaListaMesas: process.env.NEXT_PUBLIC_FF_VISTA_LISTA_MESAS === 'true',
  autopedidoQr: process.env.NEXT_PUBLIC_FF_AUTOPEDIDO_QR === 'true',
} as const
