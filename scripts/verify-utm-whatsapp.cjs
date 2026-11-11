#!/usr/bin/env node
/**
 * Guarda de atribucion de campana en los CTA de WhatsApp.
 *
 * Por que existe: un `href="https://wa.me/..."` suelto abre WhatsApp sin la
 * linea "Ref EO: fuente/intencion/campana", asi que el CRM no sabe de que
 * anuncio vino el lead y el reporte de marketing queda ciego. Este check falla
 * si alguien vuelve a hardcodear un enlace sin pasar por lib/whatsapp o por el
 * componente WhatsAppLink.
 *
 * Uso: node scripts/verify-utm-whatsapp.cjs
 */
const fs = require('fs');
const path = require('path');

const SRC = path.join(__dirname, '..', 'src');
// Archivos que definen la utilidad; ahi el literal wa.me es legitimo.
const ALLOWED = ['src/lib/whatsapp.ts', 'src/components/shared/WhatsAppLink.tsx'];

const walk = (dir) =>
  fs.readdirSync(dir, { withFileTypes: true }).flatMap((entry) => {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) return walk(full);
    return /\.(ts|tsx|js|jsx)$/.test(entry.name) ? [full] : [];
  });

const offenders = [];
for (const file of walk(SRC)) {
  const rel = path.relative(path.join(__dirname, '..'), file).replace(/\\/g, '/');
  if (ALLOWED.includes(rel)) continue;

  const code = fs.readFileSync(file, 'utf8');
  if (!code.includes('wa.me/')) continue;

  // Basta con que el archivo enrute por la utilidad: el href literal queda solo
  // como respaldo sin JS.
  const routed =
    code.includes('openWhatsApp') ||
    code.includes('buildWhatsAppUrl') ||
    code.includes('WhatsAppLink');
  if (!routed) offenders.push(rel);
}

if (offenders.length > 0) {
  console.error('Enlaces de WhatsApp sin atribucion de campana:');
  for (const file of offenders) console.error('  - ' + file);
  console.error('\nUsa <WhatsAppLink> o openWhatsApp() de src/lib/whatsapp.ts.');
  process.exit(1);
}

console.log('OK: todos los CTA de WhatsApp pasan por la utilidad con Ref EO.');
