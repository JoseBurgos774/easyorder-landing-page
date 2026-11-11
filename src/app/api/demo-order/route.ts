/**
 * API Route proxy hacia easyorder-demo-form-service (CRM-1589).
 *
 * Evita exponer la URL del backend y problemas de CORS desde el browser,
 * mismo patron que /api/facebook-conversions.
 */

import { NextRequest, NextResponse } from "next/server";

const DEMO_FORM_SERVICE_URL =
  process.env.DEMO_FORM_SERVICE_URL || "https://demo-form-agentbuilder-dev.up.railway.app";

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();

    // Todas las rutas de easyorder-demo-form-service van bajo /api (ver src/app.js).
    const response = await fetch(`${DEMO_FORM_SERVICE_URL}/api/order-demo-requests`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(body),
    });

    const data = await response.json();
    return NextResponse.json(data, { status: response.status });
  } catch (error) {
    console.error("❌ Error in demo-order route:", error);
    return NextResponse.json(
      {
        message: "Internal server error",
        error: error instanceof Error ? error.message : "Unknown error",
      },
      { status: 500 }
    );
  }
}
