import { NextResponse } from "next/server";

/**
 * GET /api/diagnostico — ¿el runtime ve las variables de servidor?
 *
 * Existe porque poner las variables en el panel de despliegue y verlas ahí no
 * garantiza que el proceso las reciba: si el entorno de cómputo no se recrea,
 * siguen vacías y la página muestra "precio no disponible" sin decir por qué.
 *
 * No expone valores: solo si la variable existe y, para las URLs, el host. Con eso
 * se distingue "no configurada" de "configurada apuntando a otro lado", que son
 * problemas distintos y se arreglan en lugares distintos.
 */

export const dynamic = "force-dynamic";
export const revalidate = 0;

const sinEspacios = (valor: string | undefined) => String(valor ?? "").trim();

const hostDe = (url: string) => {
  if (!url) return null;
  try {
    return new URL(url).host;
  } catch {
    // Una URL sin esquema es un error de configuración frecuente ("dev-api..." en
    // lugar de "https://dev-api..."): se reporta distinto de "vacía".
    return "URL_INVALIDA";
  }
};

export async function GET() {
  const core = sinEspacios(process.env.CORE_SERVICE_URL);
  const stripe = sinEspacios(process.env.STRIPE_SERVICE_URL);
  const secreto = sinEspacios(process.env.INTERNAL_MICROSERVICES_SECRET);

  return NextResponse.json(
    {
      core: { configurada: !!core, host: hostDe(core) },
      stripe: { configurada: !!stripe, host: hostDe(stripe) },
      secreto: { configurada: !!secreto },
      entorno: process.env.NODE_ENV ?? null,
      revisadoEn: new Date().toISOString(),
    },
    { headers: { "Cache-Control": "no-store" } },
  );
}
