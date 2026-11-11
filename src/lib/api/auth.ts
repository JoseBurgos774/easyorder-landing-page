/**
 * Auth service client for register flow.
 *
 * Requires env NEXT_PUBLIC_AUTH_SERVICE_URL to point to the auth service base path
 * where the auth router is mounted, e.g.:
 *   https://auth.example.com/auth
 * or: http://localhost:4001/auth
 *
 * The function appends "/register" to this base.
 */

import { getCleanUTMParams } from "@/hooks/useUTMTracking";

export interface RegisterOwnerExtras {
  /** source of signup, e.g. 'landing', 'stripe', etc */
  source?: string;
  /** optional Stripe customer id for future extensibility */
  stripeCustomerId?: string;
  /** open bag of extra metadata for future-proofing */
  metadata?: Record<string, unknown>;
  /**
   * EASY-2830: el flujo de compra necesita distinguir "esta cuenta ya está
   * verificada" (hay que ir directo a cobrar) de un error de verdad. Por
   * defecto se sigue lanzando, como siempre, para no cambiar el comportamiento
   * del registro (hero, modal, /auth).
   */
  detectarYaVerificado?: boolean;
}

export interface RegisterResult {
  success: boolean;
  pendingVerification?: boolean;
  /** Cuenta existente y ya verificada: no hay nada que verificar. */
  yaVerificado?: boolean;
  correo?: string;
  message?: string;
}

function getAuthApiBaseUrl(): string {
  const raw = process.env.NEXT_PUBLIC_AUTH_SERVICE_URL;
  if (!raw) return "http://localhost:4000/api/auth";

  const base = raw.replace(/\/$/, "");
  return base.endsWith("/api/auth") ? base : `${base}/api/auth`;
}

const AUTH_BASE_URL = getAuthApiBaseUrl();
export function getCoreApiBaseUrl(): string {
  return (process.env.NEXT_PUBLIC_API_URL || "http://localhost:3000").replace(
    /\/$/,
    "",
  );
}

function ensureConfigured() {
  if (!AUTH_BASE_URL) {
    // In client bundle this becomes a no-op warning at runtime
    // eslint-disable-next-line no-console
    console.warn(
      "NEXT_PUBLIC_AUTH_SERVICE_URL is not set. POST /register will fail.",
    );
  }
}

/**
 * Inicia sesión / registro con Google enviando el idToken al auth-service.
 * Devuelve los datos de usuario y si requiere completar perfil.
 */
export interface GoogleLoginResponse {
  mensaje: string;
  requiereCompletarPerfil: boolean;
  usuario: {
    id: number;
    nombre: string;
    correo: string;
    restaurante_id: number | null;
    verificado: boolean;
  };
}

export async function loginWithGoogle(
  idToken: string,
): Promise<GoogleLoginResponse> {
  ensureConfigured();

  const url = `${AUTH_BASE_URL}/google`;

  let res: Response;
  try {
    res = await fetch(url, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ idToken }),
    });
  } catch (networkErr) {
    const msg =
      networkErr instanceof Error
        ? networkErr.message
        : "No se pudo conectar con el servicio de autenticación.";
    throw new Error(msg);
  }

  if (!res.ok) {
    let message = "No se pudo autenticar con Google.";
    try {
      const data = await res.json();
      const maybeMsg = (data &&
        (data.error || data.mensaje || data.message || data.detalle)) as
        | string
        | undefined;
      if (maybeMsg) message = maybeMsg;
    } catch {
      // ignore json parse errors
    }
    throw new Error(message);
  }

  return (await res.json()) as GoogleLoginResponse;
}

