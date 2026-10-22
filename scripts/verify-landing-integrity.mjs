#!/usr/bin/env node
/**
 * EASY-2754 — Guard de contenido de la landing.
 *
 * Como la landing anuncia integraciones que todavia no existen, este guard
 * falla si vuelve a aparecer en las superficies comerciales publicas:
 *   (a) la seccion "Conecta con las apps que ya usas", y
 *   (b) los nombres de las plataformas no integradas.
 *
 * Es un analisis estatico (determinista, sin dependencias) del arbol de
 * codigo que renderiza la landing publica. Cubre los criterios de aceptacion
 * a) y b) de EASY-2754 a nivel de codigo fuente. La revision visual
 * (espaciado/responsive) es manual y queda para QA.
 *
 * Uso: node scripts/verify-landing-integrity.mjs
 */

import { existsSync, readFileSync, readdirSync, statSync } from 'node:fs'
import { dirname, join, relative, resolve } from 'node:path'
import { fileURLToPath } from 'node:url'

const ROOT = resolve(dirname(fileURLToPath(import.meta.url)), '..')

// Superficies comerciales publicas que no deben mencionar plataformas no
// integradas. Se incluyen las paginas de marketing y las comparativas de
// planes (contenido comercial de /docs).
const SCAN_TARGETS = [
  'src/app/page.tsx',
  'src/components/landing',
  'src/components/shared',
  'src/app/funciones',
  'src/app/centro-de-ayuda',
  'src/app/precios',
  'src/content/docs/producto',
]

const SCAN_EXT = new Set(['.ts', '.tsx', '.js', '.jsx', '.mdx'])

// Plataformas de terceros que NO estan integradas. La historia EASY-2754 pide
// que ninguna aparezca anunciada en la landing.
const FORBIDDEN_PLATFORMS = [
  { label: 'Uber Eats', re: /\bUber\s*Eats\b/i },
  { label: 'Rappi', re: /\bRappi\b/i },
  { label: 'DiDi Food', re: /\bDiDi\s*Food\b/i },
  { label: 'Mercado Pago', re: /\bMercado\s*Pago\b/i },
  { label: 'OpenTable', re: /\bOpenTable\b/i },
  { label: 'Facturama', re: /\bFacturama\b/i },
  // "Clip" como terminal de pago (no confundir con clipboard/backgroundClip/clip-path).
  { label: 'Clip', re: /\bClip\b/, ignoreIf: /clipboard|backgroundclip|clip-path|cliprule|\bclip\b/i },
  // WhatsApp solo como integracion de terceros; el canal de contacto propio del
  // sitio (wa.me) se conserva y por eso no se prohibe el token generico.
  { label: 'WhatsApp Business', re: /\bWhatsApp\s*Business\b/i },
]

// Texto exacto de la seccion retirada (normalizado sin espacios).
const FORBIDDEN_SECTION_TEXT = 'Conecta con las apps que ya usas'

// Frases genericas que anuncian integraciones/entregables inexistentes.
const FORBIDDEN_CLAIMS = [
  /Integraciones?\s+delivery/i,
  /Marketplaces y delivery/i,
  /Tutoriales interactivos/i,
]

// Rutas de assets que quedaron sin uso al retirar la seccion.
//
// RETIRO-WHATSAPP-BOT — No se agregan rutas por la funcion de bot: su tarjeta
// en /funciones usaba el icono `Bot` de lucide-react y sus tutoriales vivian en
// el mismo `src/data/tutoriales.ts`, asi que el retiro no deja archivos
// huerfanos. Si en el futuro la tarjeta se separa a un componente propio, hay
// que listarlo aqui.
const FORBIDDEN_PATHS = [
  'src/components/landing/Integrations.tsx',
  'public/integraciones',
]

const FORBIDDEN_ASSET_REFS = /@\/assets\/logos\/(Clip_logo|didi_food|facturama|mercado_pago|open_table|rappi|uber_eats|whatsapp)|\/integraciones\//i

// EASY-2776 — El canal de verificacion/acceso es SMS: el codigo de 6 digitos
// viaja por SMS, no por WhatsApp. Este guard evita que el copy viejo (que
// atribuia la verificacion a WhatsApp) reaparezca en las superficies de
// login/registro/auth.
//
// El escaneo es ACOTADO a estos directorios a proposito: fuera de ellos
// WhatsApp sigue siendo el canal legitimo de marketing, compartir y contacto
// (wa.me, Footer, whatsappWidget, SeccionContacto, precios, funciones, FAQ).
const CHANNEL_SCAN_TARGETS = [
  'src/app/login',
  'src/components/auth',
  'src/app/auth',
  'src/lib/api/auth.ts',
]

