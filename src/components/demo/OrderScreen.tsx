"use client";

import Image from "next/image";
import { useMemo } from "react";
import { useDemo } from "@/contexts/DemoContext";
import { Button } from "@/components/ui/button";
import { Minus, Plus, Trash2, Check, ShoppingCart } from "lucide-react";

export default function OrderScreen({
  onPlaceOrder,
  view = "cart",
  onRestart,
  onGoToMenu,
  onGoToPayment,
}: {
  onPlaceOrder: () => void;
  view?: "cart" | "confirmation";
  onRestart?: () => void;
  onGoToMenu?: () => void;
  onGoToPayment?: () => void;
}) {
  const {
    cart,
    updateCartItemAt,
    removeFromCartAt,
    getCartTotal,
    orderNumber,
    resetDemo,
  } = useDemo();

  // Formato de moneda consistente (MXN)
  const money = (n: number) =>
    n.toLocaleString("es-MX", {
      style: "currency",
      currency: "MXN",
      minimumFractionDigits: 2,
    });

  const computeUnitPrice = (index: number) => {
    const item = cart[index];
    let price = item.producto.precio;
    if (item.modificadores) {
      Object.entries(item.modificadores).forEach(([modName, optName]) => {
        const mod = item.producto.modificadores?.find(
          (m) => m.nombre === modName
        );
        const opt = mod?.opciones.find((o) => o.nombre === optName);
        if (opt) price += opt.precioExtra;
      });
    }
    return price;
  };

  const total = useMemo(() => getCartTotal(), [cart, getCartTotal]);

  return (
    <div className="relative flex flex-col h-full">
      {view !== "confirmation" && (
        <div className="px-4 pt-3 pb-2 sticky top-0 bg-white z-10 shadow-sm">
          <h2 className="text-xl font-bold text-center">Tu Orden</h2>
        </div>
      )}

      <div className="flex-1 overflow-y-auto p-4 space-y-4 mb-16">
        {view !== "confirmation" ? (
          cart.length === 0 ? (
            <div className="h-full flex flex-col items-center justify-center text-center text-neutral-600 py-8">
              <div className="w-16 h-16 rounded-full bg-neutral-100 flex items-center justify-center mb-4 border border-neutral-200">
                <ShoppingCart className="w-8 h-8 text-neutral-400" />
              </div>
              <h3 className="text-lg font-semibold mb-1">
                Tu carrito está vacío
              </h3>
              <p className="text-sm text-neutral-500 mb-4 px-6">
                Agrega platillos desde el menú para comenzar tu orden.
              </p>
              {onGoToMenu && (
                <Button size="sm" onClick={onGoToMenu} className="mt-1">
                  Explorar Menú
                </Button>
              )}
            </div>
          ) : (
            cart.map((item, idx) => {
              const unit = computeUnitPrice(idx);
              const sub = unit * item.cantidad;
              return (
                <div
                  key={`${item.producto.id}-${idx}`}
                  className="flex gap-4 bg-neutral-50 rounded-lg p-4"
                >
                  {/* Imagen del producto */}
                  <div className="shrink-0 w-16 h-16 rounded-lg overflow-hidden bg-neutral-100 ring-1 ring-neutral-200">
                    {item.producto.imagen ? (
                      <Image
                        src={item.producto.imagen}
                        alt={item.producto.nombre}
                        width={64}
                        height={64}
                        className="w-16 h-16 object-cover"
                      />
                    ) : (
                      <div className="w-16 h-16 grid place-items-center text-neutral-400 text-xs">
                        Sin foto
                      </div>
                    )}
                  </div>
                  {/* Detalles y controles */}
                  <div className="flex-1 min-w-0">
                    <div className="flex items-start justify-between gap-2">
                      <div className="min-w-0">
                        <h4 className="font-semibold mb-1 leading-snug line-clamp-2">
                          {item.producto.nombre}
                        </h4>
                        <p className="text-sm text-neutral-600 mb-2">
                          {money(unit)} c/u
                        </p>
                        {item.modificadores && (
                          <div className="text-xs text-neutral-500 space-y-1">
                            {Object.entries(item.modificadores).map(
                              ([key, value]) => (
                                <p key={key} className="truncate">
                                  • {value}
                                </p>
                              )
                            )}
                          </div>
                        )}
                        {item.notas && (
                          <p className="text-xs text-primary-orange/80 mt-1 line-clamp-2">
                            Instrucciones: {item.notas}
                          </p>
                        )}
                      </div>
                      <button
                        onClick={() => removeFromCartAt(idx)}
                        className="text-red-500 hover:bg-red-50 p-1 rounded cursor-pointer"
                        aria-label="Quitar del carrito"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                    <div className="mt-3 flex items-center justify-between">
                      <div className="flex items-center gap-2">
                        <button
                          onClick={() => {
                            if (item.cantidad > 1) {
                              updateCartItemAt(idx, {
                                cantidad: item.cantidad - 1,
                              });
                            }
                          }}
                          disabled={item.cantidad === 1}
                          className="w-7 h-7 bg-white rounded flex items-center justify-center border disabled:opacity-40 disabled:cursor-not-allowed cursor-pointer"
                          aria-label="Disminuir cantidad"
                        >
                          <Minus className="w-4 h-4" />
                        </button>
                        <span className="font-semibold w-8 text-center">
                          {item.cantidad}
                        </span>
                        <button
                          onClick={() =>
                            updateCartItemAt(idx, {
                              cantidad: item.cantidad + 1,
                            })
                          }
                          className="w-7 h-7 bg-white rounded flex items-center justify-center border cursor-pointer"
                          aria-label="Aumentar cantidad"
                        >
                          <Plus className="w-4 h-4" />
                        </button>
                      </div>
                      <div className="text-right">
                        <span className="block text-xs text-neutral-500">
                          Subtotal
                        </span>
                        <span className="block font-semibold">
                          {money(sub)}
                        </span>
                      </div>
                    </div>
                  </div>
                </div>
              );
            })
          )
        ) : null}
      </div>

      {/* Footer */}
      {view !== "confirmation" && (
        <div className="sticky bottom-16 bg-white border-t p-4 space-y-3 z-20">
          <div className="flex items-center justify-between text-base">
            <span>Total</span>
            <span className="font-bold">{money(total)}</span>
          </div>
          <Button
            size="lg"
            className="w-full cursor-pointer"
            disabled={cart.length === 0}
            onClick={onPlaceOrder}
          >
            Enviar Orden
          </Button>
        </div>
      )}

      {view === "confirmation" && (
        <div className="absolute inset-0 z-30 bg-white flex flex-col items-center justify-center p-8">
          <div className="w-24 h-24 bg-green-500 rounded-full flex items-center justify-center mb-6">
            <Check className="w-12 h-12 text-white" />
          </div>
          <h2 className="text-2xl font-bold mb-2">¡Orden Enviado!</h2>
          <p className="text-neutral-600 text-center">
            Tu orden ha sido enviada a la cocina
          </p>
          <div className="bg-neutral-50 rounded-2xl px-6 py-8 w-full max-w-md mb-6">
            <div className="flex items-center justify-between">
              <span className="text-neutral-600">Número de pedido</span>
              <span className="text-2xl font-bold gradient-text">
                {orderNumber ?? "#0000"}
              </span>
            </div>
          </div>
          <Button
            size="lg"
            onClick={() => (onGoToPayment ? onGoToPayment() : resetDemo())}
            className="w-full max-w-md cursor-pointer"
          >
            Ir a Pagar
          </Button>
        </div>
      )}
    </div>
  );
}
