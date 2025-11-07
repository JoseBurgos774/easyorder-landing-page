"use client";
import { useEffect, useState } from "react";
import { Button } from "@/components/ui/button";
import { CreditCard, Banknote } from "lucide-react";
import PaymentOverlay from "./PaymentOverlay";
import { useDemo } from "@/contexts/DemoContext";

export default function PaymentScreen() {
  const { cart } = useDemo();
  const [overlayOpen, setOverlayOpen] = useState(false);
  const [method, setMethod] = useState<"efectivo" | "tarjeta" | null>(null);

  // Rehidratar estado desde sessionStorage, similar a la implementación con MUI
  useEffect(() => {
    try {
      if (typeof window === "undefined") return;
      const abierto = window.sessionStorage.getItem("pago.overlayAbierto");
      const metodo = window.sessionStorage.getItem("pago.metodo") as
        | "efectivo"
        | "tarjeta"
        | null;
      if (abierto && metodo) {
        setMethod(metodo);
        setOverlayOpen(true);
      }
    } catch {}
  }, []);

  return (
    <div className="relative h-full w-full bg-white p-4 max-w-[680px] mx-auto">
      {overlayOpen && (
        <PaymentOverlay
          method={method}
          onClose={() => {
            setOverlayOpen(false);
            setMethod(null);
          }}
        />
      )}
      <h1 className="text-2xl font-bold text-slate-900">Método de Pago</h1>
      <p className="text-slate-500 mt-1 mb-4">
        Selecciona cómo deseas pagar tu pedido
      </p>

      {/* Total a pagar simple (cart total) */}
      {/* Podríamos sustituir por total desde servidor si existiera */}
      {/* El detalle de cálculo lo maneja PaymentOverlay para mostrar el total */}

      <div
        role="radiogroup"
        aria-label="Método de pago"
        className="mt-2 space-y-3"
      >
        {/* Tarjeta */}
        <button
          role="radio"
          aria-checked={method === "tarjeta"}
          onClick={() => setMethod("tarjeta")}
          className={`w-full flex items-center gap-3 border rounded-2xl p-4 ${
            method === "tarjeta"
              ? "border-orange-400 bg-orange-50"
              : "border-slate-200 bg-white"
          }`}
        >
          <div className="w-12 h-12 rounded-full bg-blue-50 flex items-center justify-center shrink-0">
            <CreditCard className="w-6 h-6 text-blue-600" />
          </div>
          <div className="flex-1 text-left">
            <div className="font-bold text-slate-900">Pagar con Tarjeta</div>
            <div className="text-sm text-slate-500">
              Débito, crédito o tarjeta digital
            </div>
          </div>
          <div
            aria-hidden
            className={`w-5 h-5 rounded-full border-2 ${
              method === "tarjeta"
                ? "border-orange-400 bg-orange-400 shadow-[inset_0_0_0_3px_#fff]"
                : "border-slate-300"
            }`}
          />
        </button>

        {/* Efectivo */}
        <button
          role="radio"
          aria-checked={method === "efectivo"}
          onClick={() => setMethod("efectivo")}
          className={`w-full flex items-center gap-3 border rounded-2xl p-4 ${
            method === "efectivo"
              ? "border-orange-400 bg-orange-50"
              : "border-slate-200 bg-white"
          }`}
        >
          <div className="w-12 h-12 rounded-full bg-orange-100 flex items-center justify-center shrink-0">
            <Banknote className="w-6 h-6 text-orange-500" />
          </div>
          <div className="flex-1 text-left">
            <div className="font-bold text-slate-900">Pagar en Efectivo</div>
            <div className="text-sm text-slate-500">
              Un mesero vendrá a tu mesa
            </div>
          </div>
          <div
            aria-hidden
            className={`w-5 h-5 rounded-full border-2 ${
              method === "efectivo"
                ? "border-orange-400 bg-orange-400 shadow-[inset_0_0_0_3px_#fff]"
                : "border-slate-300"
            }`}
          />
        </button>
      </div>

      <Button
        disabled={!method}
        onClick={() => method && setOverlayOpen(true)}
        className="w-full mt-4 bg-orange-500 hover:bg-orange-600 text-white font-bold py-3"
      >
        Continuar
      </Button>
    </div>
  );
}
