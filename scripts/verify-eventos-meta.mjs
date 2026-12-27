// Cada acción sale una vez, con identificador propio y el mismo en el navegador y en el servidor.
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import ts from "typescript";

const modulos = {
  "./analytics-api": { analyticsAPI: { sendLead: async () => ({}) } },
  "./user-session": {
    getSessionId: () => "sesion",
    getUserId: () => "usuario",
    getUserData: () => ({}),
    getUTMData: () => ({}),
  },
};
const pixel = [];
const servidor = [];
globalThis.window = { fbq: (...a) => pixel.push(a), location: { href: "https://easyorder.mx/" } };
globalThis.document = { cookie: "" };
globalThis.fetch = async (_url, o) => {
  servidor.push(JSON.parse(o.body));
  return { json: async () => ({ success: true }) };
};
function cargar(nombre) {
  const fuente = readFileSync(new URL(`../src/lib/${nombre}.ts`, import.meta.url), "utf8");
  const { outputText } = ts.transpileModule(fuente, { compilerOptions: { module: ts.ModuleKind.CommonJS, target: ts.ScriptTarget.ES2022 } });
  const exports = {};
  new Function("exports", "require", outputText)(exports, (m) => modulos[m]);
  return (modulos[`./${nombre}`] = exports);
}
const { trackFBEvent, trackFBCustomEvent } = cargar("facebook-pixel");
const { trackCBQEvent, trackCBQCustomEvent } = cargar("signals-gateway");

trackFBEvent("Lead");
trackFBEvent("Lead");
assert.equal(pixel.length, 2);
const ids = pixel.map((e) => e[3].eventID);
assert.notEqual(ids[0], ids[1], "dos eventos no comparten identificador");
assert.ok(!ids.includes("usuario"), "el identificador no es el del usuario");
assert.deepEqual(servidor.map((e) => e.eventId), ids, "navegador y servidor comparten identificador");

trackCBQEvent("Lead");
assert.equal(pixel.length, 2, "la misma acción por la otra vía no se repite");
trackCBQCustomEvent("SoloGateway");
trackFBCustomEvent("SoloGateway");
assert.equal(pixel.length, 3, "un evento que solo salía por la pasarela sigue saliendo");
trackFBEvent("Contact", {}, "fijo");
assert.equal(pixel.at(-1)[3].eventID, "fijo");
console.log("Eventos de Meta: OK");
