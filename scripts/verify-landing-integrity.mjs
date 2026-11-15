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
const FORBIDDEN_PATHS = [
  'src/components/landing/Integrations.tsx',
  'src/components/landing/SuccessStories.tsx',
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

if (files.length === 0 || channelFiles.length === 0) {
  console.error('verify-landing-integrity: no se encontraron archivos a escanear (ruta equivocada?)')
  process.exit(2)
}

if (problems.length > 0) {
  console.error('verify-landing-integrity: FALLO — la landing anuncia integraciones no disponibles:\n')
  for (const p of problems) console.error('  - ' + p)
  console.error(
    `\n${problems.length} problema(s) en ${files.length + channelFiles.length} archivo(s) escaneado(s).`,
  )
  process.exit(1)
}

console.log(
  `verify-landing-integrity: OK — ${files.length} archivo(s) sin plataformas no integradas ` +
    `ni la seccion "Conecta con las apps que ya usas"; ${channelFiles.length} archivo(s) de ` +
    `login/auth sin copy de verificacion por WhatsApp.`,
)

