/**
 * Generador del sitemap de la landing.
 *
 * Se escribe a mano en lugar de usar `next-sitemap` porque esa libreria no
 * entiende el esquema `[locale]` de next-intl: descubre las rutas del build
 * (/es-MX/..., /en/...) y ademas reescribe los `alternateRefs` de cada URL,
 * dejando los tres hreflang apuntando al mismo destino.
 *
 * Aqui el listado es explicito: cada pagina declara su pathname publico en
 * cada mercado, y cada URL del sitemap lleva su par hreflang cruzado.
 *
 *   easyorder.mx   -> es-MX, rutas en espanol (/precios, /funciones)
 *   easyorder.app  -> en,    rutas en ingles   (/pricing, /features)
 */

import { writeFileSync } from "node:fs";
import { join } from "node:path";

const DOMINIOS = {
  "es-MX": "https://easyorder.mx",
  en: "https://easyorder.app",
};

/** Rutas indexables, con su pathname publico en cada mercado. */
const PAGINAS = [
  { es: "/", en: "/", priority: 1.0, changefreq: "daily" },
  { es: "/precios", en: "/pricing", priority: 0.9, changefreq: "weekly" },
  { es: "/funciones", en: "/features", priority: 0.85, changefreq: "weekly" },
  { es: "/descarga", en: "/download", priority: 0.85, changefreq: "weekly" },
  { es: "/centro-de-ayuda", en: "/help-center", priority: 0.7, changefreq: "weekly" },
  { es: "/status", en: "/status", priority: 0.5, changefreq: "daily" },
  { es: "/politica-privacidad", en: "/privacy-policy", priority: 0.3, changefreq: "monthly" },
  { es: "/terminos-condiciones", en: "/terms-and-conditions", priority: 0.3, changefreq: "monthly" },
  { es: "/cookies", en: "/cookies", priority: 0.3, changefreq: "monthly" },
];

const lastmod = new Date().toISOString();

function escapar(valor) {
  return valor.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
}

/**
 * hreflang cruzado: cada URL declara su version en el otro mercado.
 * x-default apunta al sitio global (.app), que es el que debe servirse a quien
 * no coincida con ninguno de los dos idiomas.
 */
/**
 * Los dos idiomas viven en los DOS dominios y el prefijo de la URL es
 * obligatorio (localePrefix "always"), asi que cada pagina tiene cuatro URLs:
 * espanol e ingles en cada mercado. Se declaran las cuatro para que Google
 * no tenga que descubrir el cambio de idioma por su cuenta.
 */
function urlsDe(pagina) {
  const mx = DOMINIOS["es-MX"];
  const app = DOMINIOS.en;
  return [
    { loc: `${mx}/es-MX${pagina.es === "/" ? "" : pagina.es}`, mercado: "es-MX" },
    { loc: `${mx}/en${pagina.en === "/" ? "" : pagina.en}`, mercado: "en" },
    { loc: `${app}/es-MX${pagina.es === "/" ? "" : pagina.es}`, mercado: "es-MX" },
    { loc: `${app}/en${pagina.en === "/" ? "" : pagina.en}`, mercado: "en" },
  ];
}

function alternatesDe(pagina) {
  return [
    { hreflang: "es-MX", href: `${DOMINIOS["es-MX"]}/es-MX${pagina.es === "/" ? "" : pagina.es}` },
    { hreflang: "en", href: `${DOMINIOS["es-MX"]}/en${pagina.en === "/" ? "" : pagina.en}` },
    { hreflang: "x-default", href: `${DOMINIOS.en}/en${pagina.en === "/" ? "" : pagina.en}` },
  ];
}

function entradaUrl(loc, pagina) {
  const alternates = alternatesDe(pagina)
    .map(
      (a) =>
        `    <xhtml:link rel="alternate" hreflang="${a.hreflang}" href="${escapar(a.href)}"/>`
    )
    .join("\n");

  return [
    "  <url>",
    `    <loc>${escapar(loc)}</loc>`,
    `    <lastmod>${lastmod}</lastmod>`,
    `    <changefreq>${pagina.changefreq}</changefreq>`,
    `    <priority>${pagina.priority.toFixed(1)}</priority>`,
    alternates,
    "  </url>",
  ].join("\n");
}

const entradas = [];

for (const pagina of PAGINAS) {
  for (const { loc } of urlsDe(pagina)) {
    entradas.push(entradaUrl(loc, pagina));
  }
}

const xml = [
  '<?xml version="1.0" encoding="UTF-8"?>',
  '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"',
  '        xmlns:xhtml="http://www.w3.org/1999/xhtml">',
  ...entradas,
  "</urlset>",
  "",
].join("\n");

const destino = join(process.cwd(), "public", "sitemap.xml");
writeFileSync(destino, xml, "utf8");

console.log(`sitemap: ${entradas.length} URLs escritas en public/sitemap.xml`);
