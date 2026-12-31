"use client";

import AuthModal from "@/components/auth/AuthModal";
import {
  getFacebookAuthUrl,
  loginWithFacebookCentralized,
  loginWithGoogleCentralized,
  loginWithWhatsAppCentralized,
  requestWhatsAppOTP,
  claimWhatsAppSession,
  registerOwnerEmail,
  resendVerificationEmail,
  selectCentralizedStrictApp,
  buildGoogleAuthUrl,
} from "@/lib/api/auth";
import { urlDeAcceso } from "@/lib/auth/dominio-acceso";
import { getDestinationByRole } from "@/lib/auth/portal-routing";
import {
  trackSignupStarted,
  trackSignupCompleted,
  trackLoginCompleted,
  trackOAuthError,
  trackModalAbandoned,
  trackEmailSubmitted,
  trackRegistrationPendingVerification,
} from "@/lib/rybbit-tracking";
import {
  createContext,
  useContext,
  useState,
  ReactNode,
  useCallback,
  useRef,
  useMemo,
  useEffect,
} from "react";

interface AuthModalContextType {
  isOpen: boolean;
  openModal: () => void;
  closeModal: () => void;
}

const AuthModalContext = createContext<AuthModalContextType | undefined>(
  undefined,
);

export function AuthModalProvider({ children }: { children: ReactNode }) {
  const adminUrl =
    process.env.NEXT_PUBLIC_ADMIN_URL || "https://admin.easyorder.mx";
  const [isOpen, setIsOpen] = useState(false);
  const [isGoogleLoading, setIsGoogleLoading] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  const modalOpenTimeRef = useRef<number | null>(null);
  const authMethodAttemptedRef = useRef<
    "google" | "facebook" | "whatsapp" | "email" | "none"
  >("none");
  const [isEmailLoading, setIsEmailLoading] = useState(false);
  const [isFacebookLoading, setIsFacebookLoading] = useState(false);
  const [isWhatsAppLoading, setIsWhatsAppLoading] = useState(false);
  const [successMessage, setSuccessMessage] = useState<string | null>(null);
  const [otpStep, setOtpStep] = useState<"phone" | "code">("phone");
  const [otpExpireSeconds, setOtpExpireSeconds] = useState(300);
  const whatsappPhoneRef = useRef<string | null>(null);

  // Resend verification states
  const [pendingVerificationEmail, setPendingVerificationEmail] = useState<
    string | null
  >(null);
  const [resendCooldown, setResendCooldown] = useState(0);
  const [isResendLoading, setIsResendLoading] = useState(false);
  const cooldownTimerRef = useRef<ReturnType<typeof setInterval> | null>(null);

  const authServiceUrl = useMemo(
    () => process.env.NEXT_PUBLIC_AUTH_SERVICE_URL,
    [],
  );

  // Countdown timer effect
  useEffect(() => {
    if (resendCooldown > 0) {
      cooldownTimerRef.current = setInterval(() => {
        setResendCooldown((prev) => {
          if (prev <= 1) {
            if (cooldownTimerRef.current)
              clearInterval(cooldownTimerRef.current);
            return 0;
          }
          return prev - 1;
        });
      }, 1000);
    }
    return () => {
      if (cooldownTimerRef.current) clearInterval(cooldownTimerRef.current);
    };
  }, [resendCooldown > 0]);

  const openModal = () => {
    // En easyorder.app no se puede guardar la sesión: se entra en easyorder.mx.
    const acceso = urlDeAcceso(
      window.location,
      sessionStorage.getItem("easyorder_current_utm"),
    );
    if (acceso) {
      trackSignupStarted({ cta_location: "header" });
      window.location.assign(acceso);
      return;
    }

    setErrorMessage(null);
    setSuccessMessage(null);
    setPendingVerificationEmail(null);
    setResendCooldown(0);
    setOtpStep("phone");
    setIsOpen(true);
    // Rybbit: Registrar tiempo de apertura del modal
    modalOpenTimeRef.current = Date.now();
    authMethodAttemptedRef.current = "none";
    // Rybbit: signup_started cuando se abre el modal de autenticación
    trackSignupStarted({ cta_location: "header" });
  };

  const closeModal = () => {
    // Rybbit: Rastrear abandono si el modal se cierra sin completar
    if (isOpen && modalOpenTimeRef.current) {
      const timeSpentSeconds = Math.round(
        (Date.now() - modalOpenTimeRef.current) / 1000,
      );
      trackModalAbandoned({
        time_spent_seconds: timeSpentSeconds,
        auth_method_attempted: authMethodAttemptedRef.current,
        step_reached: errorMessage ? "error_shown" : "modal_opened",
      });
    }

    setIsOpen(false);
    setErrorMessage(null);
    setSuccessMessage(null);
    setPendingVerificationEmail(null);
    setResendCooldown(0);
    setOtpStep("phone");
    whatsappPhoneRef.current = null;
    modalOpenTimeRef.current = null;
    authMethodAttemptedRef.current = "none";
  };

  const handleGoogleClick = useCallback(async () => {
    setErrorMessage(null);
    setIsGoogleLoading(true);
    authMethodAttemptedRef.current = "google";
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
      const res = await fetch(buildGoogleAuthUrl(authServiceUrl, callbackUrl));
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
            const response = await loginWithGoogleCentralized({
              idToken: token,
              recordarme: true,
            });

            trackLoginCompleted({ auth_method: "google" });

            let preferredRole: "admin" | undefined;
            if (response.usuario.rol_id === 4) {
              preferredRole = "admin";
              try {
                await selectCentralizedStrictApp("administracion");
              } catch {
                // Si falla la persistencia del portal, continuamos con la redirección.
              }
            }

            const target = getDestinationByRole(
              response.usuario,
              "/",
              preferredRole,
            );
            if (target) {
              window.location.href = target;
              return;
            }

            setErrorMessage(
              "Tu cuenta no tiene acceso configurado. Contacta soporte.",
            );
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

  const handleWhatsAppSubmit = useCallback(async (phone: string) => {
    setErrorMessage(null);
    setIsWhatsAppLoading(true);
    authMethodAttemptedRef.current = "whatsapp";
    whatsappPhoneRef.current = phone;

    try {
      const isMobile =
        typeof navigator !== "undefined" &&
        /Mobi|Android/i.test(navigator.userAgent);
      const source = isMobile ? "mobile" : "desktop";
      const result = await requestWhatsAppOTP(phone, source);
      setOtpExpireSeconds(result.expira_en_segundos || 600);
      setOtpStep("code");

      // Return magic_token for SSE listener in AuthLogin component
      return {
        magic_token: result.magic_token,
        expira_en_segundos: result.expira_en_segundos,
      };
    } catch (err) {
      const message =
        err instanceof Error ? err.message : "No se pudo enviar el código.";
      setErrorMessage(message);
      trackOAuthError({
        auth_method: "whatsapp",
        error_message: message,
        step: "request_otp",
      });
    } finally {
      setIsWhatsAppLoading(false);
    }
  }, []);

  const handleMagicLinkSuccess = useCallback(async (claimToken: string) => {
    setIsWhatsAppLoading(true);
    setErrorMessage(null);

    try {
      const response = await claimWhatsAppSession({
        claim_token: claimToken,
        recordarme: true,
      });

      trackLoginCompleted({ auth_method: "whatsapp" });

      let preferredRole: "admin" | undefined;
      if (response.usuario.rol_id === 4) {
        preferredRole = "admin";
        try {
          await selectCentralizedStrictApp("administracion");
        } catch {
          // Si falla la persistencia del portal, continuamos.
        }
      }

      const target = getDestinationByRole(response.usuario, "/", preferredRole);
      if (target) {
        window.location.href = target;
        return;
      }

      setErrorMessage(
        "Tu cuenta no tiene acceso configurado. Contacta soporte.",
      );
    } catch (err) {
      const message =
        err instanceof Error
          ? err.message
          : "No se pudo completar la autenticación.";
      setErrorMessage(message);
      trackOAuthError({
        auth_method: "whatsapp",
        error_message: message,
        step: "verify_otp",
      });
    } finally {
      setIsWhatsAppLoading(false);
    }
  }, []);

  const handleWhatsAppVerify = useCallback(
    async (phone: string, code: string) => {
      setErrorMessage(null);
      setIsWhatsAppLoading(true);

      try {
        const response = await loginWithWhatsAppCentralized({
          telefono: phone,
          codigo: code,
          recordarme: true,
        });

        trackLoginCompleted({ auth_method: "whatsapp" });

        let preferredRole: "admin" | undefined;
        if (response.usuario.rol_id === 4) {
          preferredRole = "admin";
          try {
            await selectCentralizedStrictApp("administracion");
          } catch {
            // Si falla la persistencia del portal, continuamos.
          }
        }

        const target = getDestinationByRole(
          response.usuario,
          "/",
          preferredRole,
        );
        if (target) {
          window.location.href = target;
          return;
        }

        setErrorMessage(
          "Tu cuenta no tiene acceso configurado. Contacta soporte.",
        );
      } catch (err) {
        const message =
          err instanceof Error
            ? err.message
            : "No se pudo verificar el código.";
        setErrorMessage(message);
        trackOAuthError({
          auth_method: "whatsapp",
          error_message: message,
          step: "verify_otp",
        });
      } finally {
        setIsWhatsAppLoading(false);
      }
    },
    [],
  );

  const handleRequestNewCode = useCallback(async () => {
    if (whatsappPhoneRef.current) {
      await handleWhatsAppSubmit(whatsappPhoneRef.current);
    }
  }, [handleWhatsAppSubmit]);

  const handleBackToPhone = useCallback(() => {
    setOtpStep("phone");
    setErrorMessage(null);
  }, []);

  const handleFacebookToken = useCallback(async (tempToken: string) => {
    setIsFacebookLoading(true);
    setErrorMessage(null);

    try {
      const response = await loginWithFacebookCentralized({
        tempToken,
        recordarme: true,
      });

      trackLoginCompleted({ auth_method: "facebook" });

      let preferredRole: "admin" | undefined;
      if (response.usuario.rol_id === 4) {
        preferredRole = "admin";
        try {
          await selectCentralizedStrictApp("administracion");
        } catch {
          // Si falla la persistencia del portal, continuamos con la redirección.
        }
      }

      const target = getDestinationByRole(response.usuario, "/", preferredRole);
      if (target) {
        window.location.href = target;
        return;
      }

      setErrorMessage(
        "Tu cuenta no tiene acceso configurado. Contacta soporte.",
      );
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
  }, []);

  const handleFacebookClick = useCallback(async () => {
    setErrorMessage(null);
    setIsFacebookLoading(true);
    authMethodAttemptedRef.current = "facebook";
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

      const handleMessage = (event: MessageEvent) => {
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

          void handleFacebookToken(token);
        }

        if (event.data?.type === "FACEBOOK_AUTH_CANCELLED") {
          window.removeEventListener("message", handleMessage);
          popup.close();
          setIsFacebookLoading(false);
          // No mostrar error - el usuario simplemente canceló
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
  }, [handleFacebookToken]);

  const handleEmailSubmit = useCallback(async (email: string) => {
    setErrorMessage(null);
    setSuccessMessage(null);
    setPendingVerificationEmail(null);
    setIsEmailLoading(true);
    authMethodAttemptedRef.current = "email";

    // Rybbit: Trackear que el usuario envió su correo (ANTES de saber si se registró)
    const emailDomain = email.split("@")[1] || undefined;
    trackEmailSubmitted({
      email_domain: emailDomain,
      cta_location: "modal",
    });

    try {
      const result = await registerOwnerEmail(email, { source: "landing" });

      if (result.pendingVerification) {
        // Correo existe pero no está verificado → redirigir a verificación
        // Rybbit: El usuario NO completó el registro, solo puso su correo
        trackRegistrationPendingVerification({
          auth_method: "email",
          email_domain: emailDomain,
        });
        window.location.href = `/verify-email?email=${encodeURIComponent(result.correo || email)}`;
        return;
      }

      // Rybbit: signup completado con email (el usuario SÍ completó el registro)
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

  const handleResendVerification = useCallback(async () => {
    if (!pendingVerificationEmail || resendCooldown > 0) return;

    setIsResendLoading(true);
    setErrorMessage(null);
    setSuccessMessage(null);

    try {
      const mensaje = await resendVerificationEmail(pendingVerificationEmail);
      setSuccessMessage(mensaje);
      setResendCooldown(60);
    } catch (err) {
      const message =
        err instanceof Error ? err.message : "No se pudo reenviar el correo.";
      setErrorMessage(message);
    } finally {
      setIsResendLoading(false);
    }
  }, [pendingVerificationEmail, resendCooldown]);

  return (
    <AuthModalContext.Provider value={{ isOpen, openModal, closeModal }}>
      {children}
      <AuthModal
        isOpen={isOpen}
        onClose={closeModal}
        onWhatsAppSubmit={handleWhatsAppSubmit}
        onWhatsAppVerify={handleWhatsAppVerify}
        onMagicLinkSuccess={handleMagicLinkSuccess}
        onEmailSubmit={handleEmailSubmit}
        onGoogleClick={handleGoogleClick}
        onFacebookClick={handleFacebookClick}
        isGoogleLoading={isGoogleLoading}
        isFacebookLoading={isFacebookLoading}
        isEmailLoading={isEmailLoading}
        isWhatsAppLoading={isWhatsAppLoading}
        errorMessage={errorMessage}
        successMessage={successMessage}
        pendingVerificationEmail={pendingVerificationEmail}
        resendCooldown={resendCooldown}
        isResendLoading={isResendLoading}
        onResendClick={handleResendVerification}
        otpStep={otpStep}
        otpExpireSeconds={otpExpireSeconds}
        onRequestNewCode={handleRequestNewCode}
        onBackToPhone={handleBackToPhone}
      />
    </AuthModalContext.Provider>
  );
}

export function useAuthModal() {
  const context = useContext(AuthModalContext);
  if (context === undefined) {
    throw new Error("useAuthModal must be used within an AuthModalProvider");
  }
  return context;
}

export function useAuthModalSafe() {
  const context = useContext(AuthModalContext);
  return context;
}
