"use client";
import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Check, BellRing } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useDemo } from "@/contexts/DemoContext";

interface PaymentOverlayProps {
  method: "efectivo" | "tarjeta" | null;
  onClose: () => void;
}

export default function PaymentOverlay({
  method,
  onClose,
}: PaymentOverlayProps) {
  const { getCartTotal } = useDemo();
  const [state, setState] = useState<"instrucciones" | "confirmado">(() => {
    if (
      typeof window !== "undefined" &&
      window.sessionStorage.getItem("pago.estado") === "confirmado"
    )
      return "confirmado";
    return "instrucciones";
  });
  const [sending, setSending] = useState(false);

  useEffect(() => {
    try {
      if (typeof window !== "undefined") {
        window.sessionStorage.setItem("pago.overlayAbierto", "1");
        if (method) window.sessionStorage.setItem("pago.metodo", method);
        window.sessionStorage.setItem("pago.estado", state);
      }
    } catch {}
  }, [method, state]);

  const total = getCartTotal();
  const tipTexto =
    method === "efectivo"
      ? "Prepara el monto exacto o cambio necesario."
      : "Ten tu tarjeta a la mano para agilizar el cobro.";

  const handleNotify = async () => {
    if (sending) return;
    setSending(true);
    // Simulación de notificación al mesero
    setTimeout(() => {
      setState("confirmado");
      try {
        if (typeof window !== "undefined") {
          window.sessionStorage.setItem("pago.estado", "confirmado");
          if (method)
            window.sessionStorage.setItem("pago.metodoNotificado", method);
        }
      } catch {}
      setSending(false);
    }, 900);
  };

  return (
    <AnimatePresence>
      {method && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.25 }}
          className="absolute inset-0 z-40 bg-white flex flex-col items-center text-center p-4 pt-20 overflow-y-auto"
        >
          <h2 className="text-2xl font-bold text-slate-900 mb-1">
            {method === "efectivo" ? "Pago en Efectivo" : "Pago con Tarjeta"}
          </h2>
          <p className="text-sm text-slate-500 mb-6">
            {method === "efectivo"
              ? "Un mesero vendrá a cobrar en efectivo"
              : "Un mesero traerá la terminal de pago"}
          </p>

          {/* Total */}
          <div className="w-full max-w-md border rounded-xl p-4 flex items-start justify-between shadow-sm mb-6 bg-white">
            <div>
              <p className="font-semibold text-slate-600 mb-1">
                Total a pagar:
              </p>
              <p className="text-xs text-slate-500">{tipTexto}</p>
            </div>
            <p className="text-xl font-bold text-slate-900">${total}</p>
          </div>

          {state === "instrucciones" ? (
            <div className="w-full max-w-md border rounded-xl p-6 mb-4">
              <div className="w-20 h-20 mx-auto rounded-full bg-orange-50 flex items-center justify-center mb-4">
                <BellRing className="w-10 h-10 text-orange-500" />
              </div>
              <h3 className="text-lg font-bold text-slate-900 mb-2">
                Notificar al Mesero
              </h3>
              <p className="text-sm text-slate-600 mb-4">
                Presiona el botón para solicitar que un mesero vaya a tu mesa
                con la{" "}
                {method === "efectivo" ? "cobranza en efectivo" : "terminal"}.
              </p>
              <Button
                onClick={handleNotify}
                disabled={sending}
                className="w-full font-semibold py-3 text-white bg-orange-500 hover:bg-orange-600"
              >
                {sending ? "Enviando…" : "Notificar Mesero"}
              </Button>
            </div>
          ) : (
            <div className="w-full max-w-md border rounded-xl p-6 mb-4 text-center">
              <div className="w-20 h-20 mx-auto rounded-full bg-green-100 flex items-center justify-center mb-4">
                <Check className="w-10 h-10 text-green-600" strokeWidth={2.5} />
              </div>
              <h3 className="text-lg font-bold text-slate-900 mb-2">
                ¡Mesero en Camino!
              </h3>
              <p className="text-sm text-slate-600 mb-4">
                Hemos notificado a nuestro personal. Un mesero va en camino.
              </p>
              <div className="bg-slate-100 rounded-lg p-3 text-sm text-slate-600">
                <strong>Tip:</strong>{" "}
                {method === "efectivo"
                  ? "Ten listo el monto exacto o el cambio que necesites para agilizar el cobro."
                  : "Ten tu tarjeta lista para agilizar el cobro con la terminal."}
              </div>
            </div>
          )}

          <button
            onClick={() => {
              try {
                if (typeof window !== "undefined") {
                  window.sessionStorage.removeItem("pago.overlayAbierto");
                  window.sessionStorage.removeItem("pago.metodo");
                  window.sessionStorage.removeItem("pago.estado");
                }
              } catch {}
              onClose();
            }}
            className="text-sm font-medium text-orange-600 hover:text-orange-700 mt-1"
          >
            Cambiar método de pago
          </button>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
