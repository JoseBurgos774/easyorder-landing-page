/**
 * Cliente API para el Backend de Analytics de EasyOrder
 *
 * Este módulo se encarga de enviar todos los eventos, leads y sesiones
 * al backend para almacenamiento y análisis posterior.
 */

const API_URL =
  process.env.NEXT_PUBLIC_ANALYTICS_API_URL || "https://analytics.easyorder.mx/api/v1";
const API_KEY = process.env.NEXT_PUBLIC_ANALYTICS_API_KEY || "";

// Tipos
export interface LeadData {
  session_id: string;
  user_id: string;
  email: string;
  phone?: string;
  full_name?: string;
  business_name?: string;
  interests?: string;
  monthly_orders?: string;
  referral_source?: string;
  utm_source?: string;
  utm_medium?: string;
  utm_campaign?: string;
  utm_term?: string;
  utm_content?: string;
  landing_page?: string;
  referrer?: string;
  value?: number;
  currency?: string;
  predicted_ltv?: number;
  event_id?: string;
}

export interface EventData {
  event_id?: string;
  session_id: string;
  user_id: string;
  event_name: string;
  event_category?: string;
  event_data?: any;
  timestamp?: string;
}

export interface SessionData {
  session_id: string;
  user_id: string;
  utm_source?: string;
  utm_medium?: string;
  utm_campaign?: string;
  utm_term?: string;
  utm_content?: string;
  landing_page?: string;
  referrer?: string;
  started_at?: string;
  duration_seconds?: number;
}

/**
 * Clase cliente para la API de Analytics
 */
class AnalyticsAPIClient {
  private apiUrl: string;
  private apiKey: string;

  constructor() {
    this.apiUrl = API_URL;
    this.apiKey = API_KEY;
  }

  /**
   * Realiza una petición a la API
   */
  private async request(endpoint: string, options: RequestInit = {}) {
    // Si no hay API key configurada, solo log y retornar
    if (!this.apiKey) {
      console.warn(
        "⚠️ ANALYTICS_API_KEY no configurada. Evento no enviado al backend:",
        endpoint
      );
      return { success: false, error: "API Key no configurada" };
    }

    try {
      const response = await fetch(`${this.apiUrl}${endpoint}`, {
        ...options,
        headers: {
          "Content-Type": "application/json",
          "X-API-Key": this.apiKey,
          ...options.headers,
        },
      });

      const data = await response.json();

      if (!response.ok) {
        console.error("❌ Error en Analytics API:", data);
        return { success: false, error: data.error };
      }

      return { success: true, data };
    } catch (error) {
      console.error("❌ Error al conectar con Analytics API:", error);
      return { success: false, error: "Network error" };
    }
  }

  /**
   * Enviar un lead al backend
   */
  async sendLead(leadData: LeadData) {
    console.log("📤 Enviando lead a Analytics API...");
    const result = await this.request("/leads", {
      method: "POST",
      body: JSON.stringify(leadData),
    });

    if (result.success) {
      console.log("✅ Lead enviado exitosamente al backend");
    }

    return result;
  }

  /**
   * Enviar un evento al backend
   */
  async sendEvent(eventData: EventData) {
    console.log(
      `📤 Enviando evento "${eventData.event_name}" a Analytics API...`
    );
    const result = await this.request("/events", {
      method: "POST",
      body: JSON.stringify(eventData),
    });

    if (result.success) {
      console.log(`✅ Evento "${eventData.event_name}" enviado al backend`);
    }

    return result;
  }

  /**
   * Enviar o actualizar una sesión
   */
  async sendSession(sessionData: SessionData) {
    console.log("📤 Enviando sesión a Analytics API...");
    const result = await this.request("/sessions", {
      method: "POST",
      body: JSON.stringify(sessionData),
    });

    if (result.success) {
      console.log("✅ Sesión enviada al backend");
    }

    return result;
  }

  /**
   * Obtener leads con filtros
   */
  async getLeads(filters?: {
    utm_campaign?: string;
    utm_source?: string;
    status?: string;
    limit?: number;
    offset?: number;
  }) {
    const queryString = filters
      ? "?" + new URLSearchParams(filters as any).toString()
      : "";

    return await this.request(`/leads${queryString}`, {
      method: "GET",
    });
  }

  /**
   * Obtener estadísticas de campañas
   */
  async getCampaignStats(filters?: { start_date?: string; end_date?: string }) {
    const queryString = filters
      ? "?" + new URLSearchParams(filters as any).toString()
      : "";

    return await this.request(`/analytics/campaigns${queryString}`, {
      method: "GET",
    });
  }

  /**
   * Obtener dashboard general
   */
  async getDashboard(filters?: { start_date?: string; end_date?: string }) {
    const queryString = filters
      ? "?" + new URLSearchParams(filters as any).toString()
      : "";

    return await this.request(`/analytics/dashboard${queryString}`, {
      method: "GET",
    });
  }
}

// Exportar instancia única del cliente
export const analyticsAPI = new AnalyticsAPIClient();

// También exportar la clase por si se necesita crear instancias personalizadas
export default AnalyticsAPIClient;
