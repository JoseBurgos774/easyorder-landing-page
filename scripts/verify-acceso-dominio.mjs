// En easyorder.app, /login, /auth y la ventana de acceso llevan a easyorder.mx,
// donde la sesión se puede guardar. En easyorder.mx no se redirige a ningún sitio.
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import ts from "typescript";

const redirigidas = [];
const modulos = {
  "next-intl/middleware": { default: () => () => ({ pasa: true, cookies: { set() {} } }) },
  "next-intl/routing": { defineRouting: (r) => r },
  "next/server": { NextResponse: { redirect: (u) => { redirigidas.push(String(u)); return { a: String(u) }; } } },
};
function cargar(ruta) {
  const fuente = readFileSync(new URL(`../src/${ruta}.ts`, import.meta.url), "utf8");
  const { outputText } = ts.transpileModule(fuente, {
    compilerOptions: { module: ts.ModuleKind.CommonJS, target: ts.ScriptTarget.ES2022, esModuleInterop: true },
  });
  const exports = {};
  new Function("exports", "require", outputText)(exports, (m) => {
    assert.ok(modulos[m], `módulo sin preparar: ${m}`);
    return { __esModule: true, ...modulos[m] };
  });
  return (modulos[`@/${ruta}`] = exports);
}
cargar("i18n/routing");
let acceso;
try { acceso = cargar("lib/auth/dominio-acceso"); } catch { /* versión sin el arreglo */ }
const proxy = cargar("proxy").default;

function pide(url, idioma) {
  const u = new URL(url);
  u.clone = () => { const c = new URL(u); return c; };
  return proxy({
    headers: new Headers({ host: u.host }),
    nextUrl: u,
    cookies: { get: () => (idioma ? { value: idioma } : undefined), set() {} },
  }).a ?? null;
}

const casos = [
  ["https://easyorder.app/login", "https://easyorder.mx/en/login"],
  ["https://easyorder.app/es-MX/login?next=%2Fx", "https://easyorder.mx/es-MX/login?next=%2Fx"],
  ["https://easyorder.app/en/auth?utm_source=a", "https://easyorder.mx/en/auth?utm_source=a"],
  ["https://easyorder.app/en/auth/", "https://easyorder.mx/en/auth/"],
  ["https://stage.easyorder.app/en/login", "https://stage.easyorder.mx/en/login"],
  // La vuelta de Google y Facebook se queda en su dominio.
  ["https://easyorder.app/en/auth/google/callback", null],
  ["https://easyorder.app/es-MX/precios", null],
  ["https://easyorder.mx/es-MX/login", null],
  ["https://easyorder.mx/en/auth", null],
];
for (const [de, a] of casos) assert.equal(pide(de), a, de);
assert.equal(pide("https://easyorder.app/login", "es-MX"), "https://easyorder.mx/es-MX/login", "respeta el idioma elegido");
assert.equal(pide("https://easyorder.app/login", "https://malo.example"), "https://easyorder.mx/en/login", "un idioma desconocido no entra en la dirección");

const { urlDeAcceso } = acceso;
const en = (hostname, pathname, search = "") => ({ hostname, pathname, search });
assert.equal(urlDeAcceso(en("easyorder.mx", "/es-MX"), null), null);
assert.equal(urlDeAcceso(en("localhost", "/en"), null), null);
assert.equal(urlDeAcceso(en("easyorder.app", "/es-MX/precios"), null), "https://easyorder.mx/es-MX/auth");
assert.equal(
  urlDeAcceso(en("easyorder.app", "/en"), '{"utm_source":"tiktok","utm_medium":null,"otro":"x"}'),
  "https://easyorder.mx/en/auth?utm_source=tiktok",
);
assert.equal(urlDeAcceso(en("easyorder.app", "/en", "?utm_source=b"), "{roto"), "https://easyorder.mx/en/auth?utm_source=b");
const modal = readFileSync(new URL("../src/contexts/AuthModalContext.tsx", import.meta.url), "utf8");
assert.match(modal, /const openModal = \(\) => \{[^}]*urlDeAcceso\(/, "la ventana de acceso no usa el dominio de la sesión");
console.info("Acceso en el dominio de la sesión: OK");
