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

// Textos exactos de las secciones retiradas (normalizados sin espacios).
const FORBIDDEN_SECTION_TEXTS = [
  'Conecta con las apps que ya usas',
  // Seccion "Casos de exito" retirada: sus testimonios ya no existen.
  'cierran tranquilos',
  'Taquería El Patrón',
  'Mariscos El Puerto',
]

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
  'src/components/landing/SuccessStories.tsx',
  'public/integraciones',
]

const FORBIDDEN_ASSET_REFS = /@\/assets\/logos\/(Clip_logo|didi_food|facturama|mercado_pago|open_table|rappi|uber_eats|whatsapp)|\/integraciones\//i

// RETIRO-TESTIMONIOS — La landing publicaba prueba social inventada: negocios,
// duenos y metricas que no correspondian a ningun cliente. Este guard falla si
// vuelve cualquiera de los dos conjuntos (los casos de exito de la home y los
// testimonios del componente huerfano), las cuatro citas sin atribucion de
// SegmentTabs, o un enlace a /proximamente.
//
// Los dos componentes NO se borran: se conservan en el repo, inutilizados. Por
// eso el guard no prohibe que existan (seria absurdo, se contradiria con la
// decision de conservarlos): prohibe que se VUELVAN A IMPORTAR, y los salta al
// buscar el contenido fabricado. Si se importan, el contenido vuelve al aire.
//
// La lista de escaneo es PROPIA y no SCAN_TARGETS: src/components/sections
// menciona plataformas de terceros de forma legitima en secciones legacy, y
// arrastrar FORBIDDEN_PLATFORMS hasta ahi romperia el guard de EASY-2754.
//
// Incluye el documento del agente de chat web porque ahi vivia el mismo
// contenido fabricado, servido al visitante como "historias con metricas reales".
const SOCIAL_SCAN_TARGETS = [
  'src/app',
  'src/components/landing',
  'src/components/sections',
  'src/components/shared',
  'src/components/capacitacion',
  'src/content/docs/producto',
  'messages',
  'Docs/11-Awareness-Call-Agent',
  'Docs/12-Web-Chat-Agent',
]

// El documento del agente es Markdown, que SCAN_EXT no cubre.
const SOCIAL_SCAN_EXT = new Set([...SCAN_EXT, '.md', '.json'])

// Archivos conservados a proposito: contienen el contenido fabricado y su propio
// nombre, asi que se saltan al escanear. Lo que no se permite es importarlos.
const ARCHIVED_SOCIAL_FILES = new Set([
  'src/components/landing/SuccessStories.tsx',
  'src/components/sections/Testimonials.tsx',
])

const FORBIDDEN_IMPORTS = [
  { label: 'SuccessStories (seccion de casos de exito retirada)', re: /components\/landing\/SuccessStories/ },
  { label: 'sections/Testimonials (testimonios retirados)', re: /components\/sections\/Testimonials/ },
]


const FORBIDDEN_SOCIAL_PROOF = [
  // Casos de exito de la home (SuccessStories.tsx)
  { label: 'Taquería El Patrón', re: /Taquer[ií]a\s+El\s+Patr[oó]n/i },
  { label: 'Fonda Doña Mary', re: /Fonda\s+Do[ñn]a\s+Mary/i },
  { label: 'Mariscos El Puerto', re: /Mariscos\s+El\s+Puerto/i },
  { label: 'Carlos Mendoza', re: /Carlos\s+Mendoza/i },
  { label: 'Roberto Sánchez', re: /Roberto\s+S[aá]nchez/i },
  // Testimonios del componente huerfano (sections/Testimonials.tsx)
  { label: 'Taquería Los Compadres', re: /Taquer[ií]a\s+Los\s+Compadres/i },
  { label: 'Bistro 88', re: /\bBistro\s+88\b/i },
  { label: 'Grupo Gastronómico DF', re: /Grupo\s+Gastron[oó]mico\s+DF/i },
  { label: 'Carlos Rodríguez', re: /Carlos\s+Rodr[ií]guez/i },
  { label: 'María González', re: /Mar[ií]a\s+Gonz[aá]lez/i },
  { label: 'Roberto Martínez', re: /Roberto\s+Mart[ií]nez/i },
  { label: 'Ana Sofía López', re: /Ana\s+Sof[ií]a\s+L[oó]pez/i },
  { label: 'Diego Fernández', re: /Diego\s+Fern[aá]ndez/i },
  // Citas sin atribucion de SegmentTabs.tsx
  { label: 'cita de pedidos en horas pico', re: /perd[ií]a\s+pedidos\s+en\s+las\s+horas\s+pico/i },
  { label: 'cita de margen por guisado', re: /cu[aá]nto\s+gano\s+con\s+cada\s+guisado/i },
  { label: 'cita de control de inventario', re: /control\s+de\s+inventario\s+me\s+salv[oó]/i },
  { label: 'cita de pagar en la mesa', re: /aman\s+pagar\s+desde\s+su\s+mesa/i },
]

