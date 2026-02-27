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

export interface RegisterOwnerExtras {
  /** source of signup, e.g. 'landing', 'stripe', etc */
  source?: string;
  /** optional Stripe customer id for future extensibility */
  stripeCustomerId?: string;
  /** open bag of extra metadata for future-proofing */
  metadata?: Record<string, unknown>;
}

const AUTH_BASE_URL = (process.env.NEXT_PUBLIC_AUTH_SERVICE_URL + "/api/auth" || "").replace(/\/$/, "");

function ensureConfigured() {
  if (!AUTH_BASE_URL) {
    // In client bundle this becomes a no-op warning at runtime
    // eslint-disable-next-line no-console
    console.warn(
      "NEXT_PUBLIC_AUTH_SERVICE_URL is not set. POST /register will fail."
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

export async function loginWithGoogle(idToken: string): Promise<GoogleLoginResponse> {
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
      const maybeMsg = (data && (data.mensaje || data.message || data.error || data.detalle)) as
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

export interface RegisterResult {
  success: boolean;
  pendingVerification?: boolean;
  correo?: string;
  message?: string;
}

export async function registerOwnerEmail(
  email: string,
  extras?: RegisterOwnerExtras
): Promise<RegisterResult> {
  ensureConfigured();

  const url = `${AUTH_BASE_URL}/register`;
  const payload: Record<string, unknown> = {
    correo_electronico: email,
    correo: email,
  };

  if (extras && typeof extras === "object") {
    if (extras.source) payload.source = extras.source;
    if (extras.stripeCustomerId) payload.stripeCustomerId = extras.stripeCustomerId;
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
      const maybeMsg = (data && (data.mensaje || data.message || data.error || data.detalle)) as
        | string
        | undefined;
      if (maybeMsg) message = maybeMsg;
      codigo = data?.codigo;
      correo = data?.correo;
    } catch {
      // ignore json parse errors
    }

    if (codigo === "PENDING_VERIFICATION") {
      return { success: false, pendingVerification: true, correo: correo || email, message };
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
      const maybeMsg = (data && (data.mensaje || data.message || data.error || data.detalle)) as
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