export async function registerOwnerEmail(
  email: string,
  extras?: RegisterOwnerExtras,
): Promise<RegisterResult> {
  ensureConfigured();

  const url = `${AUTH_BASE_URL}/register`;
  // Los UTM viajan planos (utm_source, utm_medium, ...) igual que en el cliente
  // de analytics, para que el CRM use el mismo parser en los dos canales.
  // Sin esto todo registro por correo llega al CRM como "directo / general".
  const payload: Record<string, unknown> = {
    correo_electronico: email,
    correo: email,
    ...getCleanUTMParams(),
  };

  if (extras && typeof extras === "object") {
    if (extras.source) payload.source = extras.source;
    if (extras.stripeCustomerId)
      payload.stripeCustomerId = extras.stripeCustomerId;
    if (extras.metadata) payload.metadata = extras.metadata;
  }

  let res: Response;
  try {
    res = await fetch(url, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(payload),
    });
  } catch (networkErr) {
    const msg =
      networkErr instanceof Error
        ? networkErr.message
        : "No se pudo conectar con el servicio de autenticación.";
    throw new Error(msg);
  }

  if (!res.ok) {
    let message = "No se pudo registrar el correo.";
    let codigo: string | undefined;
    let correo: string | undefined;
    try {
      const data = await res.json();
      const maybeMsg = (data &&
        (data.error || data.mensaje || data.message || data.detalle)) as
        | string
        | undefined;
      if (maybeMsg) message = maybeMsg;
      codigo = data?.codigo;
      correo = data?.correo;
    } catch {
      // ignore json parse errors
    }

    if (codigo === "PENDING_VERIFICATION") {
      return {
        success: false,
        pendingVerification: true,
        correo: correo || email,
        message,
      };
    }

    // 409 sin `PENDING_VERIFICATION` es, por contrato de auth-service, "el
    // correo ya está registrado y verificado". Quien compra necesita saberlo
    // para ir directo a cobrar en vez de quedarse con un error (EASY-2830).
    if (extras?.detectarYaVerificado && res.status === 409 && /verificad/i.test(message)) {
      return {
        success: false,
        yaVerificado: true,
        correo: correo || email,
        message,
      };
    }

    throw new Error(message);
  }

  return { success: true };
}

/**
 * Reenvía el correo de verificación para una cuenta pendiente.
 */
export async function resendVerificationEmail(email: string): Promise<string> {
  ensureConfigured();

  const url = `${AUTH_BASE_URL}/resend`;

  let res: Response;
  try {
    res = await fetch(url, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ correo_electronico: email }),
    });
  } catch (networkErr) {
    const msg =
      networkErr instanceof Error
        ? networkErr.message
        : "No se pudo conectar con el servicio de autenticación.";
    throw new Error(msg);
  }

  if (!res.ok) {
    let message = "No se pudo reenviar el correo de verificación.";
    try {
      const data = await res.json();
      const maybeMsg = (data &&
        (data.error || data.mensaje || data.message || data.detalle)) as
        | string
        | undefined;
      if (maybeMsg) message = maybeMsg;
    } catch {
      // ignore json parse errors
    }
    throw new Error(message);
  }

  const data = await res.json();
  return data.mensaje || "Correo de verificación reenviado.";
}

export interface ResetTokenValidationResponse {
  success: boolean;
  valid: boolean;
  mensaje?: string;
  codigo?: string;
  expira_en_minutos?: number;
}

export async function requestPasswordRecovery(
  correo_electronico: string,
): Promise<{ success: boolean; mensaje?: string }> {
  const url = `${AUTH_BASE_URL}/forgot-password`;

  let res: Response;
  try {
    res = await fetch(url, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ correo_electronico }),
    });
  } catch (networkErr) {
    const msg =
      networkErr instanceof Error
        ? networkErr.message
        : "No se pudo conectar con el servicio de autenticación.";
    throw new Error(msg);
  }

  const data = await res.json().catch(() => ({}));
  if (!res.ok) {
    throw new Error(
      data?.mensaje || "No se pudo procesar la solicitud de recuperación.",
    );
  }

  return data as { success: boolean; mensaje?: string };
}