// CIFRAS SIN FUENTE — La landing publicaba numeros que no se pueden verificar
// desde el repo (cuantos restaurantes usan el producto, calificacion promedio,
// tasa de renovacion, volumen de pedidos). No son cifras de negocio
// auditables: son afirmaciones comerciales sin respaldo. El guard falla si
// vuelven al copy visible, a los diccionarios de traduccion o a los guiones de
// los agentes.
//
// No se prohiben las cifras de la propia plataforma (13+ modulos, 50+
// funciones, 24/7) porque se pueden contar en el codigo, ni los precios.
// Los logos de restaurantes se prohiben como grupo porque son marcas reales
// usadas como prueba social: nadie confirmo que sean clientes.
const FORBIDDEN_UNSOURCED_NUMBERS = [
  { label: '"500+" restaurantes', re: /\b500\s*\+/ },
  { label: 'calificacion "4.9/5"', re: /\b4\.9\s*\/\s*5\b/ },
  { label: 'calificacion "4.8/5"', re: /\b4\.8\s*\/\s*5\b/ },
  { label: '"4.9 de calificacion"', re: /\b4\.9\s+de\s+calificaci/i },
  { label: '"97%" de renovacion', re: /\b97\s*%/ },
  { label: '"10K+" pedidos', re: /\b10\s*K\s*\+/ },
  { label: '"50+" restaurantes', re: /\b50\s*\++\s+restaurantes/i },
  { label: 'logos de restaurantes como prueba social', re: /\/restaurantes\// },
  { label: 'aggregateRating inventado en JSON-LD', re: /\baggregateRating\b/ },
  // La barra de stats del hero (cierre promedio, comisiones ocultas, trial
  // gratis) se retiro: son cifras de promesa comercial sin medicion. Solo se
  // prohibe la etiqueta que delataba esa barra: "comisiones ocultas" y "trial
  // gratis" son copy de producto legitimo y viven en otras paginas.
  { label: 'barra de stats del hero (cierre promedio)', re: /Cierre promedio|Average close/ },
]

// /proximamente ya no debe enlazarse desde el sitio: el redirect de
// next.config.mjs la manda al home, pero un enlace vivo volveria a anunciar
// funciones que no existen. No se prohibe el token suelto porque next.config.mjs
// (fuera de estos targets) lo necesita como `source` del redirect.
const FORBIDDEN_ROUTE_LINKS = [
  { label: 'enlace a /proximamente', re: /["']\/proximamente["'/]/ },
]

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

const walk = (abs, out = [], ext = SCAN_EXT) => {
  if (!existsSync(abs)) return out
  const st = statSync(abs)
  if (st.isFile()) {
    if (ext.has(abs.slice(abs.lastIndexOf('.')))) out.push(abs)
    return out
  }
  for (const entry of readdirSync(abs)) walk(join(abs, entry), out, ext)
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

// RETIRO-TESTIMONIOS — superficies de marketing y el documento del agente de chat
// web, donde vivia cargado el mismo contenido fabricado.
const socialFiles = []
for (const target of SOCIAL_SCAN_TARGETS) {
  const abs = join(ROOT, target)
  if (!existsSync(abs)) continue
  walk(abs, socialFiles, SOCIAL_SCAN_EXT)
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
    for (const text of FORBIDDEN_SECTION_TEXTS) {
      if (normalized.includes(text)) {
        problems.push(`[seccion] ${rel}:${idx + 1} — texto retirado "${text}"`)
      }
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

// RETIRO-TESTIMONIOS — sin prueba social inventada ni enlaces a /proximamente.
// Los archivos archivados se saltan: contienen el contenido fabricado a proposito
// y quedan inutilizados, no eliminados.
for (const file of socialFiles) {
  const rel = relative(ROOT, file).replace(/\\/g, '/')
  if (ARCHIVED_SOCIAL_FILES.has(rel)) continue
  const lines = readFileSync(file, 'utf8').split(/\r?\n/)
  const state = { inBlock: false }

  lines.forEach((rawLine, idx) => {
    const line = stripComments(rawLine, state)
    for (const imp of FORBIDDEN_IMPORTS) {
      if (imp.re.test(line)) {
        problems.push(`[import] ${rel}:${idx + 1} — vuelve a importar ${imp.label}`)
      }
    }
    for (const claim of FORBIDDEN_SOCIAL_PROOF) {
      if (claim.re.test(line)) {
        problems.push(`[prueba-social] ${rel}:${idx + 1} — testimonio o caso inventado "${claim.label}"`)
      }
    }
    for (const link of FORBIDDEN_ROUTE_LINKS) {
      if (link.re.test(line)) {
        problems.push(`[ruta] ${rel}:${idx + 1} — ${link.label}`)
      }
    }
    for (const cifra of FORBIDDEN_UNSOURCED_NUMBERS) {
      if (cifra.re.test(line)) {
        problems.push(`[cifra-sin-fuente] ${rel}:${idx + 1} — ${cifra.label}`)
      }
    }
  })
}

const scannedTotal = files.length + channelFiles.length + botFiles.length + socialFiles.length

if (files.length === 0 || channelFiles.length === 0 || socialFiles.length === 0) {
  console.error('verify-landing-integrity: no se encontraron archivos a escanear (ruta equivocada?)')
  process.exit(2)
}

if (problems.length > 0) {
  console.error('verify-landing-integrity: FALLO — el sitio publica contenido o rutas retiradas:\n')
  for (const p of problems) console.error('  - ' + p)
  console.error(`\n${problems.length} problema(s) en ${scannedTotal} archivo(s) escaneado(s).`)
  process.exit(1)
}

console.log(
  `verify-landing-integrity: OK — ${files.length} archivo(s) sin plataformas no integradas ` +
    `ni la seccion "Conecta con las apps que ya usas"; ${channelFiles.length} archivo(s) de ` +
    `login/auth sin copy de verificacion por WhatsApp; ${botFiles.length} archivo(s) de ` +
    `marketing/planes/capacitacion/docs sin la funcion WhatsApp Bot; ${socialFiles.length} ` +
    `archivo(s) sin testimonios inventados ni enlaces a /proximamente.`,
)

