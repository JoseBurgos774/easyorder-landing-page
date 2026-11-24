#!/usr/bin/env node
// Verifica consistencia de marca: la marca debe escribirse siempre "easy order"
// (dos palabras, minusculas). Uso:
//   node scripts/verify-brand-consistency.mjs
// Sale con codigo distinto de cero si encuentra alguna variante prohibida en
// texto visible para el usuario.

import fs from 'node:fs'
import path from 'node:path'

const ROOT = process.cwd()

const SCAN_DIRS = ['src/app', 'src/components', 'src/content', 'src/data', 'src/lib']
const SCAN_FILES = ['public/manifest.json', 'public/sw.js']
const EXTENSIONS = new Set(['.ts', '.tsx', '.js', '.jsx', '.mdx', '.json', '.html', '.css'])

// Archivos legacy/muertos: no se sirven al usuario (no son alcanzables desde
// src/app) y estan archivados en el repo. Ver CLAUDE.md.
const EXCLUDE = new Set([
  'src/App.jsx',
  'src/components/Blog.jsx',
  'src/components/CarameloFlotante.jsx',
  'src/components/Carrusel.jsx',
  'src/components/FAQ.jsx',
  'src/components/Footer.jsx',
  'src/components/Funcionamiento/Carrito.jsx',
  'src/components/Funcionamiento/Menu.jsx',
  'src/components/Funcionamiento/OrdenPreparacion.jsx',
  'src/components/Funcionamiento/Pagar.jsx',
  'src/components/Funcionamiento/PagoRealizado.jsx',
  'src/components/Funcionamiento/Recomendaciones.jsx',
  'src/components/Funcionamiento/ScannerQR.jsx',
  'src/components/Industrias.jsx',
  'src/components/Navbar.jsx',
  'src/components/PlanSelector.tsx',
  'src/components/SeccionBeneficios.jsx',
  'src/components/SeccionCaracteristicas.jsx',
  'src/components/SeccionContacto.jsx',
  'src/components/SeccionFuncionamiento.jsx',
  'src/components/SeccionHero.jsx',
  'src/components/SeccionPrecios.jsx',
  'src/components/SeccionSlogan.jsx',
  'src/components/auth/CountryCodeSelect.tsx',
  'src/components/chat/ChatWidget.tsx',
  'src/components/chat/index.ts',
  'src/components/chat/socket.ts',
  'src/components/chat/types.ts',
  'src/components/demo/AdminDemo.tsx',
  'src/components/demo/ChartMockup.tsx',
  'src/components/demo/ClienteDemo.tsx',
  'src/components/demo/DemoWrapper.tsx',
  'src/components/demo/FiltersTabs.tsx',
  'src/components/demo/MenuScreen.tsx',
  'src/components/demo/MetricCard.tsx',
  'src/components/demo/OrderScreen.tsx',
  'src/components/demo/PaymentOverlay.tsx',
  'src/components/demo/PaymentScreen.tsx',
  'src/components/demo/ProductCard.tsx',
  'src/components/demo/RoleSelectorModal.tsx',
  'src/components/demo/SucursalesTabs.tsx',
  'src/components/demo/admin-views/DashboardView.tsx',
  'src/components/demo/admin-views/EstadisticasProductosView.tsx',
  'src/components/demo/admin-views/MesasView.tsx',
  'src/components/demo/admin-views/PersonalView.tsx',
  'src/components/demo/admin-views/SucursalesView.tsx',
  'src/components/demo/mesas/MesasMapDemo.tsx',
  'src/components/landing/DownloadSection.tsx',
  'src/components/sections/DemoForm.tsx',
  // RETIRO-TESTIMONIOS — se conserva en el repo sin uso (ver CLAUDE.md). Se
  // queda fuera del escaneo de marca igual que los demas archivos archivados.
  'src/components/sections/Testimonials.tsx',
  'src/contexts/DemoContext.tsx',
  'src/data/BlogData.json',
  'src/data/FaqData.json',
  'src/data/PreciosData.json',
  'src/data/beneficiosData.json',
  'src/data/carruselBeneficiosData.json',
  'src/data/demoMockup.ts',
  'src/data/funcionamientoPersonalData.json',
  'src/lib/hooks/useGoogleAuth.ts',
])