export async function validatePasswordResetToken(
  token: string,
): Promise<ResetTokenValidationResponse> {
  const url = `${AUTH_BASE_URL}/reset-password/validate?token=${encodeURIComponent(token)}`;

  let res: Response;
  try {
    res = await fetch(url, {
      method: "GET",
      headers: {
        "Content-Type": "application/json",
      },
    });
  } catch (networkErr) {
    const msg =
      networkErr instanceof Error
        ? networkErr.message
        : "No se pudo validar el enlace de recuperación.";
    throw new Error(msg);
  }

  const data = (await res
    .json()
    .catch(() => ({}))) as ResetTokenValidationResponse;
  if (!res.ok) {
    throw new Error(data?.mensaje || "No se pudo validar el token.");
  }

  return data;
}

export async function resetPasswordWithToken(input: {
  token: string;
  nueva_contrasenia: string;
  confirmar_contrasenia: string;
  cerrar_todas_sesiones?: boolean;
}): Promise<{
  success: boolean;
  mensaje?: string;
  sesiones_cerradas?: number;
}> {
  const url = `${AUTH_BASE_URL}/reset-password`;

  let res: Response;
  try {
    res = await fetch(url, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(input),
    });
  } catch (networkErr) {
    const msg =
      networkErr instanceof Error
        ? networkErr.message
        : "No se pudo conectar con el servicio de autenticación.";
    throw new Error(msg);
  }

  const data = await res.json().catch(() => ({}));
  if (!res.ok) {
    throw new Error(data?.mensaje || "No se pudo restablecer la contraseña.");
  }

  return data as {
    success: boolean;
    mensaje?: string;
    sesiones_cerradas?: number;
  };
}

export interface CoreAuthenticatedUser {
  id: number;
  nombre: string;
  correo_electronico?: string;
  rol_id: number;
  restauranteId?: number | null;
  sucursalId?: number | null;
}

export interface CoreLoginResponse {
  success: boolean;
  accessToken: string | null;
  usuario: CoreAuthenticatedUser;
}

export interface CoreActiveSessionResponse {
  success: boolean;
  authenticated: boolean;
  app?: "administracion" | "meseros" | "cocina" | "comensales" | string;
  usuario?: CoreAuthenticatedUser;
}

export type CoreStrictApp = "administracion" | "meseros" | "cocina";

export async function getCentralizedActiveSession(): Promise<CoreActiveSessionResponse> {
  const url = `${getCoreApiBaseUrl()}/api/auth/v1/active-session`;

  let res: Response;
  try {
    res = await fetch(url, {
      method: "GET",
      credentials: "include",
      headers: {
        "Content-Type": "application/json",
      },
    });
  } catch (networkErr) {
    const msg =
      networkErr instanceof Error
        ? networkErr.message
        : "No se pudo conectar con el servicio de autenticación.";
    throw new Error(msg);
  }

  if (!res.ok) {
    let message = "No se pudo validar la sesión activa.";
    try {
      const data = await res.json();
      const maybeMsg = (data &&
        (data.error || data.mensaje || data.message || data.detalle)) as
        | string
        | undefined;
      if (maybeMsg) message = maybeMsg;
    } catch {
      // ignore json parse errors
    }
    throw new Error(message);
  }

  return (await res.json()) as CoreActiveSessionResponse;
}

export async function selectCentralizedStrictApp(
  app: CoreStrictApp,
): Promise<{ success: boolean; app?: string }> {
  const url = `${getCoreApiBaseUrl()}/api/auth/v1/select-app`;

  let res: Response;
  try {
    res = await fetch(url, {
      method: "POST",
      credentials: "include",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ app }),
    });
  } catch (networkErr) {
    const msg =
      networkErr instanceof Error
        ? networkErr.message
        : "No se pudo conectar con el servicio de autenticación.";
    throw new Error(msg);
  }

  if (!res.ok) {
    let message = "No se pudo guardar el portal seleccionado.";
    try {
      const data = await res.json();
      const maybeMsg = (data &&
        (data.error || data.mensaje || data.message || data.detalle)) as
        | string
        | undefined;
      if (maybeMsg) message = maybeMsg;
    } catch {
      // ignore json parse errors
    }
    throw new Error(message);
  }

  return (await res.json()) as { success: boolean; app?: string };
}

