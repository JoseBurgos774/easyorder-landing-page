"use client";

import {
  CoreAuthenticatedUser,
  getCentralizedActiveSession,
  getFacebookAuthUrl,
  loginWithEmailPasswordCentralized,
  loginWithFacebookCentralized,
  loginWithGoogleCentralized,
  loginWithWhatsAppCentralized,
  requestWhatsAppOTP,
  selectCentralizedStrictApp,
  claimWhatsAppSession,
  buildGoogleAuthUrl,
} from "@/lib/api/auth";
import PhoneInput, { isValidPhoneNumber } from "react-phone-number-input";
import "react-phone-number-input/style.css";
import PhoneCountrySelect from "@/components/auth/PhoneCountrySelect";
import {
  RoleOption,
  getDestinationByKnownApp,
  getDestinationByRole,
  getRoleDestinations,
  getSafeNextPath,
  sanitizeNextPath,
} from "@/lib/auth/portal-routing";
import {
  ArrowLeft,
  ChefHat,
  Eye,
  EyeOff,
  Sparkles,
  UtensilsCrossed,
} from "lucide-react";
import { motion } from "framer-motion";
import Link from "next/link";
import { useCallback, useEffect, useMemo, useRef, useState } from "react";


// EASY-2465 resuelto: el flujo vuelve a estar disponible. Se habia ocultado
// porque el OTP salia por Baileys (WhatsApp no oficial) y los numeros se
// cayeron. Ahora el codigo lo entrega la cascada del auth-service, que tiene
// SMS via AWS End User Messaging como canal activo.
//
// OJO: requiere WHATSAPP_REGISTRO_HABILITADO=true en el auth-service. Si esa
// variable no esta puesta, /whatsapp/request-otp responde 503 y el boton falla.
// Este boton es independiente del de AuthLogin.tsx.
const WHATSAPP_REGISTRO_HABILITADO = true

const valueProps = [
  {
    title: "Control de tu restaurante",
    description:
      "Pedidos, mesas y cierre del día en un solo flujo dentro de easy order.",
    icon: ChefHat,
  },
  {
    title: "Operación al momento",
    description: "Tu equipo entra rapido para seguir atendiendo sin pausas.",
    icon: Sparkles,
  },
  {
    title: "Experiencia easy order",
    description:
      "Misma experiencia visual para administración, cocina y meseros.",
    icon: UtensilsCrossed,
  },
];

