// La primera página de una visita con UTM guarda la sesión en la analítica, aunque
// el navegador llegue sin identificadores. Sin UTM no se envía nada.
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import ts from "typescript";

process.env.NEXT_PUBLIC_ANALYTICS_API_URL = "https://analitica.prueba/api/v1";
process.env.NEXT_PUBLIC_ANALYTICS_API_KEY = "clave-de-prueba";

const almacen = () => {
  const m = new Map();
  return {
    getItem: (k) => m.get(k) ?? null,
    setItem: (k, v) => void m.set(k, String(v)),
    removeItem: (k) => void m.delete(k),
  };
};
const peticiones = [];
globalThis.fetch = async (url, o) => {
  peticiones.push({ url, metodo: o.method, clave: o.headers["X-API-Key"], ...JSON.parse(o.body) });
  return { ok: true, json: async () => ({ success: true }) };
};
globalThis.document = { referrer: "" };
console.log = () => {};

let parametros;
const modulos = {
  react: { useEffect: (f) => f() },
  "next/navigation": { useSearchParams: () => parametros },
};
function cargar(ruta) {
  const fuente = readFileSync(new URL(`../src/${ruta}.ts`, import.meta.url), "utf8");
  const { outputText } = ts.transpileModule(fuente, {
    compilerOptions: { module: ts.ModuleKind.CommonJS, target: ts.ScriptTarget.ES2022 },
  });
  const exports = {};
  new Function("exports", "require", outputText)(exports, (m) => {
    assert.ok(modulos[m], `módulo sin preparar: ${m}`);
    return modulos[m];
  });
  return (modulos[`@/${ruta}`] = exports);
}
cargar("lib/analytics-api");
cargar("lib/user-session");
const { useUTMTracking } = cargar("hooks/useUTMTracking");

function visita(busqueda, nueva = true) {
  if (nueva) {
    globalThis.localStorage = almacen();
    globalThis.sessionStorage = almacen();
  }
  globalThis.window = { location: { pathname: "/es-MX/precios" } };
  parametros = new URLSearchParams(busqueda);
  useUTMTracking();
}

visita("utm_source=prueba&utm_medium=cpc&utm_campaign=c1");
assert.equal(peticiones.length, 1, "la primera página con UTM no guardó la sesión");
const [p] = peticiones;
assert.equal(p.url, "https://analitica.prueba/api/v1/sessions");
assert.equal(p.metodo, "POST");
assert.equal(p.clave, "clave-de-prueba");
assert.equal(p.utm_source, "prueba");
assert.equal(p.landing_page, "/es-MX/precios");
assert.match(p.session_id, /^session_\d+_/);
assert.match(p.user_id, /^user_\d+_/);
assert.equal(p.session_id, sessionStorage.getItem("easyorder_session_id"));

// Otra campaña dentro de la misma visita: mismos identificadores.
visita("utm_source=prueba&utm_campaign=c2", false);
assert.equal(peticiones.length, 2);
assert.equal(peticiones[1].session_id, p.session_id);
assert.equal(peticiones[1].user_id, p.user_id);

visita("");
assert.equal(peticiones.length, 2, "sin UTM no se envía nada");
assert.equal(localStorage.getItem("easyorder_user_id"), null, "sin UTM no se crea identificador");
console.info("Sesión con UTM en la primera página: OK");
