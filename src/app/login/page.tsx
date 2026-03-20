"use client";

import {
  CoreAuthenticatedUser,
  getCentralizedActiveSession,
  loginWithEmailPasswordCentralized,
  loginWithGoogleCentralized,
  selectCentralizedStrictApp,
} from "@/lib/api/auth";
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

const valueProps = [
  {
    title: "Control de tu restaurante",
    description:
      "Pedidos, mesas y cierre del día en un solo flujo dentro de EasyOrder.",
    icon: ChefHat,
  },
  {
    title: "Operacion al momento",
    description: "Tu equipo entra rapido para seguir atendiendo sin pausas.",
    icon: Sparkles,
  },
  {
    title: "Experiencia EasyOrder",
    description:
      "Misma experiencia visual para administración, cocina y meseros.",
    icon: UtensilsCrossed,
  },
];

export default function LoginPage() {
  const [correo, setCorreo] = useState("");
  const [contrasenia, setContrasenia] = useState("");
  const [recordarme, setRecordarme] = useState(true);
  const [mostrarContrasenia, setMostrarContrasenia] = useState(false);
  const [cargando, setCargando] = useState(false);
  const [cargandoGoogle, setCargandoGoogle] = useState(false);
  const [resolviendoPortal, setResolviendoPortal] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [usuarioPendiente, setUsuarioPendiente] =
    useState<CoreAuthenticatedUser | null>(null);

  const googleScriptPromise = useRef<Promise<void> | null>(null);
  const googleInitialized = useRef(false);

  const googleClientId = useMemo(
    () => process.env.NEXT_PUBLIC_GOOGLE_CLIENT_ID,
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

      if (usuario.rol_id === 4 && !preferredRole) {
        setResolviendoPortal(false);
        setUsuarioPendiente(usuario);
        return;
      }

      setResolviendoPortal(true);

      if (usuario.rol_id === 4 && preferredRole) {
        const selectedApp =
          preferredRole === "admin" ? "administracion" : "meseros";
        try {
          await selectCentralizedStrictApp(selectedApp);
        } catch {
          // Si falla la persistencia, continuamos redirección para no bloquear al usuario.
        }
      }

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
    let cancelled = false;

    const resolveExistingSession = async () => {
      try {
        const active = await getCentralizedActiveSession();
        if (cancelled) return;

        if (active?.authenticated && active.usuario) {
          if (active.usuario.rol_id === 4) {
            // Si ya existe sesión activa y se recarga /login, por defecto enviamos a Gestión.
            void doRedirectByRole(active.usuario, "admin");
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

  const handleGoogleCredential = useCallback(
    async (credential: string) => {
      setCargandoGoogle(true);
      setError(null);
      setUsuarioPendiente(null);
      setResolviendoPortal(false);

      try {
        const response = await loginWithGoogleCentralized({
          idToken: credential,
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
    },
    [doRedirectByRole, recordarme],
  );

  const ensureGoogleInitialized = useCallback(async () => {
    if (!googleClientId)
      throw new Error("NEXT_PUBLIC_GOOGLE_CLIENT_ID no esta configurado");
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
            setError("No se recibio el token de Google.");
            setCargandoGoogle(false);
          }
        },
        use_fedcm_for_prompt: true,
      });
      googleInitialized.current = true;
    }
  }, [googleClientId, handleGoogleCredential, loadGoogleScript]);

  const handleGoogleClick = useCallback(async () => {
    setError(null);
    setCargandoGoogle(true);

    try {
      await ensureGoogleInitialized();
      window.google?.accounts.id.prompt((notification) => {
        if (notification.isNotDisplayed() || notification.isSkippedMoment()) {
          setError("No se pudo abrir el flujo de Google. Intenta nuevamente.");
          setCargandoGoogle(false);
        }
      });
    } catch (err) {
      const message =
        err instanceof Error ? err.message : "No se pudo iniciar Google OAuth.";
      setError(message);
      setCargandoGoogle(false);
    }
  }, [ensureGoogleInitialized]);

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
              EasyOrder
            </Link>
          </div>

          <h1 className="text-4xl font-black leading-tight text-neutral-900 md:text-5xl">
            EasyOrder para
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
            con reportes claros, todo desde EasyOrder.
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
                  Bienvenido a EasyOrder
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
                    href="/recuperar-contrasena"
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
                disabled={cargandoGoogle || !!usuarioPendiente}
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

              <Link
                href="/"
                className="p-2 mt-4 inline-flex w-full items-center justify-center gap-2 rounded-xl border border-orange-200 bg-white text-sm font-semibold text-orange-600 transition hover:border-primary-orange hover:text-orange-700 md:hidden"
              >
                <ArrowLeft className="h-4 w-4" />
                Volver al inicio
              </Link>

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
