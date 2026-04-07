"use client";

import {
  resetPasswordWithToken,
  validatePasswordResetToken,
} from "@/lib/api/auth";
import {
  ArrowLeft,
  CheckCircle2,
  Eye,
  EyeOff,
  KeyRound,
  Loader2,
  ShieldAlert,
} from "lucide-react";
import { motion } from "framer-motion";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { Suspense, useEffect, useMemo, useState } from "react";

type TokenStatus = "loading" | "valid" | "invalid" | "expired";

function validatePassword(password: string): string | null {
  const trimmed = password.trim();
  if (trimmed.length < 8) return "Debe tener al menos 8 caracteres.";
  if (!/[A-Z]/.test(trimmed)) return "Debe contener al menos una mayuscula.";
  if (!/[0-9]/.test(trimmed)) return "Debe contener al menos un numero.";
  if (!/[@$!%*?&]/.test(trimmed)) {
    return "Debe contener un caracter especial (@$!%*?&).";
  }
  return null;
}

function ResetPasswordContent() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const token = useMemo(() => searchParams.get("token") || "", [searchParams]);

  const [status, setStatus] = useState<TokenStatus>("loading");
  const [expiraEnMinutos, setExpiraEnMinutos] = useState<number | null>(null);
  const [nueva, setNueva] = useState("");
  const [confirmar, setConfirmar] = useState("");
  const [mostrarNueva, setMostrarNueva] = useState(false);
  const [mostrarConfirmar, setMostrarConfirmar] = useState(false);
  const [cerrarSesiones, setCerrarSesiones] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [cargando, setCargando] = useState(false);
  const [exito, setExito] = useState(false);
  const [sesionesCerradas, setSesionesCerradas] = useState<number | null>(null);

  useEffect(() => {
    let cancelled = false;

    if (!token) {
      setStatus("invalid");
      return;
    }

    (async () => {
      try {
        const result = await validatePasswordResetToken(token);
        if (cancelled) return;

        if (result.valid) {
          setStatus("valid");
          setExpiraEnMinutos(result.expira_en_minutos ?? null);
          return;
        }

        if (result.codigo === "TOKEN_EXPIRED") {
          setStatus("expired");
          return;
        }

        setStatus("invalid");
      } catch {
        if (!cancelled) {
          setStatus("invalid");
        }
      }
    })();

    return () => {
      cancelled = true;
    };
  }, [token]);

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setError(null);

    if (!nueva || !confirmar) {
      setError("Completa ambos campos.");
      return;
    }

    if (nueva.trim() !== confirmar.trim()) {
      setError("Las contrasenas no coinciden.");
      return;
    }

    const validationError = validatePassword(nueva);
    if (validationError) {
      setError(validationError);
      return;
    }

    setCargando(true);
    try {
      const result = await resetPasswordWithToken({
        token,
        nueva_contrasenia: nueva.trim(),
        confirmar_contrasenia: confirmar.trim(),
        cerrar_todas_sesiones: cerrarSesiones,
      });

      setSesionesCerradas(result.sesiones_cerradas ?? null);
      setExito(true);
      window.setTimeout(() => {
        router.replace("/login");
      }, 2500);
    } catch (err) {
      const message =
        err instanceof Error
          ? err.message
          : "No se pudo restablecer la contrasena.";
      if (message.toLowerCase().includes("expir")) {
        setStatus("expired");
      } else if (
        message.toLowerCase().includes("invalido") ||
        message.toLowerCase().includes("inválido")
      ) {
        setStatus("invalid");
      } else {
        setError(message);
      }
    } finally {
      setCargando(false);
    }
  };

  const content = () => {
    if (status === "loading") {
      return (
        <div className="text-center">
          <div className="mx-auto mb-4 inline-flex h-14 w-14 items-center justify-center rounded-full bg-neutral-100 text-neutral-700">
            <Loader2 className="h-7 w-7 animate-spin" />
          </div>
          <h2 className="text-3xl font-bold text-neutral-900">
            Verificando enlace...
          </h2>
          <p className="mt-2 text-sm text-neutral-600">
            Espera un momento mientras validamos tu solicitud.
          </p>
        </div>
      );
    }

    if (status === "invalid") {
      return (
        <div className="text-center">
          <div className="mx-auto mb-4 inline-flex h-14 w-14 items-center justify-center rounded-full bg-red-100 text-red-600">
            <ShieldAlert className="h-7 w-7" />
          </div>
          <h2 className="text-3xl font-bold text-neutral-900">
            Enlace invalido
          </h2>
          <p className="mt-2 text-sm text-neutral-600">
            El enlace no es valido o ya fue utilizado. Solicita uno nuevo.
          </p>
        </div>
      );
    }

    if (status === "expired") {
      return (
        <div className="text-center">
          <div className="mx-auto mb-4 inline-flex h-14 w-14 items-center justify-center rounded-full bg-amber-100 text-amber-600">
            <ShieldAlert className="h-7 w-7" />
          </div>
          <h2 className="text-3xl font-bold text-neutral-900">
            Enlace expirado
          </h2>
          <p className="mt-2 text-sm text-neutral-600">
            El enlace de recuperacion vencio. Solicita otro para continuar.
          </p>
        </div>
      );
    }

    if (exito) {
      return (
        <div className="text-center">
          <div className="mx-auto mb-4 inline-flex h-14 w-14 items-center justify-center rounded-full bg-emerald-100 text-emerald-600">
            <CheckCircle2 className="h-7 w-7" />
          </div>
          <h2 className="text-3xl font-bold text-neutral-900">
            Contrasena actualizada
          </h2>
          <p className="mt-2 text-sm text-neutral-600">
            Tu cuenta ya tiene una nueva contrasena. Te redirigimos al login.
          </p>
          {sesionesCerradas !== null && sesionesCerradas > 0 && (
            <p className="mt-2 text-sm font-semibold text-primary-orange">
              Se cerraron {sesionesCerradas} sesion(es) activa(s).
            </p>
          )}
        </div>
      );
    }

    return (
      <>
        <div className="mb-6">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-primary-orange">
            Seguridad de Cuenta
          </p>
          <h2 className="mt-2 text-3xl font-bold text-neutral-900">
            Nueva contrasena
          </h2>
          <p className="mt-1 text-sm text-neutral-600">
            Crea una contrasena robusta para proteger tu operacion.
          </p>
          {expiraEnMinutos !== null && (
            <p className="mt-2 text-xs font-semibold text-primary-orange">
              El enlace expira en {expiraEnMinutos} minuto(s).
            </p>
          )}
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="relative">
            <input
              type={mostrarNueva ? "text" : "password"}
              value={nueva}
              onChange={(event) =>
                setNueva(event.target.value.replace(/\s/g, ""))
              }
              placeholder="Nueva contrasena"
              className="h-12 w-full rounded-xl border border-neutral-300 bg-white px-4 pr-12 text-sm text-neutral-900 outline-none transition focus:border-primary-orange focus:ring-2 focus:ring-orange-100"
              required
              autoFocus
            />
            <button
              type="button"
              onClick={() => setMostrarNueva((prev) => !prev)}
              className="absolute right-3 top-1/2 -translate-y-1/2 text-neutral-500 transition hover:text-neutral-800"
            >
              {mostrarNueva ? (
                <EyeOff className="h-4 w-4" />
              ) : (
                <Eye className="h-4 w-4" />
              )}
            </button>
          </div>

          <div className="relative">
            <input
              type={mostrarConfirmar ? "text" : "password"}
              value={confirmar}
              onChange={(event) =>
                setConfirmar(event.target.value.replace(/\s/g, ""))
              }
              placeholder="Confirmar contrasena"
              className="h-12 w-full rounded-xl border border-neutral-300 bg-white px-4 pr-12 text-sm text-neutral-900 outline-none transition focus:border-primary-orange focus:ring-2 focus:ring-orange-100"
              required
            />
            <button
              type="button"
              onClick={() => setMostrarConfirmar((prev) => !prev)}
              className="absolute right-3 top-1/2 -translate-y-1/2 text-neutral-500 transition hover:text-neutral-800"
            >
              {mostrarConfirmar ? (
                <EyeOff className="h-4 w-4" />
              ) : (
                <Eye className="h-4 w-4" />
              )}
            </button>
          </div>

          <div className="space-y-1 rounded-xl border border-neutral-200 bg-neutral-50 p-3 text-xs text-neutral-600">
            <p className={nueva.trim().length >= 8 ? "text-emerald-700" : ""}>
              - Minimo 8 caracteres
            </p>
            <p className={/[A-Z]/.test(nueva.trim()) ? "text-emerald-700" : ""}>
              - Al menos una mayuscula
            </p>
            <p className={/[0-9]/.test(nueva.trim()) ? "text-emerald-700" : ""}>
              - Al menos un numero
            </p>
            <p
              className={
                /[@$!%*?&]/.test(nueva.trim()) ? "text-emerald-700" : ""
              }
            >
              - Un caracter especial (@$!%*?&)
            </p>
          </div>

          <label className="flex items-start gap-2 rounded-xl border border-neutral-200 bg-neutral-50 p-3 text-sm text-neutral-700">
            <input
              type="checkbox"
              checked={cerrarSesiones}
              onChange={(event) => setCerrarSesiones(event.target.checked)}
              className="mt-1 h-4 w-4 rounded border-neutral-300 accent-primary-orange"
            />
            <span>Cerrar sesiones en otros dispositivos por seguridad.</span>
          </label>

          {error && (
            <div className="rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">
              {error}
            </div>
          )}

          <button
            type="submit"
            disabled={cargando}
            className="h-12 w-full rounded-xl bg-gradient-primary text-sm font-bold text-white transition hover:brightness-105 disabled:cursor-not-allowed disabled:opacity-70"
          >
            {cargando ? "Guardando..." : "Restablecer contrasena"}
          </button>
        </form>
      </>
    );
  };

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
              href="/login"
              className="hidden items-center gap-2 rounded-full border border-orange-200 bg-white/90 px-4 py-1.5 text-xs font-semibold text-orange-600 shadow-sm transition hover:border-primary-orange hover:text-orange-700 md:inline-flex"
            >
              <ArrowLeft className="h-4 w-4" />
              Regresar
            </Link>
          </div>

          <h1 className="text-4xl font-black leading-tight text-neutral-900 md:text-5xl">
            Refuerza tu cuenta
            <span
              style={{
                background:
                  "linear-gradient(to bottom, rgb(255, 193, 7) 0%, rgb(255, 140, 0) 50%, rgb(231, 76, 60) 100%)",
                WebkitBackgroundClip: "text",
                backgroundClip: "text",
                color: "transparent",
              }}
            >
              {" "}
              easy order.
            </span>
          </h1>

          <p className="mt-4 max-w-xl text-base text-neutral-700 md:text-lg">
            Tu nueva contrasena protege caja, operacion y accesos de tu equipo.
          </p>
        </motion.section>

        <motion.section
          initial={{ opacity: 0, y: 28 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, delay: 0.1 }}
          className="w-full lg:w-1/2"
        >
          <div className="rounded-[28px] bg-gradient-primary p-px shadow-2xl shadow-orange-200/50">
            <div className="relative rounded-[27px] border border-white/60 bg-white/95 p-6 backdrop-blur md:p-8">
              {content()}

              {(status === "invalid" || status === "expired") && (
                <Link
                  href="/forgot-password"
                  className="mt-5 inline-flex w-full items-center justify-center gap-2 rounded-xl border border-orange-200 bg-white px-4 py-2.5 text-sm font-semibold text-orange-600 transition hover:border-primary-orange hover:text-orange-700"
                >
                  Solicitar nuevo enlace
                </Link>
              )}

              {status !== "loading" && !exito && (
                <Link
                  href="/login"
                  className="mt-3 inline-flex w-full items-center justify-center gap-2 rounded-xl border border-neutral-200 bg-white px-4 py-2.5 text-sm font-semibold text-neutral-700 transition hover:border-primary-orange hover:text-primary-orange"
                >
                  <ArrowLeft className="h-4 w-4" />
                  Volver al inicio de sesion
                </Link>
              )}
            </div>
          </div>
        </motion.section>
      </div>
    </main>
  );
}

function ResetPasswordFallback() {
  return (
    <main className="relative min-h-screen overflow-hidden bg-gradient-soft py-8 md:py-12 lg:py-0">
      <div className="relative z-10 mx-auto flex min-h-[calc(100vh-4rem)] w-full max-w-6xl items-center justify-center px-6 md:px-10">
        <div className="rounded-2xl border border-white/70 bg-white/90 px-8 py-6 text-center shadow-soft">
          <Loader2 className="mx-auto h-6 w-6 animate-spin text-primary-orange" />
          <p className="mt-3 text-sm text-neutral-600">Cargando...</p>
        </div>
      </div>
    </main>
  );
}

export default function ResetPasswordPage() {
  return (
    <Suspense fallback={<ResetPasswordFallback />}>
      <ResetPasswordContent />
    </Suspense>
  );
}
