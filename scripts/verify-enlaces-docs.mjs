// Cada enlace /docs/... de una página del centro de ayuda tiene que llevar a una página que exista.
import { existsSync, readdirSync, readFileSync } from "node:fs";

const base = "src/content/docs";
const rotos = [];
const paginas = readdirSync(base, { recursive: true })
  .filter((f) => f.endsWith(".mdx"))
  .map((f) => `${base}/${f}`);
if (paginas.length === 0) throw new Error(`No hay páginas en ${base}`);
for (const f of paginas) {
  for (const [, ruta] of readFileSync(f, "utf8").matchAll(/\]\(\/docs\/([^)#?\s]+)/g)) {
    if (!existsSync(`${base}/${ruta}.mdx`)) rotos.push(`${f} -> /docs/${ruta}`);
  }
}
if (rotos.length) {
  console.error("Enlaces rotos en el centro de ayuda:\n" + rotos.join("\n"));
  process.exit(1);
}
console.log(`Enlaces del centro de ayuda: ${paginas.length} páginas, 0 rotos`);
