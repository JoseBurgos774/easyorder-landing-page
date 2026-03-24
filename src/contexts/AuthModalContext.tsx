"use client";

import AuthModal from "@/components/auth/AuthModal";
import {
  getFacebookAuthUrl,
  loginWithFacebookCentralized,
  loginWithGoogleCentralized,
  registerOwnerEmail,
  resendVerificationEmail,
  selectCentralizedStrictApp,
} from "@/lib/api/auth";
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

type GoogleCredentialResponse = {
  credential?: string;
};

type GooglePromptNotification = {
  isNotDisplayed: () => boolean;
  isSkippedMoment: () => boolean;
};

type GoogleIdentity = {
  accounts: {
    id: {
      initialize: (options: {
        client_id: string;
        callback: (response: GoogleCredentialResponse) => void;
        use_fedcm_for_prompt?: boolean;
      }) => void;
      prompt: (
        callback?: (notification: GooglePromptNotification) => void,
      ) => void;
    };
  };
};

declare global {
  interface Window {
    google?: GoogleIdentity;
  }
}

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

  const googleScriptPromise = useRef<Promise<void> | null>(null);
  const googleInitialized = useRef(false);
  const googleFallbackTimeoutRef = useRef<ReturnType<typeof setTimeout> | null>(
    null,
  );
  const googlePopupOpenedRef = useRef(false);
  const modalOpenTimeRef = useRef<number | null>(null);
  const authMethodAttemptedRef = useRef<
    "google" | "facebook" | "whatsapp" | "email" | "none"
  >("none");
  const [isEmailLoading, setIsEmailLoading] = useState(false);
  const [isFacebookLoading, setIsFacebookLoading] = useState(false);
  const [successMessage, setSuccessMessage] = useState<string | null>(null);

  // Resend verification states
  const [pendingVerificationEmail, setPendingVerificationEmail] = useState<
    string | null
  >(null);
  const [resendCooldown, setResendCooldown] = useState(0);
  const [isResendLoading, setIsResendLoading] = useState(false);
  const cooldownTimerRef = useRef<ReturnType<typeof setInterval> | null>(null);

  const googleClientId = useMemo(
    () => process.env.NEXT_PUBLIC_GOOGLE_CLIENT_ID,
    [],
  );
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
    setErrorMessage(null);
    setSuccessMessage(null);
    setPendingVerificationEmail(null);
    setResendCooldown(0);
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
    modalOpenTimeRef.current = null;
    authMethodAttemptedRef.current = "none";
  };

  const loadGoogleScript = useCallback(() => {
    if (typeof window === "undefined")
      return Promise.reject(new Error("Window not available"));
    if (window.google?.accounts?.id) return Promise.resolve();

    if (!googleScriptPromise.current) {
      googleScriptPromise.current = new Promise<void>((resolve, reject) => {
        const script = document.createElement("script");
        script.src = "https://accounts.google.com/gsi/client";
        script.async = true;
        script.defer = true;
        script.onload = () => resolve();
        script.onerror = () =>
          reject(new Error("No se pudo cargar Google Identity Services"));
        document.head.appendChild(script);
      });
    }

    return googleScriptPromise.current;
  }, []);

  const handleGoogleCredential = useCallback(async (credential: string) => {
    googlePopupOpenedRef.current = false;
    if (googleFallbackTimeoutRef.current) {
      clearTimeout(googleFallbackTimeoutRef.current);
      googleFallbackTimeoutRef.current = null;
    }

    setIsGoogleLoading(true);
    setErrorMessage(null);
    authMethodAttemptedRef.current = "google";

    try {
      const response = await loginWithGoogleCentralized({
        idToken: credential,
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
  }, []);

  const ensureGoogleInitialized = useCallback(async () => {
    if (!googleClientId)
      throw new Error("NEXT_PUBLIC_GOOGLE_CLIENT_ID no está configurado");
    await loadGoogleScript();
    if (!window.google?.accounts?.id)
      throw new Error("Google Identity Services no disponible");

    if (!googleInitialized.current) {
      window.google.accounts.id.initialize({
        client_id: googleClientId,
        callback: async (response) => {
          const credential = response.credential;
          if (credential) {
            await handleGoogleCredential(credential);
          } else {
            setErrorMessage("No se recibió el token de Google.");
            setIsGoogleLoading(false);
          }
        },
        use_fedcm_for_prompt: true,
      });
      googleInitialized.current = true;
    }
  }, [googleClientId, handleGoogleCredential, loadGoogleScript]);

  const openOAuthPopup = useCallback(async () => {
    try {
      if (googlePopupOpenedRef.current) return;
      googlePopupOpenedRef.current = true;

      if (!authServiceUrl) {
        throw new Error("URL del servicio de autenticación no configurada.");
      }

      const callbackUrl = `${window.location.origin}/auth/google/callback`;
      const res = await fetch(
        `${authServiceUrl.replace(/\/$/, "")}/api/auth/google/auth-url?redirect_uri=${encodeURIComponent(callbackUrl)}`,
      );
      const data = await res.json();

      if (!res.ok || !data.url)
        throw new Error(
          data?.mensaje || "No se pudo obtener la URL de Google.",
        );

      const width = 500;
      const height = 600;
      const left = window.screen.width / 2 - width / 2;
      const top = window.screen.height / 2 - height / 2;

      const popup = window.open(
        data.url,
        "GoogleOAuth",
        `width=${width},height=${height},left=${left},top=${top}`,
      );

      if (!popup) {
        throw new Error(
          "El navegador bloqueó la ventana emergente. Habilita los popups e intenta de nuevo.",
        );
      }

      const handleMessage = (event: MessageEvent) => {
        if (event.origin !== window.location.origin) return;

        if (event.data?.type === "GOOGLE_AUTH_SUCCESS") {
          window.removeEventListener("message", handleMessage);
          popup?.close();
          const token = event.data.idToken;
          if (token) {
            void handleGoogleCredential(token);
          } else {
            setErrorMessage("No se recibió el token de Google.");
            setIsGoogleLoading(false);
            googlePopupOpenedRef.current = false;
          }
        } else if (event.data?.type === "GOOGLE_AUTH_ERROR") {
          window.removeEventListener("message", handleMessage);
          popup?.close();
          setErrorMessage(event.data.error || "Error en Google Sign-In");
          setIsGoogleLoading(false);
          googlePopupOpenedRef.current = false;

          trackOAuthError({
            auth_method: "google",
            error_message: event.data.error || "OAuth popup error",
            step: "oauth_popup",
          });
        }
      };
      window.addEventListener("message", handleMessage);

      // Verificar si el popup fue cerrado manualmente
      const popupChecker = setInterval(() => {
        if (popup.closed) {
          clearInterval(popupChecker);
          window.removeEventListener("message", handleMessage);
          setIsGoogleLoading(false);
          googlePopupOpenedRef.current = false;
        }
      }, 1000);
    } catch (err) {
      const message =
        err instanceof Error ? err.message : "Error al conectar con Google.";
      setErrorMessage(message);
      setIsGoogleLoading(false);
      googlePopupOpenedRef.current = false;

      trackOAuthError({
        auth_method: "google",
        error_message: message,
        step: "oauth_popup_init",
      });
    }
  }, [authServiceUrl, handleGoogleCredential]);

  const handleGoogleClick = useCallback(async () => {
    setErrorMessage(null);
    setIsGoogleLoading(true);
    authMethodAttemptedRef.current = "google";

    googlePopupOpenedRef.current = false;
    if (googleFallbackTimeoutRef.current) {
      clearTimeout(googleFallbackTimeoutRef.current);
      googleFallbackTimeoutRef.current = null;
    }

    try {
      await ensureGoogleInitialized();

      // Si GSI no responde rápido, forzamos popup para no dejar al usuario esperando.
      googleFallbackTimeoutRef.current = setTimeout(() => {
        void openOAuthPopup();
      }, 1200);

      window.google?.accounts.id.prompt((notification) => {
        if (googleFallbackTimeoutRef.current) {
          clearTimeout(googleFallbackTimeoutRef.current);
          googleFallbackTimeoutRef.current = null;
        }

        if (notification.isNotDisplayed() || notification.isSkippedMoment()) {
          void openOAuthPopup();
          return;
        }

        // En algunos navegadores FedCM no muestra selector visible; garantizamos fallback.
        googleFallbackTimeoutRef.current = setTimeout(() => {
          void openOAuthPopup();
        }, 600);
      });
    } catch {
      if (googleFallbackTimeoutRef.current) {
        clearTimeout(googleFallbackTimeoutRef.current);
        googleFallbackTimeoutRef.current = null;
      }
      void openOAuthPopup();
    }
  }, [ensureGoogleInitialized, openOAuthPopup]);

  const handleWhatsAppSubmit = (phone: string) => {
    // Rybbit: signup_started cuando se envía el formulario de WhatsApp
    authMethodAttemptedRef.current = "whatsapp";
    trackSignupStarted({ cta_location: "header" });
    window.location.href = `${adminUrl}/auth/whatsapp?phone=${encodeURIComponent(phone)}`;
  };

  const handleFacebookToken = useCallback(
    async (tempToken: string) => {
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
    },
    [],
  );

  const handleFacebookClick = useCallback(async () => {
    setErrorMessage(null);
    setIsFacebookLoading(true);
    authMethodAttemptedRef.current = "facebook";
    trackSignupStarted({ cta_location: "header" });

    try {
      const callbackUrl = `${window.location.origin}/auth/facebook/callback`;
      const authData = await getFacebookAuthUrl(callbackUrl);

      if (!authData.authUrl) {
        throw new Error("No se pudo obtener la URL de Facebook.");
      }

      const width = 520;
      const height = 700;
      const left = window.screen.width / 2 - width / 2;
      const top = window.screen.height / 2 - height / 2;

      const popup = window.open(
        authData.authUrl,
        "FacebookOAuth",
        `width=${width},height=${height},left=${left},top=${top}`,
      );

      if (!popup) {
        throw new Error(
          "El navegador bloqueó la ventana emergente. Habilita los popups e intenta de nuevo.",
        );
      }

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
            event.data?.message || event.data?.error || "Error en Facebook Sign-In.",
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
        // Correo existe pero no está verificado → mostrar CTA de reenvío
        // Rybbit: El usuario NO completó el registro, solo puso su correo
        trackRegistrationPendingVerification({
          auth_method: "email",
          email_domain: emailDomain,
        });
        setPendingVerificationEmail(result.correo || email);
        setErrorMessage(null);
        return;
      }

      // Rybbit: signup completado con email (el usuario SÍ completó el registro)
      trackSignupCompleted({
        auth_method: "email",
        plan_key: "free",
      });

      setSuccessMessage(
        "¡Registro exitoso! Revisa tu correo electrónico para verificar tu cuenta y establecer tu contraseña.",
      );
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
        onEmailSubmit={handleEmailSubmit}
        onGoogleClick={handleGoogleClick}
        onFacebookClick={handleFacebookClick}
        isGoogleLoading={isGoogleLoading}
        isFacebookLoading={isFacebookLoading}
        isEmailLoading={isEmailLoading}
        errorMessage={errorMessage}
        successMessage={successMessage}
        pendingVerificationEmail={pendingVerificationEmail}
        resendCooldown={resendCooldown}
        isResendLoading={isResendLoading}
        onResendClick={handleResendVerification}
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
