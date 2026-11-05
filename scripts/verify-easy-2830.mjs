#!/usr/bin/env node
/**
 * EASY-2830 — Guard de verificacion de cuenta tras el pago de suscripcion.
 *
 * El bug: al volver de Stripe con el cobro (o la prueba) confirmado, /precios
 * solo mostraba el aviso "Pago confirmado" y se quedaba ahi. El codigo de 6
 * digitos llegaba por correo pero no habia donde escribirlo, y el correo se
 * habia perdido al salir a la pasarela (era estado de React).
 *
 * Este guard es un analisis estatico (determinista, sin dependencias) del
 * arbol de codigo. Cubre los criterios a) a e) a nivel de fuente:
 *
 *   (a) la rama `confirmado` navega a /verify-email con el correo
 *   (b) igual la rama `prueba_iniciada` (el repro usa "Empezar Prueba": con
 *       trial_days > 0 Stripe cierra como no_payment_required y el estado es
 *       `prueba_iniciada`, NO `confirmado`)
 *   (c) sin correo recordado la pantalla lo pide y deja verificar igual
 *   (d) el correo se guarda ANTES de mandar a la pasarela (no al volver: el
 *       servicio de pagos no lo devuelve, /api/pago/estado solo da `estado`)
 *   (e) `pendiente`, `fallido` y `no_verificable` NO navegan
 *
 * NO cubre el recorrido real en Stripe, la entrega del OTP ni el login: eso es
 * de QA contra los servicios.
 *
 * Uso: node scripts/verify-easy-2830.mjs
 */

import { existsSync, readFileSync } from 'node:fs'
import { dirname, join, resolve } from 'node:path'
import { fileURLToPath } from 'node:url'

const ROOT = resolve(dirname(fileURLToPath(import.meta.url)), '..')

const PRECIOS = 'src/app/precios/page.tsx'
const POST_PAGO = 'src/lib/postPago.ts'
const STRIPE = 'src/lib/stripe.ts'
const FORMULARIO = 'src/components/verify/verify-email-form.tsx'

// Estados en los que la cuenta NO esta lista: se avisa y se queda en /precios.
const ESTADOS_SIN_NAVEGACION = ['pendiente', 'fallido', 'no_verificable']

const problems = []
const fallo = (ac, mensaje) => problems.push(`(${ac}) ${mensaje}`)

const leer = (rel) => {
  const abs = join(ROOT, rel)
  return existsSync(abs) ? readFileSync(abs, 'utf8') : null
}

/**
 * Lista de estados que si mandan a verificar. Se lee del literal declarado en
 * postPago.ts (`ESTADOS_CON_VERIFICACION = [...]`), que es la unica fuente de
 * la decision: si alguien agrega o quita un estado ahi, este guard lo ve.
 */
