/**
 * Sistema de User ID persistente para vincular todos los eventos de Facebook
 * a un mismo usuario/cliente durante toda su navegación
 */

/**
 * Genera un User ID único persistente
 * Se guarda en localStorage y se mantiene entre sesiones
 */
export const getUserId = (): string => {
  if (typeof window === "undefined") return "";

  const STORAGE_KEY = "easyorder_user_id";

  // Intentar obtener ID existente
  let userId = localStorage.getItem(STORAGE_KEY);

  // Si no existe, crear uno nuevo
  if (!userId) {
    userId = `user_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`;
    localStorage.setItem(STORAGE_KEY, userId);
  }

  return userId;
};

/**
 * Obtiene o genera un Session ID (se renueva en cada visita)
 * Para tracking de sesiones individuales
 */
export const getSessionId = (): string => {
  if (typeof window === "undefined") return "";

  const STORAGE_KEY = "easyorder_session_id";
  const EXPIRY_KEY = "easyorder_session_expiry";

  // Verificar si la sesión expiró (30 minutos de inactividad)
  const expiry = sessionStorage.getItem(EXPIRY_KEY);
  const now = Date.now();

  if (expiry && now > parseInt(expiry)) {
    // Sesión expirada, limpiar
    sessionStorage.removeItem(STORAGE_KEY);
    sessionStorage.removeItem(EXPIRY_KEY);
  }

  // Obtener o crear session ID
  let sessionId = sessionStorage.getItem(STORAGE_KEY);

  if (!sessionId) {
    sessionId = `session_${Date.now()}_${Math.random()
      .toString(36)
      .substr(2, 9)}`;
    sessionStorage.setItem(STORAGE_KEY, sessionId);
  }

  // Actualizar tiempo de expiración (30 minutos desde ahora)
  const newExpiry = now + 30 * 60 * 1000;
  sessionStorage.setItem(EXPIRY_KEY, newExpiry.toString());

  return sessionId;
};

/**
 * Obtiene datos de usuario para Advanced Matching
 * Si el usuario completó un formulario previamente, usamos esos datos
 */
export const getUserData = (): {
  email?: string;
  phone?: string;
  firstName?: string;
  lastName?: string;
} => {
  if (typeof window === "undefined") return {};

  const STORAGE_KEY = "easyorder_user_data";

  const storedData = localStorage.getItem(STORAGE_KEY);
  if (storedData) {
    try {
      return JSON.parse(storedData);
    } catch {
      return {};
    }
  }

  return {};
};

/**
 * Guarda datos de usuario para Advanced Matching futuro
 * Se llama cuando el usuario completa un formulario
 */
export const saveUserData = (data: {
  email: string;
  phone?: string;
  firstName?: string;
  lastName?: string;
}) => {
  if (typeof window === "undefined") return;

  const STORAGE_KEY = "easyorder_user_data";
  localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
};

/**
 * Limpia datos de usuario (GDPR compliance)
 */
export const clearUserData = () => {
  if (typeof window === "undefined") return;

  localStorage.removeItem("easyorder_user_id");
  localStorage.removeItem("easyorder_user_data");
  sessionStorage.removeItem("easyorder_session_id");
  sessionStorage.removeItem("easyorder_session_expiry");
};

/**
 * Obtiene parámetros UTM guardados
 * Prioriza sessionStorage (última campaña) sobre localStorage (primera campaña)
 */
export const getUTMData = (): {
  utm_source?: string;
  utm_medium?: string;
  utm_campaign?: string;
  utm_term?: string;
  utm_content?: string;
  referrer?: string;
  landingPage?: string;
  timestamp?: string;
} => {
  if (typeof window === "undefined") return {};

  try {
    // Last Touch (sesión actual) - DEFAULT
    const currentUTM = sessionStorage.getItem("easyorder_current_utm");

    // First Touch (primera visita)
    const firstUTM = localStorage.getItem("easyorder_first_utm");

    if (currentUTM) {
      return JSON.parse(currentUTM);
    }

    if (firstUTM) {
      return JSON.parse(firstUTM);
    }

    return {};
  } catch (error) {
    console.warn("⚠️ Error al leer datos UTM:", error);
    return {};
  }
};

/**
 * Guarda parámetros UTM (usado por el hook useUTMTracking)
 */
export const saveUTMData = (utmParams: {
  utm_source?: string;
  utm_medium?: string;
  utm_campaign?: string;
  utm_term?: string;
  utm_content?: string;
  referrer?: string;
  landingPage?: string;
  timestamp?: string;
}) => {
  if (typeof window === "undefined") return;

  const hasUTM =
    utmParams.utm_source ||
    utmParams.utm_medium ||
    utmParams.utm_campaign ||
    utmParams.utm_term ||
    utmParams.utm_content;

  if (hasUTM) {
    // FIRST TOUCH: Guardar en localStorage (primera visita con UTM)
    const existingFirstUTM = localStorage.getItem("easyorder_first_utm");
    if (!existingFirstUTM) {
      localStorage.setItem("easyorder_first_utm", JSON.stringify(utmParams));
    }

    // LAST TOUCH: Siempre actualizar sessionStorage (última campaña)
    sessionStorage.setItem("easyorder_current_utm", JSON.stringify(utmParams));
  }
};
