/**
 * Facebook Conversions API - Server-Side Event Tracking
 *
 * Este módulo envía eventos desde el servidor a Facebook para:
 * - Mejorar Event Match Quality a 9.5/10
 * - Evitar ad blockers
 * - Tracking más preciso con IP y User-Agent del servidor
 * - Deduplicación con eventos del browser
 */

import crypto from "crypto";

// IDs de los pixels
// Pixel principal - El único activo
const PIXEL_ID_1 = process.env.NEXT_PUBLIC_FB_PIXEL_ID || "1070934041749098";
// Pixel secundario - DESCONECTADO el 2026-03-26 por solicitud de Luis Rosas
// const PIXEL_ID_2 = "1384355869971933";
const PIXEL_ID_2: string | null = null;
const ACCESS_TOKEN = process.env.FB_ACCESS_TOKEN || "";
const TEST_EVENT_CODE =
  process.env.NODE_ENV === "development" ? "TEST86585" : undefined;

/**
 * Hashea datos de usuario con SHA-256 (requerido por Facebook)
 */
function hashData(data: string): string {
  if (!data) return "";
  return crypto
    .createHash("sha256")
    .update(data.toLowerCase().trim())
    .digest("hex");
}

/**
 * Interfaz para datos de usuario
 */
export interface ConversionUserData {
  email?: string;
  phone?: string;
  firstName?: string;
  lastName?: string;
  city?: string;
  state?: string;
  country?: string;
  zipCode?: string;
  clientIpAddress?: string;
  clientUserAgent?: string;
  fbc?: string; // Facebook click ID
  fbp?: string; // Facebook browser ID
}

/**
 * Interfaz para datos personalizados del evento
 */
export interface ConversionCustomData {
  value?: number;
  currency?: string;
  contentName?: string;
  contentCategory?: string;
  contentIds?: string[];
  contents?: Array<{ id: string; quantity: number; price?: number }>;
  numItems?: number;
  status?: string;
  predictedLtv?: number;
  [key: string]: any;
}

/**
 * Envía un evento a Facebook Conversions API
 */
export async function sendConversionEvent(
  eventName: string,
  eventId: string,
  userData: ConversionUserData,
  customData?: ConversionCustomData,
  sourceUrl?: string,
  pixelId?: string
) {
  if (!ACCESS_TOKEN) {
    console.warn(
      "⚠️ FB_ACCESS_TOKEN no configurado, no se puede usar Conversions API"
    );
    return { success: false, error: "Missing access token" };
  }

  const targetPixelId = pixelId || PIXEL_ID_1;

  try {
    // Construir UserData con hasheo
    const hashedUserData: any = {
      client_ip_address: userData.clientIpAddress,
      client_user_agent: userData.clientUserAgent,
    };

    if (userData.email) {
      hashedUserData.em = hashData(userData.email);
    }
    if (userData.phone) {
      // Remover caracteres no numéricos antes de hashear
      const cleanPhone = userData.phone.replace(/\D/g, "");
      hashedUserData.ph = hashData(cleanPhone);
    }
    if (userData.firstName) {
      hashedUserData.fn = hashData(userData.firstName);
    }
    if (userData.lastName) {
      hashedUserData.ln = hashData(userData.lastName);
    }
    if (userData.city) {
      hashedUserData.ct = hashData(userData.city);
    }
    if (userData.state) {
      hashedUserData.st = hashData(userData.state);
    }
    if (userData.country) {
      hashedUserData.country = hashData(userData.country || "mx");
    }
    if (userData.zipCode) {
      hashedUserData.zp = hashData(userData.zipCode);
    }
    if (userData.fbc) {
      hashedUserData.fbc = userData.fbc;
    }
    if (userData.fbp) {
      hashedUserData.fbp = userData.fbp;
    }

    // Construir CustomData
    const customDataPayload: any = {};

    if (customData) {
      if (customData.value !== undefined)
        customDataPayload.value = customData.value;
      if (customData.currency) customDataPayload.currency = customData.currency;
      if (customData.contentName)
        customDataPayload.content_name = customData.contentName;
      if (customData.contentCategory)
        customDataPayload.content_category = customData.contentCategory;
      if (customData.contentIds)
        customDataPayload.content_ids = customData.contentIds;
      if (customData.numItems)
        customDataPayload.num_items = customData.numItems;
      if (customData.status !== undefined)
        customDataPayload.status = customData.status;
      if (customData.predictedLtv)
        customDataPayload.predicted_ltv = customData.predictedLtv;

      // Contenidos específicos
      if (customData.contents) {
        customDataPayload.contents = customData.contents.map((item) => ({
          id: item.id,
          quantity: item.quantity,
          ...(item.price && { item_price: item.price }),
        }));
      }

      // Parámetros personalizados adicionales
      Object.keys(customData).forEach((key) => {
        if (
          ![
            "value",
            "currency",
            "contentName",
            "contentCategory",
            "contentIds",
            "contents",
            "numItems",
            "status",
            "predictedLtv",
          ].includes(key)
        ) {
          customDataPayload[key] = customData[key];
        }
      });
    }

    // Construir el evento
    const eventData = {
      event_name: eventName,
      event_time: Math.floor(Date.now() / 1000),
      event_id: eventId,
      event_source_url: sourceUrl || "https://easyorder.mx",
      action_source: "website",
      user_data: hashedUserData,
      custom_data: customDataPayload,
    };

    // Preparar el payload
    const payload: any = {
      data: [eventData],
      access_token: ACCESS_TOKEN,
    };

    // Agregar test event code en desarrollo
    if (TEST_EVENT_CODE) {
      payload.test_event_code = TEST_EVENT_CODE;
    }

    // Enviar a Facebook Conversions API
    const url = `https://graph.facebook.com/v21.0/${targetPixelId}/events`;

    const response = await fetch(url, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(payload),
    });

    const result = await response.json();

    if (response.ok) {
      console.log(
        "✅ Conversions API Event sent:",
        eventName,
        "to Pixel:",
        targetPixelId
      );
      return { success: true, result };
    } else {
      console.error("❌ Conversions API Error:", result);
      return { success: false, error: result };
    }
  } catch (error) {
    console.error("❌ Error sending Conversion API event:", error);
    return {
      success: false,
      error: error instanceof Error ? error.message : "Unknown error",
    };
  }
}

/**
 * Envía el evento al pixel principal (y al secundario si está activo)
 * NOTA: Pixel secundario desconectado el 2026-03-26
 */
export async function sendConversionEventToAllPixels(
  eventName: string,
  eventId: string,
  userData: ConversionUserData,
  customData?: ConversionCustomData,
  sourceUrl?: string
) {
  // Solo enviar al pixel principal (el secundario está desconectado)
  const pixelsToSend = [PIXEL_ID_1, PIXEL_ID_2].filter(Boolean) as string[];
  
  const results = await Promise.allSettled(
    pixelsToSend.map(pixelId =>
      sendConversionEvent(
        eventName,
        eventId,
        userData,
        customData,
        sourceUrl,
        pixelId
      )
    )
  );

  const allSuccessful = results.every(
    (r) => r.status === "fulfilled" && r.value.success
  );

  return {
    success: allSuccessful,
    results: results.map((r, i) => ({
      pixelId: pixelsToSend[i],
      ...(r.status === "fulfilled"
        ? r.value
        : { success: false, error: "Promise rejected" }),
    })),
  };
}
