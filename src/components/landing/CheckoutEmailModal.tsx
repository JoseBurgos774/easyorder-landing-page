"use client";

/**
 * Campo de correo previo a la pasarela (decisión B2.1 / derivada 3, 2026-10-26).
 *
 * Por qué existe: el correo se pide DESPUÉS del pago, dentro de la pantalla de
 * Stripe, pero para rechazar un cobro duplicado hay que saberlo ANTES de crear la
 * sesión. Aquí se pide una sola vez y viaja a Stripe prellenado, así el cliente no
 * lo escribe dos veces.
 *
 * No es un rediseño: es un diálogo mínimo con un campo y dos acciones, con los
 * mismos tokens visuales del resto de la landing.
 */

import { Button } from "@/components/ui/button";
import { useEffect, useRef, useState } from "react";

const CORREO_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export interface CheckoutEmailModalProps {
  abierto: boolean;
  planNombre: string;
  cargando?: boolean;
  error?: string | null;
  correoInicial?: string;
  onCerrar: () => void;
  onContinuar: (correo: string) => void;
}

export default function CheckoutEmailModal({
  abierto,
  planNombre,
  cargando = false,
  error = null,
  correoInicial = "",
  onCerrar,
  onContinuar,
}: CheckoutEmailModalProps) {
  const [correo, setCorreo] = useState(correoInicial);
  const [errorLocal, setErrorLocal] = useState<string | null>(null);
  const inputRef = useRef<HTMLInputElement | null>(null);

  useEffect(() => {
    if (!abierto) return;
    setCorreo(correoInicial);
    setErrorLocal(null);
    // El foco entra directo al campo: es lo único que hay que llenar.
    const timer = setTimeout(() => inputRef.current?.focus(), 50);
    return () => clearTimeout(timer);
  }, [abierto, correoInicial]);

  if (!abierto) return null;

  const enviar = () => {
    const limpio = correo.trim().toLowerCase();

    if (!limpio) {
      setErrorLocal("Escribe tu correo para continuar");
      return;
    }

    if (!CORREO_RE.test(limpio)) {
      setErrorLocal("Ese correo no parece válido");
      return;
    }

    setErrorLocal(null);
    onContinuar(limpio);
  };

  const mensajeError = errorLocal || error;

  return (
    <div
      className="fixed inset-0 z-[60] flex items-center justify-center bg-neutral-900/60 px-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="checkout-email-titulo"
    >
      <div className="w-full max-w-md rounded-2xl bg-white p-6 shadow-2xl">
        <h3 id="checkout-email-titulo" className="text-xl font-bold text-neutral-900">
          Un paso antes de pagar
        </h3>
        <p className="mt-2 text-sm text-neutral-600">
          Déjanos tu correo para tu plan {planNombre} y para enviarte el comprobante.
          No lo pediremos dos veces.
        </p>

        <label htmlFor="checkout-email" className="mt-5 block text-sm font-medium text-neutral-800">
          Correo electrónico
        </label>
        <input
          id="checkout-email"
          ref={inputRef}
          type="email"
          inputMode="email"
          autoComplete="email"
          value={correo}
          onChange={(event) => setCorreo(event.target.value)}
          onKeyDown={(event) => {
            if (event.key === "Enter") {
              event.preventDefault();
              enviar();
            }
          }}
          disabled={cargando}
          aria-invalid={Boolean(mensajeError)}
          aria-describedby={mensajeError ? "checkout-email-error" : undefined}
          className="mt-2 w-full rounded-xl border border-neutral-300 px-4 py-3 text-neutral-900 outline-none focus:border-primary-orange disabled:bg-neutral-100"
          placeholder="tucorreo@restaurante.com"
        />

        {mensajeError && (
          <p id="checkout-email-error" role="alert" className="mt-2 text-sm text-red-600">
            {mensajeError}
          </p>
        )}

        <div className="mt-6 flex flex-col-reverse gap-3 sm:flex-row sm:justify-end">
          <Button variant="outline" onClick={onCerrar} disabled={cargando}>
            Cancelar
          </Button>
          <Button variant="primary" onClick={enviar} disabled={cargando}>
            {cargando ? "Conectando..." : "Ir a pagar"}
          </Button>
        </div>
      </div>
    </div>
  );
}
