"use client";

import DemoWrapper from "@/components/demo/DemoWrapper";
import ProductCard from "@/components/demo/ProductCard";
import { Button } from "@/components/ui/button";
import { useDemo } from "@/contexts/DemoContext";
import {
  categorias,
  getProductosByCategoria,
  Producto,
} from "@/data/demoMockup";
import { cn } from "@/lib/utils";
import { AnimatePresence, motion } from "framer-motion";
import {
  Check,
  ChevronRight,
  Clock,
  Minus,
  Plus,
  QrCode,
  ShoppingCart,
  Trash2,
  X,
} from "lucide-react";
import { useState } from "react";

type ClienteStep = "qr-scan" | "menu" | "cart" | "confirmation";

export default function ClienteDemo() {
  const [step, setStep] = useState<ClienteStep>("qr-scan");
  const [selectedCategoria, setSelectedCategoria] = useState(categorias[0].id);
  const [showCart, setShowCart] = useState(false);
  const [selectedProduct, setSelectedProduct] = useState<Producto | null>(null);
  const [isScanning, setIsScanning] = useState(false);

  const {
    cart,
    addToCart,
    removeFromCart,
    getCartTotal,
    clearCart,
    setIsOrderPlaced,
    setOrderNumber,
    updateCartItem,
    resetDemo,
  } = useDemo();

  const handleScanQR = (useAnimation = true) => {
    if (useAnimation) setIsScanning(true);
    // short delay to simulate scanning; keep previous 400ms feeling
    setTimeout(() => {
      setStep("menu");
      if (useAnimation) setIsScanning(false);
    }, 1800);
  };

  const handleAddProduct = (producto: Producto) => {
    // Si tiene modificadores, mostrar selector
    if (producto.modificadores && producto.modificadores.length > 0) {
      setSelectedProduct(producto);
    } else {
      // Agregar directamente
      addToCart({ producto, cantidad: 1 });
    }
  };

  const handleAddToCartWithModifiers = (
    producto: Producto,
    modificadores: Record<string, string>
  ) => {
    addToCart({ producto, cantidad: 1, modificadores });
    setSelectedProduct(null);
  };

  const handlePlaceOrder = () => {
    const orderNum = `#${Math.floor(Math.random() * 9000) + 1000}`;
    setOrderNumber(orderNum);
    setIsOrderPlaced(true);
    setShowCart(false); // Cerrar el modal del carrito
    setStep("confirmation");
  };

  const handleResetDemo = () => {
    setStep("qr-scan");
    clearCart();
    setIsOrderPlaced(false);
    setOrderNumber(null);
    setShowCart(false);
  };

  return (
    <DemoWrapper
      type="mobile"
      title="Vista de Cliente - Menú Digital"
      onBack={() => resetDemo()}
      onReset={handleResetDemo}
    >
      <div className="relative h-full">
        {/* QR Scan Step */}
        {step === "qr-scan" && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="flex flex-col items-center justify-center h-full p-8"
          >
            <motion.div
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ delay: 0.2 }}
              className="w-48 h-48 bg-gradient-primary rounded-3xl flex items-center justify-center mb-6 cursor-pointer relative"
              onClick={() => handleScanQR()}
              role="button"
              tabIndex={0}
              onKeyDown={(e) => {
                if (e.key === "Enter" || e.key === " ") handleScanQR();
              }}
            >
              <QrCode className="w-36 h-36 text-white" />

              {/* Scanning overlay */}
              {isScanning && (
                <div className="absolute inset-0 pointer-events-none">
                  {/* Corner markers */}
                  <div className="absolute top-3 left-3 w-8 h-8 border-t-2 border-l-2 border-white/80 rounded-tl-lg" />
                  <div className="absolute top-3 right-3 w-8 h-8 border-t-2 border-r-2 border-white/80 rounded-tr-lg" />
                  <div className="absolute bottom-3 left-3 w-8 h-8 border-b-2 border-l-2 border-white/80 rounded-bl-lg" />
                  <div className="absolute bottom-3 right-3 w-8 h-8 border-b-2 border-r-2 border-white/80 rounded-br-lg" />

                  {/* Vertical sweeping scan bar */}
                  <motion.div
                    initial={{ top: "0%" }}
                    animate={{ top: "80%" }}
                    transition={{
                      repeat: Infinity,
                      duration: 0.9,
                      ease: "linear",
                    }}
                    className="absolute left-0 w-full h-12 bg-linear-to-b from-transparent via-white/60 to-transparent"
                  />
                </div>
              )}
            </motion.div>
            <h2 className="text-2xl font-bold mb-3 text-center">
              Escanea el código QR
            </h2>
            <p className="text-neutral-600 mb-6 text-center">
              En tu restaurante, cada mesa tiene su código QR
            </p>
            <Button size="lg" onClick={() => handleScanQR()}>
              Simular Escaneo
              <ChevronRight className="ml-2 w-5 h-5" />
            </Button>
          </motion.div>
        )}

        {/* Menu Step */}
        {step === "menu" && (
          <div className="flex flex-col h-full">
            {/* Header */}
            <div className="bg-gradient-primary text-white p-6 sticky top-0 z-10 shadow-lg">
              <h2 className="text-xl font-bold mb-1">Taquería Los Compadres</h2>
              <p className="text-sm text-white/80">Mesa 12 - Centro CDMX</p>
            </div>

            {/* Categories Tabs */}
            <div className="sticky top-[88px] bg-white border-b z-10 px-4 py-3 flex gap-2 overflow-x-auto">
              {categorias.map((cat) => (
                <button
                  key={cat.id}
                  onClick={() => setSelectedCategoria(cat.id)}
                  className={cn(
                    "px-4 py-2 rounded-lg font-semibold text-sm whitespace-nowrap transition-all",
                    selectedCategoria === cat.id
                      ? "bg-gradient-primary text-white"
                      : "bg-neutral-100 text-neutral-700 hover:bg-neutral-200"
                  )}
                >
                  <span className="mr-2">{cat.icono}</span>
                  {cat.nombre}
                </button>
              ))}
            </div>

            {/* Products Grid */}
            <div className="flex-1 overflow-y-auto p-4">
              <div className="grid grid-cols-2 gap-4 pb-24">
                {getProductosByCategoria(selectedCategoria).map((producto) => (
                  <ProductCard
                    key={producto.id}
                    producto={producto}
                    onAdd={handleAddProduct}
                  />
                ))}
              </div>
            </div>

            {/* Cart Button (Absolute dentro del frame) */}
            {cart.length > 0 && (
              <motion.div
                initial={{ y: 100 }}
                animate={{ y: 0 }}
                className="absolute bottom-4 left-4 right-4 z-40"
              >
                <Button
                  size="lg"
                  onClick={() => setShowCart(true)}
                  className="w-full flex items-center justify-between shadow-xl"
                >
                  <div className="flex items-center gap-2">
                    <ShoppingCart className="w-5 h-5" />
                    <span>{cart.length} productos</span>
                  </div>
                  <span className="font-bold">${getCartTotal()}</span>
                </Button>
              </motion.div>
            )}
          </div>
        )}

        {/* Confirmation Step */}
        {step === "confirmation" && (
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            className="flex flex-col items-center justify-center h-full p-8"
          >
            <motion.div
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ delay: 0.2, type: "spring" }}
              className="w-24 h-24 bg-green-500 rounded-full flex items-center justify-center mb-6"
            >
              <Check className="w-12 h-12 text-white" />
            </motion.div>

            <h2 className="text-2xl font-bold mb-2">¡Pedido Enviado!</h2>
            <p className="text-neutral-600 mb-6 text-center">
              Tu orden ha sido enviada a la cocina
            </p>

            <div className="bg-neutral-50 rounded-2xl p-6 w-full mb-8">
              <div className="flex items-center justify-between mb-4 pb-4 border-b">
                <span className="text-neutral-600">Número de orden</span>
                <span className="text-2xl font-bold gradient-text">
                  {cart.length > 0 ? `#${1234}` : "#0000"}
                </span>
              </div>
              <div className="flex items-center gap-2 text-neutral-600">
                <Clock className="w-5 h-5" />
                <span>Tiempo estimado: 10-15 minutos</span>
              </div>
            </div>

            <Button size="lg" onClick={handleResetDemo} className="w-full">
              Hacer Otro Pedido
            </Button>
          </motion.div>
        )}

        {/* Cart Sheet */}
        <AnimatePresence>
          {showCart && (
            <div className="absolute inset-0 z-50">
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                onClick={() => setShowCart(false)}
                className="absolute inset-0 bg-black/50"
              />

              <motion.div
                initial={{ y: "100%" }}
                animate={{ y: 0 }}
                exit={{ y: "100%" }}
                transition={{ type: "spring", damping: 30 }}
                className="absolute bottom-0 left-0 right-0 bg-white rounded-t-3xl shadow-2xl max-h-[70%] flex flex-col"
              >
                {/* Header */}
                <div className="flex items-center justify-between p-6 border-b">
                  <h3 className="text-xl font-bold">Tu Pedido</h3>
                  <button
                    onClick={() => setShowCart(false)}
                    className="w-8 h-8 bg-neutral-100 rounded-full flex items-center justify-center hover:bg-neutral-200 transition-colors"
                  >
                    <X className="w-5 h-5" />
                  </button>
                </div>

                {/* Cart Items */}
                <div className="flex-1 overflow-y-auto p-6">
                  {cart.length === 0 ? (
                    <div className="text-center py-12">
                      <ShoppingCart className="w-16 h-16 text-neutral-300 mx-auto mb-4" />
                      <p className="text-neutral-500">Tu carrito está vacío</p>
                    </div>
                  ) : (
                    <div className="space-y-4">
                      {cart.map((item, index) => (
                        <div
                          key={index}
                          className="flex gap-4 bg-neutral-50 rounded-lg p-4"
                        >
                          <div className="flex-1">
                            <h4 className="font-semibold mb-1">
                              {item.producto.nombre}
                            </h4>
                            <p className="text-sm text-neutral-600 mb-2">
                              ${item.producto.precio} c/u
                            </p>
                            {item.modificadores && (
                              <div className="text-xs text-neutral-500 space-y-1">
                                {Object.entries(item.modificadores).map(
                                  ([key, value]) => (
                                    <p key={key}>• {value}</p>
                                  )
                                )}
                              </div>
                            )}
                          </div>

                          <div className="flex flex-col items-end justify-between">
                            <button
                              onClick={() => removeFromCart(item.producto.id)}
                              className="text-red-500 hover:bg-red-50 p-1 rounded"
                            >
                              <Trash2 className="w-4 h-4" />
                            </button>

                            <div className="flex items-center gap-2">
                              <button
                                onClick={() =>
                                  updateCartItem(item.producto.id, {
                                    cantidad: Math.max(1, item.cantidad - 1),
                                  })
                                }
                                className="w-7 h-7 bg-white rounded flex items-center justify-center border"
                              >
                                <Minus className="w-4 h-4" />
                              </button>
                              <span className="font-semibold w-8 text-center">
                                {item.cantidad}
                              </span>
                              <button
                                onClick={() =>
                                  updateCartItem(item.producto.id, {
                                    cantidad: item.cantidad + 1,
                                  })
                                }
                                className="w-7 h-7 bg-white rounded flex items-center justify-center border"
                              >
                                <Plus className="w-4 h-4" />
                              </button>
                            </div>
                          </div>
                        </div>
                      ))}
                    </div>
                  )}
                </div>

                {/* Footer */}
                {cart.length > 0 && (
                  <div className="border-t p-6 space-y-4">
                    <div className="flex items-center justify-between text-lg">
                      <span className="font-semibold">Total</span>
                      <span className="text-2xl font-bold gradient-text">
                        ${getCartTotal()}
                      </span>
                    </div>
                    <Button
                      size="lg"
                      onClick={handlePlaceOrder}
                      className="w-full"
                    >
                      Enviar Pedido a Cocina
                      <ChevronRight className="ml-2 w-5 h-5" />
                    </Button>
                  </div>
                )}
              </motion.div>
            </div>
          )}
        </AnimatePresence>

        {/* Product Modifier Modal */}
        {selectedProduct && (
          <div className="absolute inset-0 z-50 flex items-center justify-center p-4">
            <div
              onClick={() => setSelectedProduct(null)}
              className="absolute inset-0 bg-black/50"
            />
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              className="relative bg-white rounded-2xl p-6 w-[calc(100%-2rem)] max-h-[80%] overflow-y-auto"
            >
              <button
                onClick={() => setSelectedProduct(null)}
                className="absolute top-4 right-4 w-8 h-8 bg-neutral-100 rounded-full flex items-center justify-center"
              >
                <X className="w-5 h-5" />
              </button>

              <h3 className="text-xl font-bold mb-2">
                {selectedProduct.nombre}
              </h3>
              <p className="text-neutral-600 mb-6">
                {selectedProduct.descripcion}
              </p>

              {selectedProduct.modificadores &&
                selectedProduct.modificadores.length > 0 && (
                  <div className="space-y-4 mb-6">
                    {selectedProduct.modificadores.map((mod, modIndex) => (
                      <div key={modIndex}>
                        <p className="font-semibold mb-2">{mod.nombre}</p>
                        <div className="space-y-2">
                          {mod.opciones.map((opt, optIndex) => (
                            <button
                              key={optIndex}
                              onClick={() => {
                                const mods = { [mod.nombre]: opt.nombre };
                                handleAddToCartWithModifiers(
                                  selectedProduct,
                                  mods
                                );
                              }}
                              className="w-full flex items-center justify-between p-3 bg-neutral-50 hover:bg-neutral-100 rounded-lg transition-colors"
                            >
                              <span>{opt.nombre}</span>
                              {opt.precioExtra > 0 && (
                                <span className="text-sm text-neutral-600">
                                  +${opt.precioExtra}
                                </span>
                              )}
                            </button>
                          ))}
                        </div>
                      </div>
                    ))}
                  </div>
                )}

              <Button
                size="lg"
                onClick={() =>
                  handleAddToCartWithModifiers(selectedProduct, {})
                }
                className="w-full"
              >
                Agregar al Carrito - ${selectedProduct.precio}
              </Button>
            </motion.div>
          </div>
        )}
      </div>
    </DemoWrapper>
  );
}