export default function LoginPage() {
  const [correo, setCorreo] = useState(() =>
    typeof window === "undefined"
      ? ""
      : new URLSearchParams(window.location.search).get("email") || "",
  );
  const [contrasenia, setContrasenia] = useState("");
  const contraseniaRef = useRef<HTMLInputElement | null>(null);
  const [recordarme, setRecordarme] = useState(true);
  const [mostrarContrasenia, setMostrarContrasenia] = useState(false);
  const [cargando, setCargando] = useState(false);
  const [cargandoGoogle, setCargandoGoogle] = useState(false);
  const [cargandoFacebook, setCargandoFacebook] = useState(false);
  const [cargandoWhatsapp, setCargandoWhatsapp] = useState(false);
  const [resolviendoPortal, setResolviendoPortal] = useState(false);

  // WhatsApp OTP states
  const [whatsappStep, setWhatsappStep] = useState<"hidden" | "phone" | "code">("hidden");
  const [whatsappPhone, setWhatsappPhone] = useState<string | undefined>();
  const [whatsappResendCooldown, setWhatsappResendCooldown] = useState(0);
  const [otpDigits, setOtpDigits] = useState<string[]>(["" ,"", "", "", "", ""]);
  const [otpExpireTimer, setOtpExpireTimer] = useState(300);
  const otpInputRefs = useRef<(HTMLInputElement | null)[]>([]);
  const [error, setError] = useState<string | null>(null);
  const [whatsappAviso, setWhatsappAviso] = useState<string | null>(null);
  const [usuarioPendiente, setUsuarioPendiente] =
    useState<CoreAuthenticatedUser | null>(null);

  const authServiceUrl = useMemo(
    () => process.env.NEXT_PUBLIC_AUTH_SERVICE_URL,
    [],
  );

  const roleOptions = useMemo(
    () =>
      usuarioPendiente ? getRoleDestinations(usuarioPendiente.rol_id) : [],
    [usuarioPendiente],
  );

  const getCurrentNextPath = useCallback(() => {
    const nextParam = new URLSearchParams(window.location.search).get("next");
    return sanitizeNextPath(getSafeNextPath(nextParam));
  }, []);

  const doRedirectByRole = useCallback(
    async (usuario: CoreAuthenticatedUser, preferredRole?: RoleOption) => {
      const nextPath = getCurrentNextPath();

      setResolviendoPortal(true);

      const target = getDestinationByRole(usuario, nextPath, preferredRole);
      if (target) {
        window.location.replace(target);
        return;
      }

      setResolviendoPortal(false);
      setError("Tu cuenta no tiene acceso configurado. Contacta soporte.");
    },
    [getCurrentNextPath],
  );

  const redirectByKnownApp = useCallback(
    (app: string) => {
      const nextPath = getCurrentNextPath();
      const target = getDestinationByKnownApp(app, nextPath);

      if (target) {
        window.location.replace(target);
        return true;
      }

      return false;
    },
    [getCurrentNextPath],
  );

  useEffect(() => {
    if (correo) contraseniaRef.current?.focus();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useEffect(() => {
    let cancelled = false;

    const resolveExistingSession = async () => {
      try {
        const active = await getCentralizedActiveSession();
        if (cancelled) return;

        if (active?.authenticated && active.usuario) {
          // Dueño y Gerente siempre van a gestión directamente
          if ([3, 4].includes(active.usuario.rol_id)) {
            void doRedirectByRole(active.usuario);
            return;
          }

          const redirectedByApp = active.app
            ? redirectByKnownApp(active.app)
            : false;
          if (!redirectedByApp) {
            void doRedirectByRole(active.usuario);
          }
        }
      } catch {
        // Si falla la verificacion, el usuario puede iniciar sesion normalmente.
      }
    };

    resolveExistingSession();
    return () => {
      cancelled = true;
    };
  }, [doRedirectByRole, redirectByKnownApp]);

  const handleSubmit = useCallback(
    async (event: React.FormEvent<HTMLFormElement>) => {
      event.preventDefault();
      setError(null);
      setUsuarioPendiente(null);
      setResolviendoPortal(false);
      setCargando(true);

      try {
        const response = await loginWithEmailPasswordCentralized({
          correo_electronico: correo.trim(),
          contrasenia,
          recordarme,
        });

        await doRedirectByRole(response.usuario);
      } catch (err) {
        const message =
          err instanceof Error ? err.message : "No se pudo iniciar sesion.";
        setError(message);
      } finally {
        setCargando(false);
      }
    },
    [correo, contrasenia, doRedirectByRole, recordarme],
  );

  const handleGoogleClick = useCallback(async () => {
    setError(null);
    setUsuarioPendiente(null);
    setResolviendoPortal(false);
    setCargandoGoogle(true);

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
      setError("El navegador bloqueó la ventana emergente. Habilita los popups e intenta de nuevo.");
      setCargandoGoogle(false);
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
            setError("No se recibió el token de Google.");
            setCargandoGoogle(false);
            return;
          }

          try {
            const response = await loginWithGoogleCentralized({
              idToken: token,
              recordarme,
            });
            await doRedirectByRole(response.usuario);
          } catch (err) {
            const message =
              err instanceof Error
                ? err.message
                : "No se pudo autenticar con Google.";
            setError(message);
          } finally {
            setCargandoGoogle(false);
          }
        }

        if (event.data?.type === "GOOGLE_AUTH_ERROR") {
          window.removeEventListener("message", handleMessage);
          popup.close();
          setError(event.data?.error || "Error en Google Sign-In.");
          setCargandoGoogle(false);
        }
      };

      window.addEventListener("message", handleMessage);

      const popupChecker = setInterval(() => {
        if (popup.closed) {
          clearInterval(popupChecker);
          window.removeEventListener("message", handleMessage);
          setCargandoGoogle(false);
        }
      }, 1000);
    } catch (err) {
      const message =
        err instanceof Error ? err.message : "Error al conectar con Google.";
      setError(message);
      setCargandoGoogle(false);
    }
  }, [authServiceUrl, doRedirectByRole, recordarme]);

  const handleFacebookToken = useCallback(
    async (tempToken: string) => {
      setCargandoFacebook(true);
      setError(null);
      setUsuarioPendiente(null);
      setResolviendoPortal(false);

      try {
        const response = await loginWithFacebookCentralized({
          tempToken,
          recordarme,
        });
        await doRedirectByRole(response.usuario);
      } catch (err) {
        const message =
          err instanceof Error
            ? err.message
            : "No se pudo autenticar con Facebook.";
        setError(message);
      } finally {
        setCargandoFacebook(false);
      }
    },
    [doRedirectByRole, recordarme],
  );

  const handleFacebookClick = useCallback(async () => {
    setError(null);
    setUsuarioPendiente(null);
    setResolviendoPortal(false);
    setCargandoFacebook(true);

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
      setError("El navegador bloqueó la ventana emergente. Habilita los popups e intenta de nuevo.");
      setCargandoFacebook(false);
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
            setError("No se recibió el token de Facebook.");
            setCargandoFacebook(false);
            return;
          }

          void handleFacebookToken(token);
        }

        if (event.data?.type === "FACEBOOK_AUTH_CANCELLED") {
          window.removeEventListener("message", handleMessage);
          popup.close();
          setCargandoFacebook(false);
          // No mostrar error - el usuario simplemente canceló
        }

        if (event.data?.type === "FACEBOOK_AUTH_ERROR") {
          window.removeEventListener("message", handleMessage);
          popup.close();
          setError(event.data?.message || event.data?.error || "Error en Facebook Sign-In.");
          setCargandoFacebook(false);
        }
      };

      window.addEventListener("message", handleMessage);

      const popupChecker = setInterval(() => {
        if (popup.closed) {
          clearInterval(popupChecker);
          window.removeEventListener("message", handleMessage);
          setCargandoFacebook(false);
        }
      }, 1000);
    } catch (err) {
      const message =
        err instanceof Error ? err.message : "Error al conectar con Facebook.";
      setError(message);
      setCargandoFacebook(false);
    }
  }, [handleFacebookToken]);

  const handleWhatsappClick = useCallback(() => {
    setError(null);
    setWhatsappAviso(null);
    setUsuarioPendiente(null);
    setWhatsappStep("phone");
  }, []);

  const sseRef = useRef<EventSource | null>(null);

  const handleWhatsappRequestOTP = useCallback(async () => {
    if (!whatsappPhone || !isValidPhoneNumber(whatsappPhone)) return;
    setError(null);
    setWhatsappAviso(null);
    setCargandoWhatsapp(true);
    setWhatsappResendCooldown(60);
    try {
      const isMobile = typeof navigator !== 'undefined' && /Mobi|Android/i.test(navigator.userAgent);
      const source = isMobile ? 'mobile' : 'desktop';
      const result = await requestWhatsAppOTP(whatsappPhone, source);
      setOtpExpireTimer(result.expira_en_segundos || 600);
      setOtpDigits(["", "", "", "", "", ""]);
      setWhatsappStep("code");
      // Se nombra UNICAMENTE el canal por el que salio el codigo, nunca por el
      // que no salio: el orden de la cascada es configurable en el auth-service
      // (OTP_CANALES), asi que dar por hecho que se intento WhatsApp primero
      // dejo de ser cierto cuando el SMS paso al frente.
      const NOMBRE_CANAL: Record<string, string> = {
        sms: "SMS",
        email: "correo electrónico",
      };
      setWhatsappAviso(
        result.canal && result.canal !== "whatsapp"
          ? `Te enviamos el código por ${NOMBRE_CANAL[result.canal] ?? result.canal}.`
          : null,
      );
      setTimeout(() => otpInputRefs.current[0]?.focus(), 150);

      // --- SSE Cross-Device: Listen for magic link click ---
      const magicToken = result.magic_token;
      if (magicToken) {
        // Close previous SSE if any
        if (sseRef.current) { sseRef.current.close(); sseRef.current = null; }

        const coreUrl = (process.env.NEXT_PUBLIC_API_URL || "http://localhost:3000").replace(/\/$/, "");
        const sse = new EventSource(`${coreUrl}/api/auth/v2/whatsapp-stream?token=${magicToken}`, { withCredentials: true });
        sseRef.current = sse;

        sse.onmessage = async (event) => {
          try {
            const data = JSON.parse(event.data);
            if (data.status === "consumed" && data.claim_token) {
              sse.close();
              sseRef.current = null;
              setCargandoWhatsapp(true);
              const response = await claimWhatsAppSession({
                claim_token: data.claim_token,
                recordarme,
              });
              await doRedirectByRole(response.usuario);
            }
          } catch (err) {
            console.error("[SSE] Error procesando evento:", err);
          }
        };

        sse.onerror = () => {
          sse.close();
          sseRef.current = null;
        };
      }
    } catch (err) {
      const message = err instanceof Error ? err.message : "No se pudo enviar el código.";
      setError(message);
      setWhatsappAviso(null);
    } finally {
      setCargandoWhatsapp(false);
    }
  }, [whatsappPhone, recordarme, doRedirectByRole]);

  const handleWhatsappVerify = useCallback(async (code: string) => {
    if (!whatsappPhone || code.length !== 6) return;
    setError(null);
    setCargandoWhatsapp(true);
    try {
      const response = await loginWithWhatsAppCentralized({
        telefono: whatsappPhone,
        codigo: code,
        recordarme,
      });
      await doRedirectByRole(response.usuario);
    } catch (err) {
      const message = err instanceof Error ? err.message : "No se pudo verificar el código.";
      setError(message);
    } finally {
      setCargandoWhatsapp(false);
    }
  }, [whatsappPhone, recordarme, doRedirectByRole]);

  const handleOtpDigitChange = useCallback((index: number, value: string) => {
    if (!/^\d*$/.test(value)) return;
    setOtpDigits(prev => {
      const next = [...prev];
      if (value.length > 1) {
        const digits = value.slice(0, 6 - index).split("");
        digits.forEach((d, i) => { if (index + i < 6) next[index + i] = d; });
        const focusIdx = Math.min(index + digits.length, 5);
        setTimeout(() => otpInputRefs.current[focusIdx]?.focus(), 0);
      } else {
        next[index] = value;
        if (value && index < 5) setTimeout(() => otpInputRefs.current[index + 1]?.focus(), 0);
      }
      return next;
    });
  }, []);

  const handleOtpKeyDown = useCallback((index: number, e: React.KeyboardEvent) => {
    if (e.key === "Backspace") {
      setOtpDigits(prev => {
        if (!prev[index] && index > 0) {
          const next = [...prev];
          next[index - 1] = "";
          setTimeout(() => otpInputRefs.current[index - 1]?.focus(), 0);
          return next;
        }
        return prev;
      });
    }
  }, []);

  const handleOtpPaste = useCallback((e: React.ClipboardEvent) => {
    e.preventDefault();
    const pasted = e.clipboardData.getData("text").replace(/\D/g, "").slice(0, 6);
    if (pasted) {
      const digits = pasted.split("");
      setOtpDigits(prev => {
        const next = [...prev];
        digits.forEach((d, i) => { next[i] = d; });
        return next;
      });
      setTimeout(() => otpInputRefs.current[Math.min(digits.length, 5)]?.focus(), 0);
    }
  }, []);

  const otpCode = otpDigits.join("");

  // Auto-submit OTP when 6 digits entered
  useEffect(() => {
    if (whatsappStep === "code" && otpCode.length === 6) {
      void handleWhatsappVerify(otpCode);
    }
  }, [otpCode, whatsappStep, handleWhatsappVerify]);

  // OTP countdown timer
  useEffect(() => {
    if (whatsappStep !== "code" || otpExpireTimer <= 0) return;
    const iv = setInterval(() => setOtpExpireTimer(t => Math.max(0, t - 1)), 1000);
    return () => clearInterval(iv);
  }, [whatsappStep, otpExpireTimer]);

  // WhatsApp resend countdown
  useEffect(() => {
    if (whatsappResendCooldown <= 0) return;
    const iv = setInterval(() => setWhatsappResendCooldown(t => Math.max(0, t - 1)), 1000);
    return () => clearInterval(iv);
  }, [whatsappResendCooldown]);

  const formatOtpTime = (s: number) => `${Math.floor(s / 60)}:${(s % 60).toString().padStart(2, "0")}`;

  return (
    <main className="relative min-h-screen overflow-hidden bg-gradient-soft py-8 md:py-12 lg:py-0">
      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        <motion.div
          className="absolute -top-20 -left-20 h-72 w-72 rounded-full bg-primary-yellow/25 blur-3xl"
          animate={{ y: [0, -20, 0], x: [0, 10, 0] }}
          transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
        />
        <motion.div
          className="absolute top-1/3 -right-24 h-80 w-80 rounded-full bg-primary-orange/20 blur-3xl"
          animate={{ y: [0, 24, 0], x: [0, -18, 0] }}
          transition={{ duration: 10, repeat: Infinity, ease: "easeInOut" }}
        />
        <motion.div
          className="absolute bottom-0 left-1/3 h-72 w-72 rounded-full bg-primary-red/15 blur-3xl"
          animate={{ y: [0, -18, 0], x: [0, 14, 0] }}
          transition={{ duration: 9, repeat: Infinity, ease: "easeInOut" }}
        />
      </div>

      <div className="relative z-10 mx-auto flex min-h-[calc(100vh-4rem)] w-full max-w-6xl flex-col justify-center gap-10 px-6 md:px-10 lg:flex-row lg:items-center lg:gap-14">
        <motion.section
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="lg:w-1/2"
        >
          <div className="mb-5 flex items-center gap-3">
            <Link
              href="/"
              className="hidden items-center gap-2 rounded-full border border-orange-200 bg-white/90 px-4 py-1.5 text-xs font-semibold text-orange-600 shadow-sm transition hover:border-primary-orange hover:text-orange-700 md:inline-flex"
            >
              <ArrowLeft className="h-4 w-4" />
              Regresar
            </Link>

            <Link
              href="/"
              className="inline-flex items-center gap-2 rounded-full border border-orange-200 bg-white/90 px-4 py-1.5 text-xs font-semibold text-orange-600 shadow-sm"
            >
              <ChefHat className="h-3.5 w-3.5" />
              easy order
            </Link>
          </div>

          <h1 className="text-4xl font-black leading-tight text-neutral-900 md:text-5xl">
            easy order para
            <span
              style={{
                background:
                  "linear-gradient(135deg, rgb(255, 193, 7) 0%, rgb(255, 140, 0) 50%, rgb(231, 76, 60) 100%)",
                WebkitBackgroundClip: "text",
                backgroundClip: "text",
                color: "transparent",
              }}
            >
              {" "}
              operar mejor cada turno.
            </span>
          </h1>

          <p className="mt-4 max-w-xl text-base text-neutral-700 md:text-lg">
            Gestiona pedidos, controla mesas, coordina cocina y cierra el día
            con reportes claros, todo desde easy order.
          </p>

          <div className="mt-8 space-y-3">
            {valueProps.map((item, index) => {
              const Icon = item.icon;
              return (
                <motion.div
                  key={item.title}
                  initial={{ opacity: 0, x: -16 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.15 + index * 0.1 }}
                  className="flex items-start gap-3 rounded-2xl border border-white/70 bg-white/80 p-4 shadow-sm backdrop-blur"
                >
                  <div className="mt-0.5 rounded-xl bg-gradient-primary p-2 text-white">
                    <Icon className="h-4 w-4" />
                  </div>
                  <div>
                    <p className="text-sm font-semibold text-neutral-900">
                      {item.title}
                    </p>
                    <p className="mt-1 text-xs text-neutral-600 md:text-sm">
                      {item.description}
                    </p>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </motion.section>

        <motion.section
          initial={{ opacity: 0, y: 28 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, delay: 0.1 }}
          className="w-full lg:w-1/2"
        >
          <div className="rounded-[28px] bg-gradient-primary p-px shadow-2xl shadow-orange-200/50">
            <div className="relative rounded-[27px] border border-white/60 bg-white/95 p-6 backdrop-blur md:p-8">
              <div className="mb-6">
                <p className="text-xs font-semibold uppercase tracking-[0.2em] text-primary-orange">
                  Bienvenido a easy order
                </p>
                <h2 className="mt-2 text-3xl font-bold text-neutral-900">
                  Iniciar sesión
                </h2>
                <p className="mt-1 text-sm text-neutral-600">
                  Ingresa para continuar con tu operación del día.
                </p>
              </div>

              <form onSubmit={handleSubmit} className="space-y-4">
                <div className="space-y-1.5">
                  <label
                    htmlFor="correo"
                    className="text-xs font-semibold uppercase tracking-wide text-neutral-600"
                  >
                    Correo electrónico
                  </label>
                  <input
                    id="correo"
                    type="email"
                    suppressHydrationWarning
                    value={correo}
                    onChange={(event) => setCorreo(event.target.value)}
                    autoComplete="email"
                    required
                    disabled={!!usuarioPendiente}
                    className="h-12 w-full rounded-xl border border-neutral-300 bg-white px-4 text-sm text-neutral-900 outline-none transition focus:border-primary-orange focus:ring-2 focus:ring-orange-100"
                    placeholder="tu@restaurante.com"
                  />
                </div>

                <div className="space-y-1.5">
                  <label
                    htmlFor="contrasenia"
                    className="text-xs font-semibold uppercase tracking-wide text-neutral-600"
                  >
                    Contraseña
                  </label>
                  <div className="relative">
                    <input
                      id="contrasenia"
                      ref={contraseniaRef}
                      type={mostrarContrasenia ? "text" : "password"}
                      suppressHydrationWarning
                      value={contrasenia}
                      onChange={(event) => setContrasenia(event.target.value)}
                      autoComplete="current-password"
                      required
                      disabled={!!usuarioPendiente}
                      className="h-12 w-full rounded-xl border border-neutral-300 bg-white px-4 pr-12 text-sm text-neutral-900 outline-none transition focus:border-primary-orange focus:ring-2 focus:ring-orange-100"
                      placeholder="Tu contraseña"
                    />
                    <button
                      type="button"
                      suppressHydrationWarning
                      onClick={() => setMostrarContrasenia((value) => !value)}
                      disabled={!!usuarioPendiente}
                      aria-label={
                        mostrarContrasenia
                          ? "Ocultar contraseña"
                          : "Mostrar contraseña"
                      }
                      title={
                        mostrarContrasenia
                          ? "Ocultar contraseña"
                          : "Mostrar contraseña"
                      }
                      className="absolute right-2 top-1/2 inline-flex h-8 w-8 -translate-y-1/2 items-center justify-center rounded-md text-neutral-600 transition hover:bg-neutral-100"
                    >
                      {mostrarContrasenia ? (
                        <EyeOff className="h-4 w-4" />
                      ) : (
                        <Eye className="h-4 w-4" />
                      )}
                    </button>
                  </div>
                </div>

                <div className="flex items-center justify-between gap-3 text-sm">
                  <label className="inline-flex items-center gap-2 text-neutral-700">
                    <input
                      type="checkbox"
                      suppressHydrationWarning
                      checked={recordarme}
                      onChange={(event) => setRecordarme(event.target.checked)}
                      disabled={!!usuarioPendiente}
                      className="h-4 w-4 rounded border-neutral-300 accent-primary-orange"
                    />
                    Recordarme
                  </label>
                  <Link
                    href="/forgot-password"
                    className="font-medium text-primary-orange hover:text-orange-600"
                  >
                    Recuperar contraseña
                  </Link>
                </div>

                {error && (
                  <div className="rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">
                    {error}
                  </div>
                )}

                <button
                  type="submit"
                  suppressHydrationWarning
                  disabled={cargando || !!usuarioPendiente}
                  className="h-12 w-full rounded-xl bg-gradient-primary text-sm font-bold text-white transition hover:brightness-105 disabled:cursor-not-allowed disabled:opacity-70"
                >
                  {cargando ? "Validando credenciales..." : "Continuar"}
                </button>
              </form>

              <div className="my-5 flex items-center gap-3 text-xs uppercase tracking-wide text-neutral-500">
                <span className="h-px flex-1 bg-neutral-200" />o
                <span className="h-px flex-1 bg-neutral-200" />
              </div>

              <button
                type="button"
                suppressHydrationWarning
                onClick={handleGoogleClick}
                disabled={
                  cargandoGoogle || cargandoFacebook || !!usuarioPendiente
                }
                className="flex h-12 w-full items-center justify-center gap-3 rounded-xl border border-neutral-300 bg-white text-sm font-semibold text-neutral-900 transition hover:border-primary-orange hover:bg-orange-50/40 disabled:cursor-not-allowed disabled:opacity-70"
              >
                <svg className="h-5 w-5" viewBox="0 0 24 24" aria-hidden>
                  <path
                    fill="#4285F4"
                    d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"
                  />
                  <path
                    fill="#34A853"
                    d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
                  />
                  <path
                    fill="#FBBC05"
                    d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"
                  />
                  <path
                    fill="#EA4335"
                    d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"
                  />
                </svg>
                {cargandoGoogle
                  ? "Conectando con Google..."
                  : "Continuar con Google"}
              </button>

              <button
                type="button"
                suppressHydrationWarning
                onClick={handleFacebookClick}
                disabled={
                  cargandoFacebook || cargandoGoogle || !!usuarioPendiente
                }
                className="mt-3 flex h-12 w-full items-center justify-center gap-3 rounded-xl border border-neutral-300 bg-white text-sm font-semibold text-neutral-900 transition hover:border-primary-orange hover:bg-orange-50/40 disabled:cursor-not-allowed disabled:opacity-70"
              >
                <svg
                  className="h-5 w-5"
                  viewBox="0 0 24 24"
                  fill="#1877F2"
                  aria-hidden
                >
                  <path d="M24 12.073c0-6.627-5.373-12-12-12S0 5.446 0 12.073c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" />
                </svg>
                {cargandoFacebook
                  ? "Conectando con Facebook..."
                  : "Continuar con Facebook"}
              </button>
              {WHATSAPP_REGISTRO_HABILITADO && (
                <button
                  type="button"
                  suppressHydrationWarning
                  onClick={handleWhatsappClick}
                  disabled={
                    cargandoWhatsapp ||
                    cargandoGoogle || cargandoFacebook || !!usuarioPendiente
                  }
                  className="mt-3 flex h-12 w-full items-center justify-center gap-3 rounded-xl border border-neutral-300 bg-white text-sm font-semibold text-neutral-900 transition hover:border-primary-orange hover:bg-orange-50/40 disabled:cursor-not-allowed disabled:opacity-70"
                  >
                    <svg
                    className="h-5 w-5"
                    viewBox="0 0 24 24"
                    fill="#25D366"
                    aria-hidden>
                      <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
                    </svg>
                    {cargandoWhatsapp ? "Conectando con WhatsApp..." : "Continuar con WhatsApp"}
                </button>
              )}
              <Link
                href="/"
                className="p-2 mt-4 inline-flex w-full items-center justify-center gap-2 rounded-xl border border-orange-200 bg-white text-sm font-semibold text-orange-600 transition hover:border-primary-orange hover:text-orange-700 md:hidden"
              >
                <ArrowLeft className="h-4 w-4" />
                Volver al inicio
              </Link>

              {/* ===== WhatsApp OTP Overlay ===== */}
              {whatsappStep !== "hidden" && (
                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.25, ease: "easeOut" }}
                  className="absolute inset-0 z-20 flex items-center justify-center rounded-[27px] bg-white/95 p-5 backdrop-blur-sm md:p-8"
                >
                  <motion.div
                    initial={{ scale: 0.98, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    transition={{ duration: 0.22, ease: "easeOut" }}
                    className="w-full max-w-md"
                  >
                    {/* ── Phone Step ── */}
                    {whatsappStep === "phone" && (
                      <form 
                        onSubmit={(e) => {
                          e.preventDefault();
                          if (!cargandoWhatsapp && whatsappPhone) {
                            handleWhatsappRequestOTP();
                          }
                        }}
                        className="space-y-5"
                      >
                        <div>
                          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#25D366]">WhatsApp</p>
                          <h3 className="mt-2 text-xl font-bold text-neutral-900">Ingresa tu número</h3>
                          <p className="mt-1 text-sm text-neutral-600">Te enviaremos un código de 6 dígitos por WhatsApp.</p>
                        </div>
                        <PhoneInput
                          international
                          defaultCountry="MX"
                          countrySelectComponent={PhoneCountrySelect}
                          value={whatsappPhone}
                          onChange={setWhatsappPhone}
                          placeholder="Número de teléfono"
                          className="phone-input-custom"
                        />
                        {error && (
                          <div className="rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">{error}</div>
                        )}
                        <button
                          type="submit"
                          disabled={cargandoWhatsapp || !whatsappPhone || !isValidPhoneNumber(whatsappPhone)}
                          className="h-12 w-full rounded-xl bg-[#25D366] text-sm font-bold text-white transition hover:bg-[#128C7E] disabled:cursor-not-allowed disabled:opacity-70"
                        >
                          {cargandoWhatsapp ? "Enviando código..." : "Enviar código"}
                        </button>
                        <button
                          type="button"
                          onClick={() => { setWhatsappStep("hidden"); setError(null); }}
                          className="w-full text-center text-sm text-neutral-500 hover:text-neutral-700 transition"
                        >
                          ← Volver al login
                        </button>
                      </form>
                    )}

                    {/* ── Code Step ── */}
                    {whatsappStep === "code" && (
                      <div className="space-y-5">
                        <div className="text-center">
                          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#25D366]">WhatsApp</p>
                          <h3 className="mt-2 text-xl font-bold text-neutral-900">Ingresa el código</h3>
                          <p className="mt-1 text-sm text-neutral-600">Enviamos un código de 6 dígitos a</p>
                          <p className="text-sm font-semibold text-neutral-800">{whatsappPhone}</p>
                        </div>
                        {whatsappAviso && (
                          <div className="rounded-xl border border-amber-200 bg-amber-50 px-4 py-3 text-sm text-amber-700">{whatsappAviso}</div>
                        )}
                        <div className="flex justify-center gap-2" onPaste={handleOtpPaste}>
                          {otpDigits.map((digit, i) => (
                            <input
                              key={i}
                              ref={el => { otpInputRefs.current[i] = el; }}
                              type="text"
                              inputMode="numeric"
                              maxLength={1}
                              value={digit}
                              onChange={e => handleOtpDigitChange(i, e.target.value)}
                              onKeyDown={e => handleOtpKeyDown(i, e)}
                              className="h-14 w-12 rounded-xl border-2 border-neutral-200 bg-white text-center text-2xl font-bold text-neutral-900 outline-none transition focus:border-[#25D366] focus:ring-2 focus:ring-[#25D366]/20"
                              autoComplete="one-time-code"
                            />
                          ))}
                        </div>
                        <div className="text-center">
                          {otpExpireTimer > 0 ? (
                            <p className="text-sm text-neutral-500">
                              Expira en <span className="font-semibold text-neutral-700">{formatOtpTime(otpExpireTimer)}</span>
                            </p>
                          ) : (
                            <p className="text-sm font-medium text-red-500">El código ha expirado</p>
                          )}
                        </div>
                        {error && (
                          <div className="rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">{error}</div>
                        )}
                        <button
                          type="button"
                          onClick={() => void handleWhatsappVerify(otpCode)}
                          disabled={otpCode.length !== 6 || cargandoWhatsapp || otpExpireTimer === 0}
                          className="h-12 w-full rounded-xl bg-[#25D366] text-sm font-bold text-white transition hover:bg-[#128C7E] disabled:cursor-not-allowed disabled:opacity-70"
                        >
                          {cargandoWhatsapp ? "Verificando..." : "Verificar código"}
                        </button>
                        <div className="flex items-center justify-between">
                          <button
                            type="button"
                            onClick={() => { setWhatsappStep("phone"); setError(null); setWhatsappAviso(null); setWhatsappResendCooldown(0); }}
                            className="text-sm text-neutral-500 hover:text-neutral-700 transition"
                          >
                            ← Cambiar número
                          </button>
                          <button
                            type="button"
                            onClick={handleWhatsappRequestOTP}
                            disabled={cargandoWhatsapp || whatsappResendCooldown > 0}
                            className="text-sm font-medium text-[#25D366] hover:text-[#128C7E] transition disabled:opacity-50"
                          >
                            {whatsappResendCooldown > 0 ? `Reenviar en ${whatsappResendCooldown}s` : "Reenviar código"}
                          </button>
                        </div>
                      </div>
                    )}
                  </motion.div>
                </motion.div>
              )}

              {usuarioPendiente && roleOptions.length > 1 && (
                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.25, ease: "easeOut" }}
                  className="absolute inset-0 z-20 flex items-center justify-center rounded-[27px] bg-white/90 p-5 backdrop-blur-sm md:p-8"
                >
                  <motion.div
                    initial={{ scale: 0.98, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    transition={{ duration: 0.22, ease: "easeOut" }}
                    className="w-full max-w-md rounded-2xl border border-orange-200 bg-white p-5 shadow-xl"
                  >
                    <p className="text-xs font-semibold uppercase tracking-[0.2em] text-primary-orange">
                      Sesión iniciada
                    </p>
                    <p className="mt-2 text-base font-semibold text-neutral-900">
                      {usuarioPendiente.nombre}
                    </p>
                    {usuarioPendiente.correo_electronico && (
                      <p className="text-sm text-neutral-600">
                        {usuarioPendiente.correo_electronico}
                      </p>
                    )}

                    <div className="mt-4 rounded-xl border border-amber-200 bg-amber-50 p-3">
                      <p className="text-sm font-medium text-neutral-800">
                        Elige a dónde deseas continuar
                      </p>
                      <p className="mt-1 text-xs text-neutral-600">
                        Selecciona el portal para continuar con tu sesión.
                      </p>
                    </div>

                    <div className="mt-4 grid gap-2 sm:grid-cols-2">
                      <button
                        type="button"
                        onClick={() => {
                          void doRedirectByRole(usuarioPendiente, "admin");
                        }}
                        disabled={resolviendoPortal}
                        className="rounded-xl border border-neutral-300 bg-white px-4 py-3 text-left text-sm font-semibold text-neutral-900 transition hover:border-primary-orange disabled:cursor-not-allowed disabled:opacity-70"
                      >
                        Gestión
                        <span className="mt-1 block text-xs text-neutral-600">
                          Panel administrativo
                        </span>
                      </button>
                      <button
                        type="button"
                        onClick={() => {
                          void doRedirectByRole(usuarioPendiente, "mesero");
                        }}
                        disabled={resolviendoPortal}
                        className="rounded-xl border border-neutral-300 bg-white px-4 py-3 text-left text-sm font-semibold text-neutral-900 transition hover:border-primary-orange disabled:cursor-not-allowed disabled:opacity-70"
                      >
                        Meseros
                        <span className="mt-1 block text-xs text-neutral-600">
                          Operación de piso y caja
                        </span>
                      </button>
                    </div>

                    {resolviendoPortal && (
                      <div className="mt-4 inline-flex items-center gap-2 text-sm text-neutral-700">
                        <span className="h-2 w-2 animate-pulse rounded-full bg-primary-orange" />
                        Preparando tu acceso...
                      </div>
                    )}
                  </motion.div>
                </motion.div>
              )}
            </div>
          </div>
        </motion.section>
      </div>
    </main>
  );
}
