/**
 * API Route para Facebook Conversions API
 *
 * Endpoint: POST /api/facebook-conversions
 *
 * Recibe eventos del cliente (browser) y los reenvía a Facebook Conversions API
 * con datos más precisos del servidor (IP, User-Agent)
 */

import { sendConversionEventToAllPixels } from "@/lib/facebook-conversions-api";
import { NextRequest, NextResponse } from "next/server";

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();

    const {
      eventName,
      eventId,
      userData = {},
      customData = {},
      sourceUrl,
    } = body;

    // Validación básica
    if (!eventName || !eventId) {
      return NextResponse.json(
        {
          success: false,
          error: "Missing required fields: eventName, eventId",
        },
        { status: 400 }
      );
    }

    // Obtener IP del cliente (más preciso desde servidor)
    const forwardedFor = request.headers.get("x-forwarded-for");
    const realIp = request.headers.get("x-real-ip");
    const clientIp = forwardedFor?.split(",")[0].trim() || realIp || "";

    // Obtener User-Agent del cliente
    const userAgent = request.headers.get("user-agent") || "";

    // Combinar userData del cliente con datos del servidor
    const enhancedUserData = {
      ...userData,
      clientIpAddress: clientIp,
      clientUserAgent: userAgent,
      country: userData.country || "mx", // México por defecto
    };

    // Enviar a ambos pixels de Facebook
    const result = await sendConversionEventToAllPixels(
      eventName,
      eventId,
      enhancedUserData,
      customData,
      sourceUrl || "https://easyorder.mx"
    );

    if (result.success) {
      return NextResponse.json({
        success: true,
        message: "Event sent to Facebook Conversions API",
        results: result.results,
      });
    } else {
      console.error("❌ Failed to send to Conversions API:", result);
      return NextResponse.json(
        {
          success: false,
          error: "Failed to send event",
          details: result.results,
        },
        { status: 500 }
      );
    }
  } catch (error) {
    console.error("❌ Error in Conversions API route:", error);
    return NextResponse.json(
      {
        success: false,
        error: "Internal server error",
        message: error instanceof Error ? error.message : "Unknown error",
      },
      { status: 500 }
    );
  }
}

// Opcional: Endpoint GET para verificar que la API está funcionando
export async function GET() {
  return NextResponse.json({
    status: "online",
    endpoint: "/api/facebook-conversions",
    method: "POST",
    pixels: ["1070934041749098"], // Pixel secundario 1384355869971933 desconectado el 2026-03-26
    message: "Facebook Conversions API endpoint is ready",
  });
}