// Frases EXACTAS (case-sensitive) prohibidas dentro del canal de verificacion.
const FORBIDDEN_CHANNEL_COPY = [
  /Continuar con WhatsApp/,
  /Conectando con WhatsApp/,
  /por WhatsApp/,
  /a tu WhatsApp/,
  /enlace de WhatsApp/,
  /Accede con WhatsApp/,
  /iniciar sesión con WhatsApp/,
]

// RETIRO-WHATSAPP-BOT — La funcion "WhatsApp Bot" / "Bot + IA" (el bot que
// recibe y procesa pedidos por WhatsApp) nunca se implemento: en el backend
// solo existe WhatsApp saliente (OTP/magic-link, recuperacion de NIP y
// campanas con webhook de estado de entrega), sin webhook entrante de Meta ni
// modelos de conversacion. Anunciarla en la landing es una promesa comercial
// falsa, asi que el guard falla si vuelve a aparecer en las superficies vivas.
//
// QUE SE PROHIBE: solo las FRASES de la funcion de bot (nombre del producto,
// "Bot + IA", "bot conversacional", tutoriales/configuracion del bot, la
// herramienta `whatsapp-bot`). NUNCA el token generico "WhatsApp".
//
// POR QUE NO SE PROHIBE "WhatsApp" A SECAS: WhatsApp sigue siendo el canal
// legitimo de contacto, compartir menu y reportes del sitio (wa.me,
// WhatsAppLink, openWhatsApp, src/lib/whatsapp.ts, whatsappWidget,
// SeccionContacto, Footer, "soporte por WhatsApp", eventos `whatsapp_contact`
// y `auth_method: "whatsapp"`). Prohibir el token romperia ese canal y
// duplicaria sin motivo el guard de canal de EASY-2776, que ya acota el copy
// de verificacion a SMS.
//
// El escaneo usa una lista propia (no SCAN_TARGETS) para sumar capacitacion,
// tutoriales, roadmaps y la documentacion MDX completa sin arrastrar
// FORBIDDEN_PLATFORMS a rutas que no son comparativas de planes.
const BOT_SCAN_TARGETS = [
  'src/app/page.tsx',
  'src/app/funciones',
  'src/app/precios',
  'src/app/capacitacion',
  'src/app/centro-de-ayuda',
  'src/app/politica-privacidad',
  'src/app/terminos-condiciones',
  'src/app/landing',
  'src/components/landing',
  'src/components/shared',
  'src/components/capacitacion',
  'src/data/tutoriales.ts',
  'src/data/roadmaps.ts',
  'src/content/docs',
]

// Frases que anuncian la funcion de bot. `IA conversacional` NO esta aqui:
// aparece en el roadmap como una funcion futura distinta (analitica/asistente
// del panel) y no es la promesa de pedidos por WhatsApp.
const FORBIDDEN_BOT_CLAIMS = [
  { label: 'WhatsApp Bot', re: /WhatsApp\s*Bot/i },
  { label: 'Bot + IA', re: /\bBot\s*\+\s*IA/i },
  { label: 'Bot con IA', re: /\bBot\s+con\s+IA/i },
  { label: 'bot conversacional', re: /\bbot\s+conversacional/i },
  { label: 'bot de pedidos', re: /\bbot\s+de\s+pedidos/i },
  { label: 'bot de WhatsApp', re: /\bbot\s+de\s+WhatsApp/i },
  { label: 'bot automatizado', re: /\bbot\s+automatizado/i },
  { label: 'pedidos automatizados por WhatsApp', re: /pedidos?\s+automatizados?\s+por\s+WhatsApp/i },
  { label: 'asistente por WhatsApp', re: /asistente\s+por\s+WhatsApp/i },
  { label: 'herramienta whatsapp-bot', re: /whatsapp-bot/i },
]

const walk = (abs, out = []) => {
  if (!existsSync(abs)) return out
  const st = statSync(abs)
  if (st.isFile()) {
    if (SCAN_EXT.has(abs.slice(abs.lastIndexOf('.')))) out.push(abs)
    return out
  }
  for (const entry of readdirSync(abs)) walk(join(abs, entry), out)
  return out
}