export async function loginWithEmailPasswordCentralized(input: {
  correo_electronico: string;
  contrasenia: string;
  recordarme?: boolean;
}): Promise<CoreLoginResponse> {
  const url = `${getCoreApiBaseUrl()}/api/auth/v2/login`;

  let res: Response;
  try {
    res = await fetch(url, {
      method: "POST",
      credentials: "include",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        correo_electronico: input.correo_electronico,
        contrasenia: input.contrasenia,
        recordarme: Boolean(input.recordarme),
      }),
    });
  } catch (networkErr) {
    const msg =
      networkErr instanceof Error
        ? networkErr.message
        : "No se pudo conectar con el servicio de autenticación.";
    throw new Error(msg);
  }

  if (!res.ok) {
    let message = "No se pudo iniciar sesión.";
    try {
      const data = await res.json();
      const maybeMsg = (data &&
        (data.error || data.mensaje || data.message || data.detalle)) as
        | string
        | undefined;
      if (maybeMsg) message = maybeMsg;
    } catch {
      // ignore json parse errors
    }
    throw new Error(message);
  }

  return (await res.json()) as CoreLoginResponse;
}

export async function loginWithGoogleCentralized(input: {
  idToken: string;
  recordarme?: boolean;
}): Promise<CoreLoginResponse> {
  const url = `${getCoreApiBaseUrl()}/api/auth/v2/google-login`;

  let res: Response;
  try {
    res = await fetch(url, {
      method: "POST",
      credentials: "include",
      headers: {
        "Content-Type": "application/json",
      },
      // La atribucion viaja hasta auth-service, que es quien crea la cuenta.
      // Solo se usa si este login termina en alta; si ya existia, se ignora.
      body: JSON.stringify({
        idToken: input.idToken,
        recordarme: Boolean(input.recordarme),
        ...getCleanUTMParams(),
      }),
    });
  } catch (networkErr) {
    const msg =
      networkErr instanceof Error
        ? networkErr.message
        : "No se pudo conectar con el servicio de autenticación.";
    throw new Error(msg);
  }

  if (!res.ok) {
    let message = "No se pudo iniciar sesión con Google.";
    try {
      const data = await res.json();
      const maybeMsg = (data &&
        (data.error || data.mensaje || data.message || data.detalle)) as
        | string
        | undefined;
      if (maybeMsg) message = maybeMsg;
    } catch {
      // ignore json parse errors
    }
    throw new Error(message);
  }

  return (await res.json()) as CoreLoginResponse;
}

export async function loginWithFacebookCentralized(input: {
  tempToken: string;
  recordarme?: boolean;
}): Promise<CoreLoginResponse> {
  const url = `${getCoreApiBaseUrl()}/api/auth/v2/facebook-login`;

  let res: Response;
  try {
    res = await fetch(url, {
      method: "POST",
      credentials: "include",
      headers: {
        "Content-Type": "application/json",
      },
      // Ver la nota en loginWithGoogleCentralized.
      body: JSON.stringify({
        tempToken: input.tempToken,
        recordarme: Boolean(input.recordarme),
        ...getCleanUTMParams(),
      }),
    });
  } catch (networkErr) {
    const msg =
      networkErr instanceof Error
        ? networkErr.message
        : "No se pudo conectar con el servicio de autenticación.";
    throw new Error(msg);
  }

  if (!res.ok) {
    let message = "No se pudo iniciar sesión con Facebook.";
    try {
      const data = await res.json();
      const maybeMsg = (data &&
        (data.error || data.mensaje || data.message || data.detalle)) as
        | string
        | undefined;
      if (maybeMsg) message = maybeMsg;
    } catch {
      // ignore json parse errors
    }
    throw new Error(message);
  }

  return (await res.json()) as CoreLoginResponse;
}

