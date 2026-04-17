"use client";

import {
  getFacebookAuthUrl,
  loginWithFacebookCentralized,
  loginWithGoogle,
  registerOwnerEmail,
} from "@/lib/api/auth";
import AuthLogin from "@/components/auth/AuthLogin";
import {
  trackSignupStarted,
  trackSignupCompleted,
  trackLoginCompleted,
  trackOAuthError,
} from "@/lib/rybbit-tracking";
import { useCallback, useMemo, useState } from "react";

export default function AuthPage() {
  const [isGoogleLoading, setIsGoogleLoading] = useState(false);
  const [isFacebookLoading, setIsFacebookLoading] = useState(false);
  const [isEmailLoading, setIsEmailLoading] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [successMessage, setSuccessMessage] = useState<string | null>(null);

  const authServiceUrl = useMemo(
    () => process.env.NEXT_PUBLIC_AUTH_SERVICE_URL,
    [],
  );

  const adminUrl = useMemo(
    () => process.env.NEXT_PUBLIC_ADMIN_URL || "https://admin.easyorder.mx",
    [],
  );

  const handleWhatsAppSubmit = (phone: string) => {
    // Rybbit: signup_started cuando se envía el formulario de WhatsApp
    trackSignupStarted({ cta_location: "header" });
    window.location.href = `${adminUrl}/auth/whatsapp?phone=${encodeURIComponent(phone)}`;
  };

  const handleGoogleClick = useCallback(async () => {
    setErrorMessage(null);
    setIsGoogleLoading(true);
    trackSignupStarted({ cta_location: "header" });

    // Abrir popup INMEDIATAMENTE para evitar bloqueo en móviles
    const width = 500;
    const height = 650;
    const left = window.screen.width / 2 - width / 2;
    const top = window.screen.height / 2 - height / 2;

    const popup = window.open(
      "about:blank",
      "GoogleOAuth",
      `width=${width},height=${height},left=${left},top=${top}`,
    );

    if (!popup) {
      setErrorMessage(
        "El navegador bloqueó la ventana emergente. Habilita los popups e intenta de nuevo.",
      );
      setIsGoogleLoading(false);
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
      if (!authServiceUrl) {
        popup.close();
        throw new Error("URL del servicio de autenticación no configurada.");
      }

      const callbackUrl = `${window.location.origin}/auth/google/callback`;
      const res = await fetch(
        `${authServiceUrl.replace(/\/$/, "")}/api/auth/google/auth-url?redirect_uri=${encodeURIComponent(callbackUrl)}`,
      );
      const data = await res.json();

      if (!res.ok || !data.url) {
        popup.close();
        throw new Error(
          data?.mensaje || "No se pudo obtener la URL de Google.",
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
            setErrorMessage("No se recibió el token de Google.");
            setIsGoogleLoading(false);
            return;
          }

          try {
            const response = await loginWithGoogle(token);

            if (response.requiereCompletarPerfil) {
              trackSignupCompleted({
                auth_method: "google",
                plan_key: "trial",
              });
            } else {
              trackLoginCompleted({
                auth_method: "google",
              });
            }

            window.location.href = adminUrl;
          } catch (err) {
            const message =
              err instanceof Error
                ? err.message
                : "No se pudo autenticar con Google.";
            setErrorMessage(message);
            trackOAuthError({
              auth_method: "google",
              error_message: message,
              step: "backend_call",
            });
          } finally {
            setIsGoogleLoading(false);
          }
        }

        if (event.data?.type === "GOOGLE_AUTH_ERROR") {
          window.removeEventListener("message", handleMessage);
          popup.close();
          setErrorMessage(event.data?.error || "Error en Google Sign-In.");
          setIsGoogleLoading(false);

          trackOAuthError({
            auth_method: "google",
            error_message: event.data?.error || "OAuth popup error",
            step: "oauth_popup",
          });
        }
      };

      window.addEventListener("message", handleMessage);

      const popupChecker = setInterval(() => {
        if (popup.closed) {
          clearInterval(popupChecker);
          window.removeEventListener("message", handleMessage);
          setIsGoogleLoading(false);
        }
      }, 1000);
    } catch (err) {
      const message =
        err instanceof Error ? err.message : "Error al conectar con Google.";
      setErrorMessage(message);
      setIsGoogleLoading(false);

      trackOAuthError({
        auth_method: "google",
        error_message: message,
        step: "oauth_popup_init",
      });
    }
  }, [authServiceUrl]);

  const handleFacebookClick = useCallback(async () => {
    setErrorMessage(null);
    setIsFacebookLoading(true);
    trackSignupStarted({ cta_location: "header" });

    // Abrir popup INMEDIATAMENTE para evitar bloqueo en móviles
    const width = 520;
    const height = 700;
    const left = window.screen.width / 2 - width / 2;
    const top = window.screen.height / 2 - height / 2;

    const popup = window.open(
      "about:blank",
      "FacebookOAuth",
      `width=${width},height=${height},left=${left},top=${top}`,
    );

    if (!popup) {
      setErrorMessage(
        "El navegador bloqueó la ventana emergente. Habilita los popups e intenta de nuevo.",
      );
      setIsFacebookLoading(false);
      return;
    }

    // Mostrar loading en el popup
    popup.document.write(`
      <html>
        <head><title>Conectando con Facebook...</title></head>
        <body style="display:flex;justify-content:center;align-items:center;height:100vh;font-family:sans-serif;background:#f5f5f5;">
          <div style="text-align:center;">
            <div style="width:40px;height:40px;border:3px solid #ddd;border-top-color:#1877F2;border-radius:50%;animation:spin 1s linear infinite;margin:0 auto 16px;"></div>
            <p style="color:#666;">Conectando con Facebook...</p>
          </div>
          <style>@keyframes spin{to{transform:rotate(360deg)}}</style>
        </body>
      </html>
    `);

    try {
      const callbackUrl = `${window.location.origin}/auth/facebook/callback`;
      const authData = await getFacebookAuthUrl(callbackUrl);

      if (!authData.authUrl) {
        popup.close();
        throw new Error("No se pudo obtener la URL de Facebook.");
      }

      // Redirigir el popup a la URL de Facebook
      popup.location.href = authData.authUrl;

      const handleMessage = async (event: MessageEvent) => {
        if (event.origin !== window.location.origin) return;

        if (event.data?.type === "FACEBOOK_AUTH_SUCCESS") {
          window.removeEventListener("message", handleMessage);
          popup.close();

          const token = event.data?.token;
          if (!token) {
            setErrorMessage("No se recibió el token de Facebook.");
            setIsFacebookLoading(false);
            return;
          }

          try {
            await loginWithFacebookCentralized({
              tempToken: token,
              recordarme: true,
            });

            trackLoginCompleted({
              auth_method: "facebook",
            });

            window.location.href = adminUrl;
          } catch (err) {
            const message =
              err instanceof Error
                ? err.message
                : "No se pudo autenticar con Facebook.";
            setErrorMessage(message);
            trackOAuthError({
              auth_method: "facebook",
              error_message: message,
              step: "backend_call",
            });
          } finally {
            setIsFacebookLoading(false);
          }
        }

        if (event.data?.type === "FACEBOOK_AUTH_CANCELLED") {
          window.removeEventListener("message", handleMessage);
          popup.close();
          setIsFacebookLoading(false);
        }

        if (event.data?.type === "FACEBOOK_AUTH_ERROR") {
          window.removeEventListener("message", handleMessage);
          popup.close();
          setErrorMessage(
            event.data?.message ||
              event.data?.error ||
              "Error en Facebook Sign-In.",
          );
          setIsFacebookLoading(false);

          trackOAuthError({
            auth_method: "facebook",
            error_message: event.data?.error || "OAuth popup error",
            step: "oauth_popup",
          });
        }
      };

      window.addEventListener("message", handleMessage);

      const popupChecker = setInterval(() => {
        if (popup.closed) {
          clearInterval(popupChecker);
          window.removeEventListener("message", handleMessage);
          setIsFacebookLoading(false);
        }
      }, 1000);
    } catch (err) {
      const message =
        err instanceof Error ? err.message : "Error al conectar con Facebook.";
      setErrorMessage(message);
      setIsFacebookLoading(false);

      trackOAuthError({
        auth_method: "facebook",
        error_message: message,
        step: "oauth_popup_init",
      });
    }
  }, []);

  const handleEmailSubmit = useCallback(async (email: string) => {
    setErrorMessage(null);
    setSuccessMessage(null);
    setIsEmailLoading(true);

    try {
      const result = await registerOwnerEmail(email, { source: "landing" });

      if (result.pendingVerification) {
        // Ya existe pero no verificado → redirigir a verificación
        window.location.href = `/verify-email?email=${encodeURIComponent(result.correo || email)}`;
        return;
      }

      // Rybbit: signup completado con email
      trackSignupCompleted({
        auth_method: "email",
        plan_key: "free",
      });

      // Redirigir directamente a la pantalla de verificación con el correo
      window.location.href = `/verify-email?email=${encodeURIComponent(email)}`;
    } catch (err) {
      const message =
        err instanceof Error ? err.message : "No se pudo registrar el correo.";
      setErrorMessage(message);

      trackOAuthError({
        auth_method: "email",
        error_message: message,
        step: "register_email",
      });
    } finally {
      setIsEmailLoading(false);
    }
  }, []);

  return (
    <main className="min-h-screen bg-gradient-soft flex items-center justify-center py-12">
      <AuthLogin
        onWhatsAppSubmit={handleWhatsAppSubmit}
        onEmailSubmit={handleEmailSubmit}
        onGoogleClick={handleGoogleClick}
        onFacebookClick={handleFacebookClick}
        isGoogleLoading={isGoogleLoading}
        isFacebookLoading={isFacebookLoading}
        isEmailLoading={isEmailLoading}
        errorMessage={errorMessage}
        successMessage={successMessage}
      />
    </main>
  );
}
