// Versiones mínimas que corrigen avisos críticos: nada del lock puede quedar por debajo.
// maplibre-gl: GHSA-jrc7-96c5-q579 (corregido en 5.24.1).
import { readFileSync } from "node:fs";

const MINIMAS = { "maplibre-gl": "5.24.1", "cross-spawn": "7.1.0", "form-data": "4.0.6" };
const menor = (a, b) => {
  const [x, y] = [a, b].map((v) => v.split("-")[0].split(".").map(Number));
  for (let i = 0; i < 3; i++) if (x[i] !== y[i]) return x[i] < y[i];
  return false;
};
const leer = (f) => JSON.parse(readFileSync(new URL(`../${f}`, import.meta.url), "utf8"));
const paquetes = Object.entries(leer("package-lock.json").packages);
const mal = [];
for (const [nombre, minima] of Object.entries(MINIMAS)) {
  const instalados = paquetes.filter(([ruta]) => ruta.endsWith(`node_modules/${nombre}`));
  if (nombre === "maplibre-gl" && instalados.length === 0) mal.push("maplibre-gl no está en el lock");
  for (const [ruta, { version }] of instalados)
    if (menor(version, minima)) mal.push(`${ruta} ${version} (mínimo ${minima})`);
}
// El rango declarado tampoco puede permitir volver a la versión con el aviso.
const rango = leer("package.json").dependencies["maplibre-gl"].replace(/^[\^~]/, "");
if (menor(rango, MINIMAS["maplibre-gl"])) mal.push(`package.json admite maplibre-gl ${rango}`);
if (mal.length) {
  console.error("Dependencias con avisos críticos:\n" + mal.join("\n"));
  process.exit(1);
}
console.log("Dependencias: sin versiones con avisos críticos conocidos");