/**
 * Arma la URL del auth-url de Google con la atribucion de campana.
 *
 * Existe porque esta URL se construia inline en cuatro archivos distintos. Con
 * una quinta copia la atribucion se olvida en una sola, y ese camino queda sin
 * campana sin que nadie se entere: la cuenta se crea igual.
 *
 * Los UTM van aqui y no mas adelante porque la cuenta se crea en el callback,
 * al que llama Google y no el navegador; ahi ya no hay storage que leer.
 * auth-service los guarda en el parametro `state` para recuperarlos alla.
 */
export function buildGoogleAuthUrl(
  authServiceUrl: string,
  callbackUrl: string,
): string {
  const params = new URLSearchParams({
    redirect_uri: callbackUrl,
    ...getCleanUTMParams(),
  });
  return `${authServiceUrl.replace(/\/$/, "")}/api/auth/google/auth-url?${params.toString()}`;
}

export async function getFacebookAuthUrl(
  redirectUri: string,
): Promise<{ success: boolean; authUrl: string; state: string }> {
  // La cuenta de Facebook se crea en el callback, al que llama Facebook y no
  // el navegador: ahi ya no hay acceso al storage donde viven los UTM. Este
  // GET es el ultimo punto del flujo que si lo hace el navegador, asi que la
  // atribucion se manda aqui y auth-service la guarda en el state token.
  const params = new URLSearchParams({
    redirect_uri: redirectUri,
    ...getCleanUTMParams(),
  });
  const url = `${getAuthApiBaseUrl()}/facebook/auth-url?${params.toString()}`;

  let res: Response;
  try {
    res = await fetch(url, {
      method: "GET",
      headers: {
        "Content-Type": "application/json",
      },
    });
  } catch (networkErr) {
    const msg =
      networkErr instanceof Error
        ? networkErr.message
        : "No se pudo conectar con el servicio de autenticación.";
    throw new Error(msg);
  }

  if (!res.ok) {
    let message = "No se pudo obtener la URL de Facebook.";
    try {
      const data = await res.json();
      const maybeMsg = (data &&
        (data.error || data.mensaje || data.message || data.detalle)) as
        | string
        | undefined;
      if (maybeMsg) message = maybeMsg;
    } catch {
      // ignore json parse errors
    }
    throw new Error(message);
  }

  return (await res.json()) as { success: boolean; authUrl: string; state: string };
}

/**
 * Solicitar código OTP vía WhatsApp (auth-service directo)
 */
export interface RequestOTPResponse {
  success: boolean;
  mensaje: string;
  expira_en_segundos?: number;
  codigo?: string;
  magic_token?: string;
  canal?: "whatsapp" | "email" | string;
  es_nuevo?: boolean;
}

export async function requestWhatsAppOTP(
  telefono: string,
  source?: string,
): Promise<RequestOTPResponse> {
  ensureConfigured();

  const url = `${AUTH_BASE_URL}/whatsapp/request-otp`;

  let res: Response;
  try {
    res = await fetch(url, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      // El usuario de WhatsApp se pre-crea en este endpoint (no al verificar el
      // codigo), asi que la atribucion tiene que viajar AQUI. Ademas se manda
      // directo a auth-service, sin pasar por core.
      body: JSON.stringify({ telefono, source, ...getCleanUTMParams() }),
    });
  } catch (networkErr) {
    const msg =
      networkErr instanceof Error
        ? networkErr.message
        : "No se pudo conectar con el servicio de autenticación.";
    throw new Error(msg);
  }

  if (!res.ok) {
    let message = "No se pudo enviar el código.";
    try {
      const data = await res.json();
      const maybeMsg = (data &&
        (data.error || data.mensaje || data.message || data.detalle)) as
        | string
        | undefined;
      if (maybeMsg) message = maybeMsg;
    } catch {
      // ignore json parse errors
    }
    throw new Error(message);
  }

  return (await res.json()) as RequestOTPResponse;
}