const leerEstadosConVerificacion = (fuente) => {
  const match = /ESTADOS_CON_VERIFICACION[^=]*=\s*\[([\s\S]*?)\]/.exec(fuente)
  if (!match) return null
  return [...match[1].matchAll(/["']([a-z_]+)["']/g)].map((item) => item[1])
}

/**
 * Etiqueta de apertura del boton de envio, con sus atributos. Se recorre
 * contando llaves para no cortar en el `>` de una comparacion dentro de
 * `disabled={...}`.
 */
const etiquetaSubmit = (fuente) => {
  const indice = fuente.indexOf('type="submit"')
  if (indice === -1) return null
  const inicio = fuente.lastIndexOf('<button', indice)
  if (inicio === -1) return null

  let llaves = 0
  for (let i = inicio; i < fuente.length; i += 1) {
    const caracter = fuente[i]
    if (caracter === '{') llaves += 1
    else if (caracter === '}') llaves -= 1
    else if (caracter === '>' && llaves === 0) return fuente.slice(inicio, i + 1)
  }
  return null
}

/** Region de `iniciarCheckout`, para comprobar el orden de guardado y salida. */
const cuerpoIniciarCheckout = (fuente) => {
  const inicio = fuente.indexOf('export const iniciarCheckout')
  if (inicio === -1) return null
  const siguiente = fuente.indexOf('\nexport ', inicio + 1)
  return fuente.slice(inicio, siguiente === -1 ? fuente.length : siguiente)
}

// ---------------------------------------------------------------------------
// (a) y (b) — la decision de navegar vive en un modulo puro y /precios la usa.
// ---------------------------------------------------------------------------
const postPago = leer(POST_PAGO)
const precios = leer(PRECIOS)

if (postPago === null) {
  fallo('a/b', `no existe ${POST_PAGO}: la decision "estado + correo -> destino" debe vivir en un modulo puro`)
} else {
  const estados = leerEstadosConVerificacion(postPago)

  if (estados === null) {
    fallo('a/b', `${POST_PAGO} no declara ESTADOS_CON_VERIFICACION`)
  } else {
    if (!estados.includes('confirmado')) {
      fallo('a', `ESTADOS_CON_VERIFICACION no incluye "confirmado" (hoy: ${estados.join(', ') || 'vacio'})`)
    }
    if (!estados.includes('prueba_iniciada')) {
      fallo('b', `ESTADOS_CON_VERIFICACION no incluye "prueba_iniciada" (el checkout con prueba de 14 dias cierra asi, no como "confirmado")`)
    }
    for (const estado of ESTADOS_SIN_NAVEGACION) {
      if (estados.includes(estado)) {
        fallo('e', `ESTADOS_CON_VERIFICACION incluye "${estado}": ese estado no puede mandar a verificar`)
      }
    }
  }

  if (!/\/verify-email/.test(postPago)) {
    fallo('a', `${POST_PAGO} no construye la ruta /verify-email`)
  }
}

if (precios === null) {
  fallo('a/b', `no existe ${PRECIOS}`)
} else {
  if (!/from\s+["']@\/lib\/postPago["']/.test(precios)) {
    fallo('a/b', `${PRECIOS} no importa la decision desde @/lib/postPago`)
  }
  if (precios.indexOf('decidirPostPago(') === -1) {
    fallo('a/b', `${PRECIOS} no llama a decidirPostPago(...) en el retorno de la pasarela`)
  }
  if (!/window\.location\.replace\(\s*decision\.destino\s*\)/.test(precios)) {
    fallo('a/b', `${PRECIOS} no navega con window.location.replace(decision.destino)`)
  }
  // Sin esto, el "arreglo" podria navegar solo cuando el correo existe y dejar
  // el caso de almacenamiento bloqueado sin destino.
  if (precios.indexOf('leerCorreoCheckout()') === -1) {
    fallo('a/b/c', `${PRECIOS} no pasa el correo recordado (leerCorreoCheckout) a la decision`)
  }
}

// ---------------------------------------------------------------------------
// (c) — /verify-email deja de ser un callejon: pide el correo y no bloquea.
// ---------------------------------------------------------------------------
const formulario = leer(FORMULARIO)

if (formulario === null) {
  fallo('c', `no existe ${FORMULARIO}`)
} else {
  if (formulario.indexOf('type="email"') === -1) {
    fallo('c', `${FORMULARIO} no tiene un campo de correo (type="email") para el caso sin correo recordado`)
  }

  const submit = etiquetaSubmit(formulario)

  if (submit === null) {
    fallo('c', `${FORMULARIO} no tiene boton de envio (type="submit")`)
  } else if (/\|\|\s*!email|\b!email\b/.test(submit)) {
    fallo('c', `${FORMULARIO}: el boton de envio sigue bloqueado por la falta de correo (disabled incluye !email)`)
  }
}

// ---------------------------------------------------------------------------
// (d) — el correo se guarda al SALIR, junto a los dias de prueba.
// ---------------------------------------------------------------------------
const stripe = leer(STRIPE)

if (stripe === null) {
  fallo('d', `no existe ${STRIPE}`)
} else {
  if (stripe.indexOf('easyorder_correo_checkout') === -1) {
    fallo('d', `${STRIPE} no guarda el correo del checkout en la clave easyorder_correo_checkout`)
  }
  if (!/sessionStorage\.setItem\(\s*CLAVE_CORREO_CHECKOUT/.test(stripe)) {
    fallo('d', `${STRIPE} no persiste el correo en sessionStorage`)
  }

  const cuerpo = cuerpoIniciarCheckout(stripe)

  if (cuerpo === null) {
    fallo('d', `${STRIPE} ya no exporta iniciarCheckout`)
  } else {
    const guardado = cuerpo.indexOf('guardarCorreoCheckout(customerEmail)')
    const exito = cuerpo.indexOf('ok: true')

    if (guardado === -1) {
      fallo('d', 'iniciarCheckout no guarda el correo: al volver de la pasarela se pierde')
    } else if (exito !== -1 && guardado > exito) {
      fallo('d', 'iniciarCheckout guarda el correo DESPUES de devolver la URL: la persona ya salio')
    }
  }
}

// ---------------------------------------------------------------------------
// (f) — la cuenta se crea y se verifica ANTES de cobrar, no despues.
// ---------------------------------------------------------------------------
const AUTH_CLIENT = 'src/lib/api/auth.ts'
const authClient = leer(AUTH_CLIENT)

/** Region de `continuarAlPago`, donde se decide registrar-o-cobrar. */
const cuerpoContinuarAlPago = (fuente) => {
  const inicio = fuente.indexOf('const continuarAlPago')
  if (inicio === -1) return null
  const siguiente = fuente.indexOf('\n  const ahorro', inicio + 1)
  return fuente.slice(inicio, siguiente === -1 ? fuente.length : siguiente)
}

if (precios !== null && postPago !== null) {
  const cuerpo = cuerpoContinuarAlPago(precios)

  if (cuerpo === null) {
    fallo('f', `${PRECIOS} ya no tiene continuarAlPago: no se puede comprobar el orden registro -> cobro`)
  } else {
    const registro = cuerpo.indexOf('registerOwnerEmail(')
    const cobro = cuerpo.indexOf('iniciarCheckout(')

    if (registro === -1) {
      fallo('f', 'continuarAlPago no registra el correo: la cuenta se crearia al cobrar y no habria que verificar antes')
    } else if (cobro === -1) {
      fallo('f', 'continuarAlPago ya no crea el checkout')
    } else if (registro > cobro) {
      fallo('f', 'continuarAlPago cobra ANTES de registrar el correo: se pediria verificacion despues del pago')
    }

    if (cuerpo.indexOf('rutaVerificacionCompra(') === -1) {
      fallo('f', `${PRECIOS} no manda a verificar con la intencion de compra (rutaVerificacionCompra)`)
    }
    if (!/guardarCorreoCheckout\(/.test(cuerpo)) {
      fallo('f', 'continuarAlPago no guarda el correo antes de salir a verificar')
    }
  }

  // Vuelta a la compra despues de verificar.
  if (precios.indexOf('leerIntencionCompra(') === -1) {
    fallo('f', `${PRECIOS} no retoma la compra al volver de /verify-email (leerIntencionCompra)`)
  }
  if (!/continuar["']?\s*[:=]\s*["']checkout|continuar=checkout/.test(postPago)) {
    fallo('f', `${POST_PAGO} no marca la vuelta a la compra (continuar=checkout)`)
  }
  if (formulario === null || formulario.indexOf('rutaReanudarCompra(') === -1) {
    fallo('f', `${FORMULARIO} no devuelve a la pasarela despues de verificar (rutaReanudarCompra)`)
  }
}

// Cliente que YA tiene cuenta verificada: /register responde 409 "ya esta
// registrado y verificado". Si no se distingue, la compra se queda en un error.
if (authClient === null) {
  fallo('f', `no existe ${AUTH_CLIENT}`)
} else if (authClient.indexOf('detectarYaVerificado') === -1 || authClient.indexOf('yaVerificado') === -1) {
  fallo('f', `${AUTH_CLIENT} no distingue "cuenta ya verificada" de un error de registro`)
}

// ---------------------------------------------------------------------------
// (k) — sin cuenta confirmada NO se cobra. El fallo de registro no puede caer en
// la pasarela: con un correo mal escrito se cobraria por una cuenta inaccesible.
// ---------------------------------------------------------------------------
if (precios !== null) {
  const cuerpo = cuerpoContinuarAlPago(precios)

  if (cuerpo === null) {
    fallo('k', `${PRECIOS} ya no tiene continuarAlPago`)
  } else {
    const bloqueError = cuerpo.indexOf('catch (error)')
    const cobro = cuerpo.indexOf('iniciarCheckout(')

    if (bloqueError === -1) {
      fallo('k', 'continuarAlPago no captura el fallo del registro')
    } else if (cobro === -1) {
      fallo('k', 'continuarAlPago ya no crea el checkout')
    } else {
      const entre = cuerpo.slice(bloqueError, cobro)
      if (entre.indexOf('return') === -1) {
        fallo('k', 'si el registro falla se sigue a cobrar: un correo mal escrito pagaria sin cuenta a la que entregar el plan')
      }
    }
  }
}

// ---------------------------------------------------------------------------
// (e) — los estados sin confirmar siguen avisando y NO navegan.
// ---------------------------------------------------------------------------
if (precios !== null) {
  const avisos = (precios.match(/setAvisoCobro\(/g) || []).length
  if (avisos < 3) {
    fallo('e', `${PRECIOS} perdio los avisos de pendiente/fallido/no_verificable (setAvisoCobro: ${avisos})`)
  }
  if (precios.indexOf("'fallido'") === -1) {
    fallo('e', `${PRECIOS} perdio el manejo de sesion fallida`)
  }
  if (precios.indexOf("'canceled'") === -1) {
    fallo('e', `${PRECIOS} perdio el aviso de pago cancelado`)
  }
}

// ---------------------------------------------------------------------------
// (g) — sin bucle de verificacion: quien ya verifico en esta pestana no vuelve
// a la pantalla del codigo al regresar del pago.
// ---------------------------------------------------------------------------
if (precios !== null) {
  const llamada = precios.indexOf('decidirPostPago(')
  if (llamada === -1) {
    fallo('g', `${PRECIOS} no llama a decidirPostPago(...)`)
  } else if (precios.slice(llamada, llamada + 200).indexOf('leerCorreoVerificado(') === -1) {
    fallo('g', 'decidirPostPago no recibe la pista de correo ya verificado: quien verifico volveria a la pantalla del codigo tras pagar')
  }

  if (stripe === null || stripe.indexOf('easyorder_correo_verificado') === -1) {
    fallo('g', `${STRIPE} no guarda el correo ya verificado de esta pestana`)
  }
  if (formulario === null || formulario.indexOf('marcarCorreoVerificado(') === -1) {
    fallo('g', `${FORMULARIO} no marca el correo como verificado al confirmar el codigo`)
  }
}

// ---------------------------------------------------------------------------
// (h) — la vuelta a la compra nunca se queda en "elige tu plan otra vez".
// ---------------------------------------------------------------------------
if (precios !== null) {
  const reanudar = precios.slice(precios.indexOf('leerIntencionCompra('))

  if (reanudar.indexOf('intencion.correo || leerCorreoCheckout(') === -1) {
    fallo('h', 'la vuelta a la compra no toma el correo de la direccion (solo del almacenamiento): con el almacenamiento bloqueado se perdia la compra')
  }
  if (reanudar.indexOf('setPlanPendiente(') === -1) {
    fallo('h', 'si falta el correo, la vuelta a la compra no abre el dialogo: la persona acaba eligiendo el plan otra vez')
  }
  if (postPago === null || !/destino\.set\(\s*["']email["']/.test(postPago)) {
    fallo('h', `${POST_PAGO} no arrastra el correo en la vuelta a /precios`)
  }
}

// ---------------------------------------------------------------------------
// (i) — el aviso de prueba no se muestra donde no consta: /verify-email ocurre
// ANTES de cobrar, asi que ahi no puede decir "tu prueba ya empezo".
// ---------------------------------------------------------------------------
if (formulario !== null && formulario.indexOf('leerDiasPrueba') !== -1) {
  fallo('i', `${FORMULARIO} muestra el aviso de dias de prueba: ahi todavia no se ha cobrado nada (ese aviso es de /precios, cuando el estado es prueba_iniciada)`)
}

// ---------------------------------------------------------------------------
// (j) — privacidad: la analitica no puede recibir el correo ni el token, que
// viajan en la direccion de /verify-email y de /precios.
// ---------------------------------------------------------------------------
const ANALITICA = 'src/components/GoogleAnalytics.tsx'
const analitica = leer(ANALITICA)

if (analitica === null) {
  fallo('j', `no existe ${ANALITICA}`)
} else if (
  analitica.indexOf('PARAMS_PRIVADOS') === -1 ||
  !/['"]email['"]/.test(analitica) ||
  !/['"]token['"]/.test(analitica)
) {
  fallo('j', `${ANALITICA} manda la direccion completa a Google Analytics: el correo y el token de verificacion viajan ahi y no deben salir`)
}

// ---------------------------------------------------------------------------

if (problems.length > 0) {
  console.error('verify-easy-2830: FALLO — la verificacion de cuenta en la compra no esta resuelta:\n')
  for (const problem of problems) console.error('  - ' + problem)
  console.error(`\n${problems.length} problema(s).`)
  process.exit(1)
}

console.log(
  'verify-easy-2830: OK — el correo se registra y se verifica ANTES de cobrar; la vuelta a la ' +
    'compra arrastra el correo y no deja a nadie eligiendo el plan otra vez; quien ya verifico no ' +
    'vuelve a la pantalla del codigo tras pagar; el formulario pide el correo si falta; pendiente, ' +
    'fallido y no_verificable no navegan.',
)
