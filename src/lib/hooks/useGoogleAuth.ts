"use client";

import { useCallback, useMemo, useState } from "react";

type GoogleAuthConfig = {
  authServiceUrl?: string;
  onSuccess: (idToken: string) => Promise<void>;
  onError?: (error: string) => void;
};

type GoogleAuthState = {
  isLoading: boolean;
  error: string | null;
};

type GoogleAuthReturn = GoogleAuthState & {
  openGoogleAuth: () => Promise<void>;
  clearError: () => void;
};

/**
 * Hook compartido para autenticación con Google OAuth.
 * Usa el flujo de popup OAuth directo (sin GSI/FedCM) para máxima compatibilidad.
 * 
 * @example
 * ```tsx
 * const { isLoading, error, openGoogleAuth } = useGoogleAuth({
 *   authServiceUrl: process.env.NEXT_PUBLIC_AUTH_SERVICE_URL,
 *   onSuccess: async (idToken) => {
 *     const response = await loginWithGoogleCentralized({ idToken });
 *     // handle response...
 *   },
 *   onError: (error) => console.error(error),
 * });
 * ```
 */
export function useGoogleAuth({
  authServiceUrl,
  onSuccess,
  onError,
}: GoogleAuthConfig): GoogleAuthReturn {
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const resolvedAuthServiceUrl = useMemo(
    () => authServiceUrl || process.env.NEXT_PUBLIC_AUTH_SERVICE_URL,
    [authServiceUrl]
  );

  const clearError = useCallback(() => {
    setError(null);
  }, []);

  const openGoogleAuth = useCallback(async () => {
    setError(null);
    setIsLoading(true);

    // Abrir popup INMEDIATAMENTE para evitar bloqueo en móviles
    const width = 500;
    const height = 650;
    const left = window.screen.width / 2 - width / 2;
    const top = window.screen.height / 2 - height / 2;

    const popup = window.open(
      "about:blank",
      "GoogleOAuth",
      `width=${width},height=${height},left=${left},top=${top}`
    );

    if (!popup) {
      setError("El navegador bloqueó la ventana emergente. Habilita los popups e intenta de nuevo.");
      setIsLoading(false);
      return;
    }

    // Mostrar loading en el popup
    popup.document.write(`
      <html>
        <head><title>Conectando con Google...</title></head>
        <body style="display:flex;justify-content:center;align-items:center;height:100vh;font-family:sans-serif;background:#f5f5f5;">
          <div style="text-align:center;">
            <div style="width:40px;height:40px;border:3px solid #ddd;border-top-color:#4285f4;border-radius:50%;animation:spin 1s linear infinite;margin:0 auto 16px;"></div>
            <p style="color:#666;">Conectando con Google...</p>
          </div>
          <style>@keyframes spin{to{transform:rotate(360deg)}}</style>
        </body>
      </html>
    `);

    try {
      if (!resolvedAuthServiceUrl) {
        popup.close();
        throw new Error("URL del servicio de autenticación no configurada.");
      }

      const callbackUrl = `${window.location.origin}/auth/google/callback`;
      const res = await fetch(
        `${resolvedAuthServiceUrl.replace(/\/$/, "")}/api/auth/google/auth-url?redirect_uri=${encodeURIComponent(callbackUrl)}`
      );
      const data = await res.json();

      if (!res.ok || !data.url) {
        popup.close();
        throw new Error(
          data?.mensaje || "No se pudo obtener la URL de Google."
        );
      }

      // Redirigir el popup a la URL de Google
      popup.location.href = data.url;

      const handleMessage = async (event: MessageEvent) => {
        if (event.origin !== window.location.origin) return;

        if (event.data?.type === "GOOGLE_AUTH_SUCCESS") {
          window.removeEventListener("message", handleMessage);
          popup.close();

          const token = event.data?.idToken;
          if (!token) {
            const errorMsg = "No se recibió el token de Google.";
            setError(errorMsg);
            setIsLoading(false);
            onError?.(errorMsg);
            return;
          }

          try {
            await onSuccess(token);
          } catch (err) {
            const message =
              err instanceof Error
                ? err.message
                : "No se pudo autenticar con Google.";
            setError(message);
            onError?.(message);
          } finally {
            setIsLoading(false);
          }
        }

        if (event.data?.type === "GOOGLE_AUTH_ERROR") {
          window.removeEventListener("message", handleMessage);
          popup.close();
          const errorMsg = event.data?.error || "Error en Google Sign-In.";
          setError(errorMsg);
          setIsLoading(false);
          onError?.(errorMsg);
        }
      };

      window.addEventListener("message", handleMessage);

      const popupChecker = setInterval(() => {
        if (popup.closed) {
          clearInterval(popupChecker);
          window.removeEventListener("message", handleMessage);
          setIsLoading(false);
        }
      }, 1000);
    } catch (err) {
      const message =
        err instanceof Error ? err.message : "Error al conectar con Google.";
      setError(message);
      setIsLoading(false);
      onError?.(message);
    }
  }, [resolvedAuthServiceUrl, onSuccess, onError]);

  return {
    isLoading,
    error,
    openGoogleAuth,
    clearError,
  };
}

export default useGoogleAuth;
