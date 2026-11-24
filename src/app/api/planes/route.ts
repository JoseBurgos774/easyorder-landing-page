/**
 * GET /api/planes — catálogo de planes para la landing.
 *
 * La tabla `planes` de easyorder-core es la ÚNICA fuente de precios (C3). El
 * navegador no puede llamar a core directamente porque la llave interna no debe
 * salir del servidor, así que este handler hace de intermediario y devuelve solo
 * lo que la landing necesita mostrar.
 *
 * Si core no responde se devuelve 503 y la UI muestra el precio como "no
 * disponible" en vez de un monto viejo escrito en el código.
 */

import { NextResponse } from "next/server";
import { getCoreServiceUrl, llamarServicio } from "@/lib/serviciosInternos";

// Se ejecuta en runtime, nunca en el build: en el build no hay core configurado y
// la respuesta quedaría congelada en 503.
export const dynamic = "force-dynamic";
export const revalidate = 0;

// Cache corto en memoria del proceso: los precios cambian poco y esta ruta se
// pide en cada visita a /precios y a la home. Evita golpear core por visitante.
const TTL_MS = Number(process.env.PLANES_CACHE_TTL_MS) || 60_000;

interface CacheEntry {
  at: number;
  payload: unknown;
}

let cache: CacheEntry | null = null;

export interface CicloPublico {
  precio: number;
  disponible: boolean;
}

export interface PlanPublico {
  clave: string;
  nombre: string;
  descripcion: string | null;
  orden: number;
  trial_days: number;
  moneda: string;
  ciclos: {
    mensual: CicloPublico;
    anual: CicloPublico;
  };
}

interface PlanCore {
  clave?: string;
  nombre?: string;
  descripcion?: string | null;
  orden?: number;
  trial_days?: number;
  moneda?: string;
  ciclos?: {
    mensual?: { precio?: number; stripe_price_id?: string | null };
    anual?: { precio?: number; stripe_price_id?: string | null };
  };
}

const construirCiclo = (
  ciclo: { precio?: number; disponible?: boolean; stripe_price_id?: string | null } | undefined,
): CicloPublico => ({
  precio: Number.isFinite(Number(ciclo?.precio)) ? Number(ciclo?.precio) : 0,
  // El endpoint público manda `disponible` ya calculado (y no expone el price id).
  // Se acepta también `stripe_price_id` para no romper si algún día llega del
  // catálogo interno: comprar exige un price de Stripe, sin él el ciclo no es
  // comprable.
  disponible:
    typeof ciclo?.disponible === "boolean"
      ? ciclo.disponible
      : Boolean(ciclo?.stripe_price_id),
});

export async function GET() {
  const ahora = Date.now();
  if (cache && ahora - cache.at < TTL_MS) {
    return NextResponse.json(cache.payload, {
      headers: { "x-catalogo": "cache" },
    });
  }

  const respuesta = await llamarServicio<{ planes?: PlanCore[]; moneda?: string }>({
    // Endpoint público: la landing solo pinta precios, así que no necesita la llave
    // interna. Se usa `NEXT_PUBLIC_API_URL` como respaldo porque esa variable sí
    // llega al build (está verificada en el bundle); `CORE_SERVICE_URL` queda como
    // preferente por si el entorno la define.
    baseUrl: getCoreServiceUrl(),
    path: "/api/billing/v1/planes-publicos",
    service: "core (catálogo de planes)",
    sinLlave: true,
  });

  if (!respuesta.ok) {
    console.error(
      `[planes] No se pudo obtener el catálogo: ${respuesta.errorCode} ${respuesta.error ?? ""}`,
    );
    return NextResponse.json(
      {
        error:
          "No pudimos cargar los precios en este momento. Intenta de nuevo en unos minutos.",
        code: "PRECIOS_NO_DISPONIBLES",
      },
      { status: 503, headers: { "Cache-Control": "no-store" } },
    );
  }

  const planesCore = Array.isArray(respuesta.data?.planes)
    ? respuesta.data.planes
    : null;

  if (!planesCore) {
    console.error("[planes] core respondió el catálogo con un formato inesperado");
    return NextResponse.json(
      {
        error:
          "No pudimos cargar los precios en este momento. Intenta de nuevo en unos minutos.",
        code: "PRECIOS_NO_DISPONIBLES",
      },
      { status: 503, headers: { "Cache-Control": "no-store" } },
    );
  }

  const planes: PlanPublico[] = planesCore
    .filter((plan) => Boolean(plan?.clave))
    .map((plan) => ({
      clave: String(plan.clave),
      nombre: plan.nombre || String(plan.clave),
      descripcion: plan.descripcion || null,
      orden: Number(plan.orden) || 0,
      trial_days: Number(plan.trial_days) || 0,
      moneda: plan.moneda || respuesta.data?.moneda || "MXN",
      ciclos: {
        mensual: construirCiclo(plan.ciclos?.mensual),
        anual: construirCiclo(plan.ciclos?.anual),
      },
    }));

  const payload = {
    planes,
    moneda: respuesta.data?.moneda || "MXN",
    actualizadoEn: new Date(ahora).toISOString(),
  };

  cache = { at: ahora, payload };

  return NextResponse.json(payload, {
    headers: { "x-catalogo": "core", "Cache-Control": "no-store" },
  });
}