/**
 * Login completo vía Core usando OTP de WhatsApp.
 * Envía teléfono + código al endpoint centralizado /v2/whatsapp-login.
 */
export async function loginWithWhatsAppCentralized(input: {
  telefono: string;
  codigo: string;
  recordarme?: boolean;
}): Promise<CoreLoginResponse> {
  const url = `${getCoreApiBaseUrl()}/api/auth/v2/whatsapp-login`;

  let res: Response;
  try {
    res = await fetch(url, {
      method: "POST",
      credentials: "include",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        telefono: input.telefono,
        codigo: input.codigo,
        recordarme: Boolean(input.recordarme),
      }),
    });
  } catch (networkErr) {
    const msg =
      networkErr instanceof Error
        ? networkErr.message
        : "No se pudo conectar con el servicio de autenticación.";
    throw new Error(msg);
  }

  if (!res.ok) {
    let message = "No se pudo iniciar sesión.";
    try {
      const data = await res.json();
      const maybeMsg = (data &&
        (data.error || data.mensaje || data.message || data.detalle)) as
        | string
        | undefined;
      if (maybeMsg) message = maybeMsg;
    } catch {
      // ignore json parse errors
    }
    throw new Error(message);
  }

  return (await res.json()) as CoreLoginResponse;
}

/**
 * Verify a WhatsApp Magic Link token to login automatically.
 */
export async function verifyWhatsAppMagicLink(input: {
  token: string;
  source?: string | null;
  recordarme?: boolean;
}): Promise<CoreLoginResponse> {
  const url = `${getCoreApiBaseUrl()}/api/auth/v2/whatsapp-magic-link`;

  let res: Response;
  try {
    res = await fetch(url, {
      method: "POST",
      credentials: "include",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        token: input.token,
        source: input.source,
        recordarme: Boolean(input.recordarme),
      }),
    });
  } catch (networkErr) {
    const msg =
      networkErr instanceof Error
        ? networkErr.message
        : "No se pudo conectar con el servicio de autenticación.";
    throw new Error(msg);
  }

  if (!res.ok) {
    let message = "El enlace es inválido o ha expirado.";
    try {
      const data = await res.json();
      const maybeMsg = (data &&
        (data.error || data.mensaje || data.message || data.detalle)) as
        | string
        | undefined;
      if (maybeMsg) message = maybeMsg;
    } catch {
      // ignore json parse errors
    }
    throw new Error(message);
  }

  return (await res.json()) as CoreLoginResponse;
}

/**
 * Claim a WhatsApp session after receiving SSE cross-device notification.
 */
export async function claimWhatsAppSession(input: {
  claim_token: string;
  recordarme?: boolean;
}): Promise<CoreLoginResponse> {
  const url = `${getCoreApiBaseUrl()}/api/auth/v2/whatsapp-claim`;

  let res: Response;
  try {
    res = await fetch(url, {
      method: "POST",
      credentials: "include",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        claim_token: input.claim_token,
        recordarme: Boolean(input.recordarme),
      }),
    });
  } catch (networkErr) {
    throw new Error(
      networkErr instanceof Error
        ? networkErr.message
        : "No se pudo conectar con el servicio de autenticación.",
    );
  }

  if (!res.ok) {
    let message = "No se pudo reclamar la sesión.";
    try {
      const data = await res.json();
      const maybeMsg = (data &&
        (data.error || data.mensaje || data.message)) as string | undefined;
      if (maybeMsg) message = maybeMsg;
    } catch {}
    throw new Error(message);
  }

  return (await res.json()) as CoreLoginResponse;
}
