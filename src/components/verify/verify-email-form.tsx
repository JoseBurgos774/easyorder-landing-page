"use client"

import { useTranslations } from "next-intl";

import type React from "react";

import { useState, useEffect, useRef, useCallback } from "react";
import { useSearchParams } from "next/navigation";
import {
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  Clock,
  RotateCcw,
  ShieldCheck,
} from "lucide-react";
import { motion } from "framer-motion";
import Link from "next/link";
import {
  guardarCorreoCheckout,
  leerCorreoCheckout,
  marcarCorreoVerificado,
  olvidarCorreoCheckout,
} from "@/lib/stripe";
import { rutaReanudarCompra } from "@/lib/postPago";

const AUTH_URL = process.env.NEXT_PUBLIC_AUTH_SERVICE_URL;
const CODE_LENGTH = 6;
const CORREO_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export default function VerifyEmailForm() {
  const t = useTranslations('verifyEmail')

  const params = useSearchParams();
  const emailParam = params.get("email");
  const tokenParam = params.get("token");
  // Si la verificacion viene de una compra, al confirmar el codigo se vuelve a
  // la pasarela con el plan ya elegido ("continuar=checkout&plan=&ciclo=").
  const destinoCompra = rutaReanudarCompra(params);

  const [email, setEmail] = useState(emailParam || "");
  const [digits, setDigits] = useState<string[]>(Array(CODE_LENGTH).fill(""));
  const [timeLeft, setTimeLeft] = useState<number>(900); // 15 min default
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState("");
  const [info, setInfo] = useState("");
  const [resendCooldown, setResendCooldown] = useState(0);
  const [verified, setVerified] = useState(false);

  const inputRefs = useRef<(HTMLInputElement | null)[]>([]);

  // Focus first digit on mount
  useEffect(() => {
    const timer = setTimeout(() => inputRefs.current[0]?.focus(), 300);
    return () => clearTimeout(timer);
  }, []);

  // Correo que no llegó en la dirección: se recupera de lo guardado al crear el
  // checkout (recarga, botón atrás o almacenamiento que no llegó a la query).
  // Se hace en un efecto y no en el estado inicial para no leer sessionStorage
  // durante el render del servidor.
  useEffect(() => {
    if (emailParam) return;
    const guardado = leerCorreoCheckout();
    if (guardado) setEmail((actual) => actual || guardado);
  }, [emailParam]);

  // If we arrived with a token (from old email link), fetch the email from it
  useEffect(() => {
    const fetchEmailFromToken = async () => {
      if (!tokenParam || !AUTH_URL || email) return;
      try {
        const resp = await fetch(
          `${AUTH_URL}/api/auth/verify/status?token=${encodeURIComponent(tokenParam)}`,
        );
        const data = await resp.json().catch(() => ({}));
        if (resp.ok && data.correo_electronico) {
          setEmail(data.correo_electronico);
        }
        if (resp.ok && typeof data.restante === "number") {
          setTimeLeft(data.restante);
        }
      } catch {
        // silencioso
      }
    };
    fetchEmailFromToken();
  }, [tokenParam]);

  // Countdown timer
  useEffect(() => {
    if (timeLeft <= 0) return;
    const timer = setInterval(() => {
      setTimeLeft((prev) => (prev > 0 ? prev - 1 : 0));
    }, 1000);
    return () => clearInterval(timer);
  }, [timeLeft]);

  // Resend cooldown
  useEffect(() => {
    if (resendCooldown <= 0) return;
    const timer = setInterval(() => {
      setResendCooldown((prev) => (prev > 0 ? prev - 1 : 0));
    }, 1000);
    return () => clearInterval(timer);
  }, [resendCooldown]);

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}:${secs.toString().padStart(2, "0")}`;
  };

  const code = digits.join("");

  const handleDigitChange = useCallback(
    (index: number, value: string) => {
      if (isLoading) return;

      // Only allow digits
      const digit = value.replace(/\D/g, "").slice(-1);
      const newDigits = [...digits];
      newDigits[index] = digit;
      setDigits(newDigits);

      // Auto-advance to next input
      if (digit && index < CODE_LENGTH - 1) {
        inputRefs.current[index + 1]?.focus();
      }
    },
    [digits, isLoading],
  );

  const handleKeyDown = useCallback(
    (index: number, e: React.KeyboardEvent<HTMLInputElement>) => {
      if (e.key === "Backspace" && !digits[index] && index > 0) {
        inputRefs.current[index - 1]?.focus();
      }
      if (e.key === "ArrowLeft" && index > 0) {
        inputRefs.current[index - 1]?.focus();
      }
      if (e.key === "ArrowRight" && index < CODE_LENGTH - 1) {
        inputRefs.current[index + 1]?.focus();
      }
    },
    [digits],
  );

  const handlePaste = useCallback(
    (e: React.ClipboardEvent) => {
      e.preventDefault();
      const pasted = e.clipboardData
        .getData("text")
        .replace(/\D/g, "")
        .slice(0, CODE_LENGTH);
      if (!pasted) return;

      const newDigits = [...digits];
      for (let i = 0; i < CODE_LENGTH; i++) {
        newDigits[i] = pasted[i] || "";
      }
      setDigits(newDigits);

      // Focus last filled or next empty
      const nextEmpty = newDigits.findIndex((d) => !d);
      const focusIndex =
        nextEmpty === -1
          ? CODE_LENGTH - 1
          : Math.min(nextEmpty, CODE_LENGTH - 1);
      inputRefs.current[focusIndex]?.focus();
    },
    [digits],
  );

  // Auto-submit when 6 digits are filled
  useEffect(() => {
    if (digits.every((d) => d) && email) {
      handleVerify();
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [digits]);

  const handleVerify = async (e?: React.FormEvent) => {
    e?.preventDefault();
    setError("");
    setInfo("");

    const fullCode = digits.join("");
    const correoLimpio = email.trim();

    if (!AUTH_URL) {
      setError(t("errors.authUrl"));
      return;
    }
    if (!correoLimpio) {
      setError(t("errors.emailRequired"));
      return;
    }
    if (!CORREO_RE.test(correoLimpio)) {
      setError(t("errors.emailInvalid"));
      return;
    }
    if (fullCode.length !== CODE_LENGTH) {
      setError(t("errors.codeIncomplete"));
      return;
    }

    setIsLoading(true);
    try {
      const resp = await fetch(`${AUTH_URL}/api/auth/verify`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          correo_electronico: correoLimpio,
          codigo_verificacion: fullCode,
        }),
      });
      const data = await resp.json().catch(() => ({}));
      if (!resp.ok) {
        throw new Error(
          data?.mensaje || t("errors.codeInvalid"),
        );
      }
      setVerified(true);
      // Pista para no devolver a esta pantalla a quien ya la completó cuando
      // vuelva del pago (EASY-2830).
      marcarCorreoVerificado(correoLimpio);
      if (destinoCompra) {
        // Compra a medias: el correo se conserva y se refuerza, porque /precios
        // lo necesita en la vuelta para retomarla sola.
        guardarCorreoCheckout(correoLimpio);
      } else {
        olvidarCorreoCheckout();
      }
    } catch (err) {
      const msg =
        err instanceof Error ? err.message : t("errors.verifyFailed");
      setError(msg);
      // Clear digits on error so user can retry
      setDigits(Array(CODE_LENGTH).fill(""));
      inputRefs.current[0]?.focus();
    } finally {
      setIsLoading(false);
    }
  };

  const handleResend = async () => {
    if (!AUTH_URL || resendCooldown > 0) return;
    setError("");
    setInfo(t("info.resending"));
    try {
      const body: Record<string, string> = {};
      if (email) {
        body.correo_electronico = email;
      } else if (tokenParam) {
        body.token = tokenParam;
      } else {
        setError(t("errors.emailMissingResend"));
        setInfo("");
        return;
      }
      const resp = await fetch(`${AUTH_URL}/api/auth/resend`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(body),
      });
      const data = await resp.json().catch(() => ({}));
      if (!resp.ok) {
        throw new Error(data?.mensaje || t("errors.resendFailed"));
      }
      setTimeLeft(900);
      setDigits(Array(CODE_LENGTH).fill(""));
      setResendCooldown(60);
      setInfo(t("info.resendOk"));
      inputRefs.current[0]?.focus();
    } catch (err) {
      const msg =
        err instanceof Error ? err.message : t("errors.resendError");
      setError(msg);
      setInfo("");
    }
  };

  const maskedEmail = email
    ? email.replace(
        /(.{2})(.*)(@.*)/,
        (_, start: string, middle: string, end: string) => {
          return `${start}${"•".repeat(Math.min(middle.length, 6))}${end}`;
        },
      )
    : "";

  return (
    <main className="relative min-h-screen overflow-hidden bg-gradient-soft py-8 md:py-12 lg:py-0">
      {/* Animated background blobs — same as login/forgot-password */}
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
        {/* Left column — headline */}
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
              <ShieldCheck className="h-3.5 w-3.5" />
              easy order
            </Link>
          </div>

          <h1 className="text-4xl font-black leading-tight text-neutral-900 md:text-5xl">
            {t('hero.lead')}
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
              {t('hero.tail')}
            </span>
          </h1>

          <p className="mt-4 max-w-xl text-base text-neutral-700 md:text-lg">
            {t('hero.subtitle')}
          </p>

          <div className="mt-8 space-y-3">
            <motion.div
              initial={{ opacity: 0, x: -16 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.15 }}
              className="flex items-start gap-3 rounded-2xl border border-white/70 bg-white/80 p-4 shadow-sm backdrop-blur"
            >
              <div className="mt-0.5 rounded-xl bg-gradient-primary p-2 text-white">
                <ShieldCheck className="h-4 w-4" />
              </div>
              <div>
                <p className="text-sm font-semibold text-neutral-900">
                  {t('hero.cardTitle')}
                </p>
                <p className="mt-1 text-xs text-neutral-600 md:text-sm">
                  {t('hero.cardText')}
                </p>
              </div>
            </motion.div>
          </div>
        </motion.section>

        {/* Right column — card */}
        <motion.section
          initial={{ opacity: 0, y: 28 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, delay: 0.1 }}
          className="w-full lg:w-1/2"
        >
          <div className="rounded-[28px] bg-gradient-primary p-px shadow-2xl shadow-orange-200/50">
            <div className="relative rounded-[27px] border border-white/60 bg-white/95 p-6 backdrop-blur md:p-8">
              {verified ? (
                <div className="text-center">
                  <div className="mx-auto mb-4 inline-flex h-14 w-14 items-center justify-center rounded-full bg-emerald-100 text-emerald-600">
                    <CheckCircle2 className="h-7 w-7" />
                  </div>
                  <h2 className="text-3xl font-bold text-neutral-900">
                    {t('success.title')}
                  </h2>
                  <p className="mt-3 text-sm text-neutral-600">
                    {destinoCompra ? t('success.textCheckout') : t('success.text')}
                  </p>

                  <div className="mt-6 rounded-xl border border-green-200 bg-green-50 px-4 py-3">
                    <p className="text-sm font-medium text-green-700">
                      {t('success.badge')}
                    </p>
                  </div>

                  <p className="mt-4 text-xs text-neutral-500">
                    {destinoCompra ? t('success.hintCheckout') : t('success.hint')}
                  </p>

                  <button
                    onClick={() =>
                      destinoCompra
                        ? window.location.replace(destinoCompra)
                        : (window.location.href = `/login?email=${encodeURIComponent(email)}`)
                    }
                    className="mt-3 h-12 w-full rounded-xl bg-gradient-primary text-sm font-bold text-white transition hover:brightness-105 inline-flex items-center justify-center gap-2"
                  >
                    {destinoCompra ? t('success.continueCheckout') : t('success.continue')}
                    <ArrowRight className="h-4 w-4" />
                  </button>

                  <Link
                    href="/"
                    className="mt-3 inline-flex w-full items-center justify-center gap-2 rounded-xl border border-orange-200 bg-white px-4 py-2.5 text-sm font-semibold text-orange-600 transition hover:border-primary-orange hover:text-orange-700"
                  >
                    Volver al inicio
                  </Link>
                </div>
              ) : (
                <>
                  <div className="mb-6">
                    <p className="text-xs font-semibold uppercase tracking-[0.2em] text-primary-orange">
                      {t('form.badge')}
                    </p>
                    <h2 className="mt-2 text-3xl font-bold text-neutral-900">
                      {t('form.title')}
                    </h2>
                    <p className="mt-1 text-sm text-neutral-600">
                      {maskedEmail ? (
                        <>
                          Enviamos un código de 6 dígitos a{" "}
                          <span className="font-semibold text-primary-orange">
                            {maskedEmail}
                          </span>
                        </>
                      ) : (
                        t('form.checkEmail')
                      )}
                    </p>
                  </div>

                  {/* Info */}
                  {info && (
                    <div className="mb-4 rounded-xl border border-green-200 bg-green-50 px-4 py-3 text-sm text-green-700 text-center">
                      {info}
                    </div>
                  )}

                  {/* Error */}
                  {error && (
                    <div className="mb-4 rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">
                      {error}
                    </div>
                  )}

                  <form onSubmit={handleVerify} className="space-y-4">
                    <div className="space-y-2">
                      <label
                        htmlFor="verify-email-correo"
                        className="text-xs font-semibold uppercase tracking-wide text-neutral-600"
                      >
                        Correo electrónico
                      </label>
                      <input
                        id="verify-email-correo"
                        type="email"
                        inputMode="email"
                        autoComplete="email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        disabled={isLoading}
                        placeholder="tucorreo@restaurante.com"
                        className="h-12 w-full rounded-xl border border-neutral-300 bg-white px-4 text-sm text-neutral-900 outline-none transition focus:border-primary-orange focus:ring-2 focus:ring-orange-100 disabled:opacity-50 disabled:cursor-not-allowed"
                      />
                    </div>

                    <div className="space-y-2">
                      <label className="text-xs font-semibold uppercase tracking-wide text-neutral-600">
                        {t('form.codeLabel')}
                      </label>
                      <div className="flex justify-center gap-2.5">
                        {digits.map((digit, i) => (
                          <input
                            key={i}
                            ref={(el) => {
                              inputRefs.current[i] = el;
                            }}
                            type="text"
                            inputMode="numeric"
                            autoComplete="one-time-code"
                            maxLength={1}
                            value={digit}
                            onChange={(e) =>
                              handleDigitChange(i, e.target.value)
                            }
                            onKeyDown={(e) => handleKeyDown(i, e)}
                            onPaste={i === 0 ? handlePaste : undefined}
                            disabled={isLoading}
                            className={`h-12 w-12 text-center text-2xl font-bold rounded-xl border outline-none transition
                              ${digit ? "border-primary-orange bg-orange-50" : "border-neutral-300 bg-white"}
                              focus:border-primary-orange focus:ring-2 focus:ring-orange-100
                              disabled:opacity-50 disabled:cursor-not-allowed
                              text-neutral-900`}
                            aria-label={t("form.digitLabel", { index: i + 1 })}
                          />
                        ))}
                      </div>
                    </div>

                    {/* Timer */}
                    <div className="flex items-center justify-center gap-2 text-sm text-neutral-500">
                      <Clock className="h-4 w-4" />
                      <span>
                        Expira en{" "}
                        <span
                          className={`font-semibold ${timeLeft <= 60 ? "text-red-500" : "text-neutral-700"}`}
                        >
                          {formatTime(timeLeft)}
                        </span>
                      </span>
                    </div>

                    <button
                      type="submit"
                      disabled={isLoading || code.length !== CODE_LENGTH}
                      className="h-12 w-full rounded-xl bg-gradient-primary text-sm font-bold text-white transition hover:brightness-105 disabled:cursor-not-allowed disabled:opacity-70"
                    >
                      {isLoading ? t('form.verifying') : t('form.verify')}
                    </button>
                  </form>

                  {/* Resend */}
                  <div className="mt-5 flex items-center justify-center gap-2">
                    <span className="text-sm text-neutral-500">{t('form.notArrived')}</span>
                    <button
                      type="button"
                      onClick={handleResend}
                      disabled={resendCooldown > 0 || isLoading}
                      className="inline-flex items-center gap-1.5 text-sm font-medium text-primary-orange hover:text-orange-600 disabled:text-neutral-400 disabled:cursor-not-allowed transition-colors"
                    >
                      <RotateCcw className="h-3.5 w-3.5" />
                      {resendCooldown > 0
                        ? t('form.resendIn', { seconds: resendCooldown })
                        : t('form.resend')}
                    </button>
                  </div>

                  <Link
                    href="/login"
                    className="mt-5 inline-flex w-full items-center justify-center gap-2 rounded-xl border border-orange-200 bg-white px-4 py-2.5 text-sm font-semibold text-orange-600 transition hover:border-primary-orange hover:text-orange-700"
                  >
                    <ArrowLeft className="h-4 w-4" />
                    {t('form.backToLogin')}
                  </Link>
                </>
              )}
            </div>
          </div>
        </motion.section>
      </div>
    </main>
  );
}
