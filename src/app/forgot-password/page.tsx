"use client";

import { requestPasswordRecovery } from "@/lib/api/auth";
import { ArrowLeft, CheckCircle2, KeyRound, Mail } from "lucide-react";
import { motion } from "framer-motion";
import Link from "next/link";
import { useState } from "react";

export default function ForgotPasswordPage() {
  const [correo, setCorreo] = useState("");
  const [cargando, setCargando] = useState(false);
  const [enviado, setEnviado] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setError(null);

    if (!correo.trim()) {
      setError("Ingresa tu correo electronico.");
      return;
    }

    setCargando(true);
    try {
      await requestPasswordRecovery(correo.trim().toLowerCase());
      setEnviado(true);
    } catch (err) {
      const message =
        err instanceof Error
          ? err.message
          : "No se pudo procesar la solicitud.";
      setError(message);
    } finally {
      setCargando(false);
    }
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

            <Link
              href="/"
              className="inline-flex items-center gap-2 rounded-full border border-orange-200 bg-white/90 px-4 py-1.5 text-xs font-semibold text-orange-600 shadow-sm"
            >
              <KeyRound className="h-3.5 w-3.5" />
              easy order
            </Link>
          </div>

          <h1 className="text-4xl font-black leading-tight text-neutral-900 md:text-5xl">
            Recupera tu acceso en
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
              minutos.
            </span>
          </h1>

          <p className="mt-4 max-w-xl text-base text-neutral-700 md:text-lg">
            Enviaremos un enlace seguro a tu correo para restablecer tu
            contraseña y volver a operar sin interrupciones.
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
              {!enviado ? (
                <>
                  <div className="mb-6">
                    <p className="text-xs font-semibold uppercase tracking-[0.2em] text-primary-orange">
                      Seguridad de Cuenta
                    </p>
                    <h2 className="mt-2 text-3xl font-bold text-neutral-900">
                      Recuperar contraseña
                    </h2>
                    <p className="mt-1 text-sm text-neutral-600">
                      Ingresa el correo de tu cuenta de dueño para continuar.
                    </p>
                  </div>

                  <form onSubmit={handleSubmit} className="space-y-4">
                    <div className="space-y-1.5">
                      <label
                        htmlFor="correo"
                        className="text-xs font-semibold uppercase tracking-wide text-neutral-600"
                      >
                        Correo electronico
                      </label>
                      <div className="relative">
                        <Mail className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-neutral-400" />
                        <input
                          id="correo"
                          type="email"
                          value={correo}
                          onChange={(event) => setCorreo(event.target.value)}
                          autoComplete="email"
                          required
                          className="h-12 w-full rounded-xl border border-neutral-300 bg-white pl-10 pr-4 text-sm text-neutral-900 outline-none transition focus:border-primary-orange focus:ring-2 focus:ring-orange-100"
                          placeholder="tu@restaurante.com"
                        />
                      </div>
                    </div>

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
                      {cargando
                        ? "Enviando enlace..."
                        : "Enviar enlace de recuperacion"}
                    </button>
                  </form>
                </>
              ) : (
                <div className="text-center">
                  <div className="mx-auto mb-4 inline-flex h-14 w-14 items-center justify-center rounded-full bg-emerald-100 text-emerald-600">
                    <CheckCircle2 className="h-7 w-7" />
                  </div>
                  <h2 className="text-3xl font-bold text-neutral-900">
                    Revisa tu correo
                  </h2>
                  <p className="mt-3 text-sm text-neutral-600">
                    Si el correo esta registrado como dueño, recibirás un enlace
                    de recuperacion valido por 30 minutos.
                  </p>
                  <p className="mt-2 text-sm font-semibold text-primary-orange">
                    {correo}
                  </p>
                </div>
              )}

              <Link
                href="/login"
                className="mt-5 inline-flex w-full items-center justify-center gap-2 rounded-xl border border-orange-200 bg-white px-4 py-2.5 text-sm font-semibold text-orange-600 transition hover:border-primary-orange hover:text-orange-700"
              >
                <ArrowLeft className="h-4 w-4" />
                Volver al inicio de sesion
              </Link>
            </div>
          </div>
        </motion.section>
      </div>
    </main>
  );
}