// Quita comentarios de linea (// ...) y de bloque (/* ... */) para no marcar el
// copy prohibido cuando solo aparece citado en un comentario. El "//" de un
// esquema de URL (https://) no abre comentario.
const stripComments = (text, state) => {
  let out = text
  if (state.inBlock) {
    const end = out.indexOf('*/')
    if (end === -1) return ''
    out = out.slice(end + 2)
    state.inBlock = false
  }
  const open = out.lastIndexOf('/*')
  if (open !== -1 && out.indexOf('*/', open + 2) === -1) {
    state.inBlock = true
    out = out.slice(0, open)
  }
  return out
    .replace(/\/\*.*?\*\//g, ' ')
    .replace(/(^|[^:])\/\/.*$/, '$1')
}

const channelFiles = []
for (const target of CHANNEL_SCAN_TARGETS) {
  const abs = join(ROOT, target)
  if (!existsSync(abs)) continue
  walk(abs, channelFiles)
}

const files = []
for (const target of SCAN_TARGETS) {
  const abs = join(ROOT, target)
  if (!existsSync(abs)) continue
  walk(abs, files)
}

// RETIRO-WHATSAPP-BOT — archivos de las superficies vivas que anuncian la
// funcion de bot (marketing, planes, capacitacion, tutoriales, roadmap y docs).
const botFiles = []
for (const target of BOT_SCAN_TARGETS) {
  const abs = join(ROOT, target)
  if (!existsSync(abs)) continue
  walk(abs, botFiles)
}

const problems = []

for (const forbidden of FORBIDDEN_PATHS) {
  const abs = join(ROOT, forbidden)
  if (existsSync(abs)) {
    problems.push(`[archivo] sigue existiendo y debe retirarse: ${forbidden}`)
  }
}

for (const file of files) {
  const rel = relative(ROOT, file).replace(/\\/g, '/')
  const lines = readFileSync(file, 'utf8').split(/\r?\n/)

  lines.forEach((line, idx) => {
    const normalized = line.replace(/\s+/g, ' ')
    if (normalized.includes(FORBIDDEN_SECTION_TEXT)) {
      problems.push(`[seccion] ${rel}:${idx + 1} — texto retirado "${FORBIDDEN_SECTION_TEXT}"`)
    }
    for (const p of FORBIDDEN_PLATFORMS) {
      if (p.ignoreIf && p.ignoreIf.test(line)) continue
      if (p.re.test(line)) {
        problems.push(`[plataforma] ${rel}:${idx + 1} — "${p.label}" en superficie comercial`)
      }
    }
    if (FORBIDDEN_ASSET_REFS.test(line)) {
      problems.push(`[asset] ${rel}:${idx + 1} — referencia a asset de integracion retirado`)
    }
    for (const claim of FORBIDDEN_CLAIMS) {
      if (claim.test(line)) {
        problems.push(`[claim] ${rel}:${idx + 1} — anuncia integraciones/entregables inexistentes`)
      }
    }
  })
}

// EASY-2776 — canal de verificacion/acceso: el copy no debe atribuir el codigo
// a WhatsApp. Se escanea solo CHANNEL_SCAN_TARGETS.
for (const file of channelFiles) {
  const rel = relative(ROOT, file).replace(/\\/g, '/')
  const lines = readFileSync(file, 'utf8').split(/\r?\n/)
  const state = { inBlock: false }

  lines.forEach((rawLine, idx) => {
    const line = stripComments(rawLine, state)
    for (const re of FORBIDDEN_CHANNEL_COPY) {
      if (re.test(line)) {
        problems.push(`[canal] ${rel}:${idx + 1} — el canal de verificacion es SMS, no WhatsApp (${re.source})`)
      }
    }
  })
}

// RETIRO-WHATSAPP-BOT — superficies vivas sin frases de la funcion de bot.
for (const file of botFiles) {
  const rel = relative(ROOT, file).replace(/\\/g, '/')
  const lines = readFileSync(file, 'utf8').split(/\r?\n/)
  const state = { inBlock: false }

  lines.forEach((rawLine, idx) => {
    const line = stripComments(rawLine, state)
    for (const claim of FORBIDDEN_BOT_CLAIMS) {
      if (claim.re.test(line)) {
        problems.push(`[bot] ${rel}:${idx + 1} — anuncia la funcion de bot retirada "${claim.label}"`)
      }
    }
  })
}

if (files.length === 0 || channelFiles.length === 0) {
  console.error('verify-landing-integrity: no se encontraron archivos a escanear (ruta equivocada?)')
  process.exit(2)
}

if (problems.length > 0) {
  console.error('verify-landing-integrity: FALLO — la landing anuncia integraciones no disponibles:\n')
  for (const p of problems) console.error('  - ' + p)
  console.error(
    `\n${problems.length} problema(s) en ${files.length + channelFiles.length + botFiles.length} archivo(s) escaneado(s).`,
  )
  process.exit(1)
}

console.log(
  `verify-landing-integrity: OK — ${files.length} archivo(s) sin plataformas no integradas ` +
    `ni la seccion "Conecta con las apps que ya usas"; ${channelFiles.length} archivo(s) de ` +
    `login/auth sin copy de verificacion por WhatsApp; ${botFiles.length} archivo(s) de ` +
    `marketing/planes/capacitacion/docs sin la funcion WhatsApp Bot.`,
)