// Variantes prohibidas (case-sensitive, con limite de palabra). La marca es
// siempre "easy order" en minusculas, incluso al inicio de frase o en titulos.
const FORBIDDEN = [
  { label: 'EasyOrder', re: /\bEasyOrder\b/g },
  { label: 'Easy Order', re: /\bEasy Order\b/g },
  { label: 'EASYORDER', re: /\bEASYORDER\b/g },
  { label: 'EASY ORDER', re: /\bEASY ORDER\b/g },
  { label: 'Easyorder', re: /\bEasyorder\b/g },
  { label: 'easyOrder', re: /\beasyOrder\b/g },
  { label: 'Easy order', re: /\bEasy order\b/g },
]

// Nombres tecnicos que no son copy visible y no deben marcarse.
const ALLOWLINE = [
  /\bEasyOrderApp\b/,
  /\bEasyOrderRoutes\b/,
  /X-EasyOrder-App/,
  /Easyorder?_?[Ee]structura/,
]

// Referencias a archivos de assets (logo, video, css). El nombre del archivo es
// un identificador tecnico, no texto visible.
const ASSET_REF = /\bEasyOrder\b(?=\.(?:png|jpe?g|jfif|svg|webp|avif|gif|mp4|webm|mov|ico|css|scss|js|cjs|mjs)\b)/g

const rel = (p) => path.relative(ROOT, p).split(path.sep).join('/')

function collectFiles() {
  const files = []
  const visit = (target) => {
    const abs = path.join(ROOT, target)
    if (!fs.existsSync(abs)) return
    const stat = fs.statSync(abs)
    if (stat.isFile()) {
      if (EXTENSIONS.has(path.extname(abs))) files.push(abs)
      return
    }
    for (const entry of fs.readdirSync(abs, { withFileTypes: true })) {
      const child = path.join(target, entry.name)
      if (EXCLUDE.has(child.split(path.sep).join('/'))) continue
      if (entry.isDirectory()) visit(child)
      else if (EXTENSIONS.has(path.extname(entry.name))) files.push(path.join(ROOT, child))
    }
  }
  for (const dir of SCAN_DIRS) visit(dir)
  for (const file of SCAN_FILES) visit(file)
  return files.sort()
}

// Quita comentarios: /* ... */ (incluidos los de varias lineas), // ... y
// <!-- ... -->. El "//" de un esquema de URL (https://) no abre comentario.
function stripComments(line, state) {
  let text = line
  if (state.inBlock) {
    const end = text.indexOf('*/')
    if (end === -1) return ''
    text = text.slice(end + 2)
    state.inBlock = false
  }
  const open = text.lastIndexOf('/*')
  if (open !== -1 && text.indexOf('*/', open + 2) === -1) {
    state.inBlock = true
    text = text.slice(0, open)
  }
  return text
    .replace(/\/\*.*?\*\//g, ' ')
    .replace(/<!--.*?-->/g, ' ')
    .replace(/(^|[^:])\/\/.*$/, '$1')
}

function isImportLike(line) {
  const trimmed = line.trim()
  return /^(?:import|export)\b/.test(trimmed) || /^\}?\s*from\s+['"]/.test(trimmed)
}

const violations = []
let scanned = 0

for (const file of collectFiles()) {
  const relative = rel(file)
  const content = fs.readFileSync(file, 'utf8')
  const lines = content.split(/\r?\n/)
  const state = { inBlock: false }
  scanned += 1
  lines.forEach((rawLine, index) => {
    const line = stripComments(rawLine, state)
    if (!line.trim()) return
    if (isImportLike(line)) return
    if (ALLOWLINE.some((re) => re.test(line))) return
    const candidate = line.replace(ASSET_REF, '')
    for (const { re } of FORBIDDEN) {
      re.lastIndex = 0
      if (re.test(candidate)) {
        violations.push(`${relative}:${index + 1}: ${rawLine.trim()}`)
        break
      }
    }
  })
}

if (violations.length > 0) {
  console.error(`Brand name inconsistente: ${violations.length} ocurrencia(s). Usa "easy order".\n`)
  for (const violation of violations) console.error(violation)
  console.error(`\nFAIL: ${violations.length} ocurrencia(s) en ${scanned} archivos escaneados.`)
  process.exit(1)
}

console.log(`OK: marca consistente "easy order" (${scanned} archivos escaneados, 0 violaciones).`)
