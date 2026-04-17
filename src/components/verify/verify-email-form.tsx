"use client";

import type React from "react";

import { useState, useEffect, useRef, useCallback } from "react";
import { useSearchParams } from "next/navigation";
import { Clock, RotateCcw, ShieldCheck } from "lucide-react";

const AUTH_URL = process.env.NEXT_PUBLIC_AUTH_SERVICE_URL;
const CODE_LENGTH = 6;

export default function VerifyEmailForm() {
  const params = useSearchParams();
  const emailParam = params.get("email");
  const tokenParam = params.get("token");

  const [email, setEmail] = useState(emailParam || "");
  const [digits, setDigits] = useState<string[]>(Array(CODE_LENGTH).fill(""));
  const [timeLeft, setTimeLeft] = useState<number>(900); // 15 min default
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState("");
  const [info, setInfo] = useState("");
  const [resendCooldown, setResendCooldown] = useState(0);

  const inputRefs = useRef<(HTMLInputElement | null)[]>([]);

  // Focus first digit on mount
  useEffect(() => {
    const timer = setTimeout(() => inputRefs.current[0]?.focus(), 300);
    return () => clearTimeout(timer);
  }, []);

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

    if (!AUTH_URL) {
      setError("No está configurada la URL del servicio de autenticación.");
      return;
    }
    if (!email) {
      setError("No se encontró el correo electrónico.");
      return;
    }
    if (fullCode.length !== CODE_LENGTH) {
      setError("Ingresa el código completo de 6 dígitos.");
      return;
    }

    setIsLoading(true);
    try {
      const resp = await fetch(`${AUTH_URL}/api/auth/verify`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          correo_electronico: email,
          codigo_verificacion: fullCode,
        }),
      });
      const data = await resp.json().catch(() => ({}));
      if (!resp.ok) {
        throw new Error(
          data?.mensaje || "El código ingresado es incorrecto o expiró.",
        );
      }
      window.location.href = "/verify-email-success";
    } catch (err) {
      const msg =
        err instanceof Error ? err.message : "Ocurrió un error al verificar.";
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
    setInfo("Reenviando código…");
    try {
      const body: Record<string, string> = {};
      if (email) {
        body.correo_electronico = email;
      } else if (tokenParam) {
        body.token = tokenParam;
      } else {
        setError("No se encontró el correo para reenviar.");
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
        throw new Error(data?.mensaje || "No fue posible reenviar el código.");
      }
      setTimeLeft(900);
      setDigits(Array(CODE_LENGTH).fill(""));
      setResendCooldown(60);
      setInfo("¡Nuevo código enviado! Revisa tu correo.");
      inputRefs.current[0]?.focus();
    } catch (err) {
      const msg =
        err instanceof Error ? err.message : "Error reenviando código.";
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
    <div className="min-h-screen bg-linear-to-b from-[#FFF8F0] to-white flex items-center justify-center p-4 font-sans">
      <div className="w-full max-w-md">
        {/* Card */}
        <div className="bg-white rounded-2xl shadow-lg ring-1 ring-gray-100 overflow-hidden">
          {/* Orange header band */}
          <div className="bg-linear-to-r from-[#FF8C00] to-[#FFA940] px-8 py-6 text-center">
            <div className="inline-flex items-center justify-center w-14 h-14 bg-white/20 backdrop-blur-sm rounded-full mb-3">
              <ShieldCheck className="w-7 h-7 text-white" />
            </div>
            <h1 className="text-2xl font-bold text-white mb-1">
              Verifica tu cuenta
            </h1>
            <p className="text-white/90 text-sm">
              {maskedEmail ? (
                <>
                  Enviamos un código de 6 dígitos a{" "}
                  <span className="font-semibold text-white">
                    {maskedEmail}
                  </span>
                </>
              ) : (
                "Ingresa el código de verificación que enviamos a tu correo"
              )}
            </p>
          </div>

          {/* Body */}
          <div className="px-8 py-6">
            {/* Info */}
            {info && (
              <div className="p-3 mb-5 bg-green-50 border border-green-200 rounded-xl text-sm text-green-700 text-center">
                {info}
              </div>
            )}

            {/* Error Message */}
            {error && (
              <div className="p-3 mb-5 bg-red-50 border border-red-200 rounded-xl text-center">
                <p className="text-sm text-red-600">{error}</p>
              </div>
            )}

            {/* 6-digit code inputs */}
            <form onSubmit={handleVerify}>
              <div className="mb-5">
                <label className="block text-sm font-semibold text-gray-700 mb-3 text-center">
                  Código de verificación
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
                      onChange={(e) => handleDigitChange(i, e.target.value)}
                      onKeyDown={(e) => handleKeyDown(i, e)}
                      onPaste={i === 0 ? handlePaste : undefined}
                      disabled={isLoading}
                      className={`w-12 h-14 text-center text-xl font-bold border-2 rounded-xl transition-all duration-200 outline-none
                        ${digit ? "border-[#FF8C00] bg-orange-50" : "border-gray-200 bg-white"}
                        focus:border-[#FF8C00] focus:ring-2 focus:ring-[#FF8C00]/20 focus:bg-orange-50
                        disabled:bg-gray-100 disabled:text-gray-400 disabled:cursor-not-allowed
                        text-gray-900 placeholder:text-gray-300`}
                      aria-label={`Dígito ${i + 1}`}
                    />
                  ))}
                </div>
              </div>

              {/* Timer */}
              <div className="flex items-center justify-center gap-2 mb-5">
                <Clock className="w-4 h-4 text-gray-400" />
                <span className="text-sm text-gray-500">
                  El código expira en{" "}
                  <span
                    className={`font-semibold ${timeLeft <= 60 ? "text-red-500" : "text-[#FF8C00]"}`}
                  >
                    {formatTime(timeLeft)}
                  </span>
                </span>
              </div>

              {/* Verify Button */}
              <button
                type="submit"
                disabled={isLoading || code.length !== CODE_LENGTH || !email}
                className="w-full h-12 bg-linear-to-r from-[#FF8C00] to-[#FFA940] hover:from-[#E67E00] hover:to-[#FF8C00] disabled:from-gray-300 disabled:to-gray-300 disabled:cursor-not-allowed text-white font-semibold rounded-xl transition-all duration-200 shadow-sm"
              >
                {isLoading ? (
                  <span className="flex items-center justify-center gap-2">
                    <span className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                    Verificando…
                  </span>
                ) : (
                  "Verificar cuenta"
                )}
              </button>
            </form>

            {/* Divider */}
            <div className="my-5 border-t border-gray-100" />

            {/* Resend section */}
            <div className="text-center">
              <p className="text-sm text-gray-500 mb-2">
                ¿No recibiste el código?
              </p>
              <button
                type="button"
                onClick={handleResend}
                disabled={resendCooldown > 0 || isLoading}
                className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#FF8C00] hover:text-[#E67E00] disabled:text-gray-400 disabled:cursor-not-allowed transition-colors"
              >
                <RotateCcw className="w-4 h-4" />
                {resendCooldown > 0
                  ? `Reenviar en ${resendCooldown}s`
                  : "Reenviar código"}
              </button>
            </div>
          </div>
        </div>

        {/* Footer hint */}
        <p className="text-center text-xs text-gray-400 mt-4">
          Revisa tu bandeja de entrada y la carpeta de spam
        </p>
      </div>
    </div>
  );
}
