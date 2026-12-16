"use client";

import { useEffect, useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { verifyWhatsAppMagicLink } from "@/lib/api/auth";
import {
  getDestinationByRole,
  getSafeNextPath,
  sanitizeNextPath,
} from "@/lib/auth/portal-routing";
import { selectCentralizedStrictApp } from "@/lib/api/auth";
import { Suspense } from "react";

function MagicLinkContent() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const token = searchParams.get("token");
  const source = searchParams.get("source");

  const [status, setStatus] = useState<"loading" | "success" | "error">(
    "loading",
  );
  const [errorMsg, setErrorMsg] = useState("");

  useEffect(() => {
    if (!token) {
      router.push("/login");
      return;
    }

    const verificarLink = async () => {
      try {
        const response = await verifyWhatsAppMagicLink({
          token,
          source,
          recordarme: true,
        });

        // Check if this was a cross-device login (phone clicked, computer gets session)
        if ((response as any).cross_device) {
          setStatus("success");
          return;
        }

        // Same-device: redirect based on role
        let preferredRole: "admin" | undefined;
        if (response.usuario.rol_id === 4) {
          preferredRole = "admin";
          try {
            await selectCentralizedStrictApp("administracion");
          } catch {}
        }

        const nextParam = new URLSearchParams(window.location.search).get(
          "next",
        );
        const nextPath = sanitizeNextPath(getSafeNextPath(nextParam));
        const target = getDestinationByRole(
          response.usuario,
          nextPath,
          preferredRole,
        );

        if (target) {
          window.location.href = target;
          return;
        }

        setStatus("error");
        setErrorMsg(
          "Tu cuenta no tiene acceso configurado. Contacta soporte.",
        );
      } catch (error) {
        setStatus("error");
        setErrorMsg(
          error instanceof Error
            ? error.message
            : "Error verificando el enlace.",
        );
      }
    };

    verificarLink();
  }, [token, router]);

  // ✅ Phone success screen - cross-device login
  if (status === "success") {
    return (
      <div className="flex min-h-screen flex-col items-center justify-center bg-gradient-soft p-4">
        <div className="w-full max-w-md rounded-2xl border border-green-100 bg-white p-8 text-center shadow-lg">
          <div className="mx-auto mb-4 flex h-20 w-20 items-center justify-center rounded-full bg-[#059669]/10">
            <svg
              className="h-10 w-10 text-[#059669]"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2.5}
                d="M5 13l4 4L19 7"
              />
            </svg>
          </div>
          <h2 className="mb-2 text-2xl font-bold text-[#059669]">¡Listo!</h2>
          <p className="text-sm text-neutral-600">
            Hemos iniciado sesión en tu otro dispositivo.
            <br />
            <strong>Ya puedes cerrar esta pestaña</strong> y regresar a tu
            computadora.
          </p>
        </div>
      </div>
    );
  }

  // ❌ Error screen
  if (status === "error") {
    return (
      <div className="flex min-h-screen flex-col items-center justify-center bg-gradient-soft p-4">
        <div className="w-full max-w-md rounded-2xl border border-red-100 bg-white p-8 text-center shadow-lg">
          <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-red-50">
            <svg
              className="h-8 w-8 text-red-500"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-2.5L13.732 4c-.77-.833-1.964-.833-2.732 0L4.082 16.5c-.77.833.192 2.5 1.732 2.5z"
              />
            </svg>
          </div>
          <h2 className="mb-2 text-xl font-bold text-neutral-900">
            Enlace no válido
          </h2>
          <p className="mb-6 text-sm text-neutral-600">{errorMsg}</p>
          <button
            onClick={() => router.push("/login")}
            className="h-12 w-full rounded-xl bg-[#059669] text-sm font-bold text-white transition hover:bg-[#047857]"
          >
            Ingresar con código manualmente
          </button>
        </div>
      </div>
    );
  }

  // ⏳ Loading state
  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-gradient-soft">
      <div className="text-center">
        <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-[#059669]/10">
          <svg
            className="h-8 w-8 animate-spin text-[#059669]"
            fill="none"
            viewBox="0 0 24 24"
          >
            <circle
              className="opacity-25"
              cx="12"
              cy="12"
              r="10"
              stroke="currentColor"
              strokeWidth="4"
            />
            <path
              className="opacity-75"
              fill="currentColor"
              d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
            />
          </svg>
        </div>
        <p className="text-base font-semibold text-neutral-700">
          Iniciando sesión...
        </p>
        <p className="mt-1 text-sm text-neutral-500">
          {/* El enlace magico es el canal de acceso (el codigo va por SMS): el
              copy habla del enlace de acceso, no de WhatsApp. */}
          Verificando tu enlace de acceso
        </p>
      </div>
    </div>
  );
}

export default function WhatsAppMagicLinkPage() {
  return (
    <Suspense
      fallback={
        <div className="flex min-h-screen items-center justify-center bg-gradient-soft">
          <div className="h-12 w-12 animate-spin rounded-full border-b-2 border-[#059669]" />
        </div>
      }
    >
      <MagicLinkContent />
    </Suspense>
  );
}
