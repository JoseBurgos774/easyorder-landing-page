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
