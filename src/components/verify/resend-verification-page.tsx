"use client";

import { useEffect, useState } from "react";
import { useSearchParams } from "next/navigation";
import { MailCheck, Clock, MailWarning } from "lucide-react";

const AUTH_URL = process.env.NEXT_PUBLIC_AUTH_SERVICE_URL;

export default function ResendVerificationPage() {
  const params = useSearchParams();
  const token = params.get("token");
  const emailParam = params.get("email") || params.get("correo");

  const [email, setEmail] = useState("");
  const [status, setStatus] = useState<
    "idle" | "checking" | "resending" | "success" | "error"
  >("idle");
  const [message, setMessage] = useState("");
  const [restante, setRestante] = useState<number | null>(null);

  useEffect(() => {
    const run = async () => {
      if (!AUTH_URL) {
        setStatus("error");
        setMessage("No está configurada la URL del servicio de autenticación.");
        return;
      }

      setStatus("checking");

      try {
        // Si viene token, consultamos su estado para decidir si reenviamos
        if (token) {
          const resp = await fetch(
            `${AUTH_URL}/api/auth/verify/status?token=${encodeURIComponent(
              token
            )}`
          );
          const data = await resp.json().catch(() => ({}));
          if (resp.ok) {
            if (typeof data.restante === "number") setRestante(data.restante);
            if (data.correo_electronico) setEmail(data.correo_electronico);
            if (data.valido === true && (data.restante ?? 0) > 0) {
              // Token aún válido: no reenviamos, invitamos a verificar directamente
              setStatus("idle");
              setMessage(
                "Tu enlace/código todavía es válido. Puedes verificar ahora."
              );
              return;
            }
          }

          // Si no es válido o expiró, pedimos reenvío por token
          setStatus("resending");
          const resendResp = await fetch(`${AUTH_URL}/api/auth/resend`, {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ token }),
          });
          const resendData = await resendResp.json().catch(() => ({}));
          if (!resendResp.ok) {
            throw new Error(
              resendData?.mensaje || "No fue posible reenviar el código."
            );
          }
          setStatus("success");
          setMessage(
            "Te enviamos un nuevo correo de verificación. Revisa tu bandeja de entrada."
          );
          return;
        }

        // Sin token: si vino correo en query, reenvíamos usando el correo.
        const correo = emailParam || email;
        if (correo) {
          setStatus("resending");
          const resendResp = await fetch(`${AUTH_URL}/api/auth/resend`, {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ correo_electronico: correo }),
          });
          const resendData = await resendResp.json().catch(() => ({}));
          if (!resendResp.ok) {
            throw new Error(
              resendData?.mensaje || "No fue posible reenviar el código."
            );
          }
          setEmail(correo);
          setStatus("success");
          setMessage(
            "Te enviamos un nuevo correo de verificación. Revisa tu bandeja de entrada."
          );
          return;
        }

        // Ni token ni correo: pedimos el correo para continuar manualmente.
        setStatus("idle");
        setMessage("Ingresa tu correo para reenviar el código de verificación.");
      } catch (err) {
        const msg =
          err instanceof Error
            ? err.message
            : "Ocurrió un error inesperado.";
        setStatus("error");
        setMessage(msg);
      }
    };
    run();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const handleManualResend = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!AUTH_URL) {
      setStatus("error");
      setMessage("No está configurada la URL del servicio de autenticación.");
      return;
    }
    if (!email) {
      setStatus("error");
      setMessage("Ingresa tu correo.");
      return;
    }
    try {
      setStatus("resending");
      setMessage("");
      const resp = await fetch(`${AUTH_URL}/api/auth/resend`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ correo_electronico: email }),
      });
      const data = await resp.json().catch(() => ({}));
      if (!resp.ok)
        throw new Error(data?.mensaje || "No fue posible reenviar el código.");
      setStatus("success");
      setMessage(
        "Te enviamos un nuevo correo de verificación. Revisa tu bandeja de entrada."
      );
    } catch (err) {
      const msg =
        err instanceof Error
          ? err.message
          : "Ocurrió un error al reenviar.";
      setStatus("error");
      setMessage(msg);
    }
  };

  const isBusy = status === "checking" || status === "resending";

  return (
    <div className="min-h-screen bg-linear-to-b from-white to-gray-50 flex items-center justify-center p-4 font-sans">
      <div className="w-full max-w-lg">
        <div className="bg-white rounded-2xl shadow-sm ring-1 ring-gray-100 p-8">
          <div className="text-center mb-8">
            <div className="inline-flex items-center justify-center w-16 h-16 rounded-full mb-4 bg-emerald-100 text-emerald-600">
              {status === "success" ? (
                <MailCheck className="w-8 h-8" />
              ) : (
                <MailWarning className="w-8 h-8" />
              )}
            </div>
            <h1 className="text-3xl leading-tight font-bold text-gray-900 mb-2">
              {status === "success" ? "Correo reenviado" : "Reenviar verificación"}
            </h1>
            {typeof restante === "number" && restante > 0 && (
              <p className="text-gray-600 text-sm flex items-center justify-center gap-2">
                <Clock className="w-4 h-4" />
                Tu código actual todavía es válido por{" "}
                {Math.floor(restante / 60)}:
                {(restante % 60).toString().padStart(2, "0")} min. Puedes usarlo en
                <a
                  className="text-orange-600 font-semibold ml-1"
                  href={`/verify-email${
                    token ? `?token=${encodeURIComponent(token)}` : ""
                  }`}
                >
                  verificar correo
                </a>
              </p>
            )}
          </div>

          {message && (
            <div
              className={`${
                status === "success"
                  ? "bg-emerald-50 border-emerald-200 text-emerald-700"
                  : status === "error"
                  ? "bg-red-50 border-red-200 text-red-700"
                  : "bg-blue-50 border-blue-200 text-blue-700"
              } border rounded-xl p-3 mb-6 text-sm`}
            >
              {message}
            </div>
          )}

          {/* Manual input when no token and no email in query */}
          {!token && !emailParam && (
            <form onSubmit={handleManualResend} className="space-y-6">
              <div className="space-y-2">
                <label
                  htmlFor="email"
                  className="block text-sm font-semibold text-gray-900"
                >
                  Correo electrónico
                </label>
                <input
                  id="email"
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="tu@correo.com"
                  className="w-full h-12 px-4 border border-gray-200 rounded-xl text-base placeholder:text-gray-400 focus:outline-none focus:ring-2 focus:ring-orange-500 focus:border-transparent transition"
                  disabled={isBusy}
                  autoComplete="email"
                />
              </div>
              <button
                type="submit"
                disabled={isBusy || !email}
                className="w-full h-12 px-4 bg-orange-500 hover:bg-orange-600 disabled:bg-gray-300 disabled:cursor-not-allowed text-white font-semibold rounded-xl transition-colors"
              >
                {isBusy ? "Enviando…" : "Reenviar código"}
              </button>
            </form>
          )}

          {/* Next steps */}
          <div className="mt-6 text-center text-sm text-gray-600">
            <a
              className="text-orange-600 hover:text-orange-700 font-semibold"
              href={`/verify-email${
                token ? `?token=${encodeURIComponent(token)}` : ""
              }`}
            >
              Ir a verificar ahora
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
