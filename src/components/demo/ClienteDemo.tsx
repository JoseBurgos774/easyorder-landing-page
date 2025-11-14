"use client";

import DemoWrapper from "@/components/demo/DemoWrapper";
import { Button } from "@/components/ui/button";
import { useDemo } from "@/contexts/DemoContext";
import { Producto } from "@/data/demoMockup";
import { cn } from "@/lib/utils";
import { AnimatePresence, motion } from "framer-motion";
import PaymentScreen from "@/components/demo/PaymentScreen";
import MenuScreen from "@/components/demo/MenuScreen";
import OrderScreen from "@/components/demo/OrderScreen";
import {
  QrCode,
  ChevronRight,
  Menu as MenuIcon,
  Search,
  Home,
  ShoppingCart,
  CircleHelp,
  HandCoins,
  Check,
  Minus,
  Plus,
  X,
} from "lucide-react";
import { useState, useEffect, useRef } from "react";

type ClienteStep = "qr-scan" | "menu" | "cart" | "confirmation" | "payment";

export default function ClienteDemo() {
  const [step, setStep] = useState<ClienteStep>("qr-scan");
  const [selectedProduct, setSelectedProduct] = useState<Producto | null>(null);
  const [isScanning, setIsScanning] = useState(false);
  const [activeNav, setActiveNav] = useState<"menu" | "order" | "help" | "pay">(
    "menu"
  );
  const [transitionDir, setTransitionDir] = useState<number>(1);
  const STEP_INDEX: Record<ClienteStep, number> = {
    "qr-scan": -1,
    menu: 0,
    cart: 1,
    confirmation: 2,
    payment: 3,
  };
  const DUR_ENTRADA = 0.42;
  const DUR_SALIDA_OP = 0.28;
  const SALIDA_PARCIAL_PORC = 12;

  // API interna del menú (scrollToTop)
  const menuApiRef = useRef<{ scrollToTop: () => void } | null>(null);

  // Estado modal producto
  const [modalQty, setModalQty] = useState<number>(1);
  const [modalInstructions, setModalInstructions] = useState<string>("");
  const [modalMods] = useState<Record<string, string>>({}); // reservado para futuros modificadores avanzados

  useEffect(() => {
    if (selectedProduct) {
      setModalQty(1);
      setModalInstructions("");
    }
  }, [selectedProduct]);

  const {
    cart,
    addToCart,
    clearCart,
    getCartTotal,
    setIsOrderPlaced,
    setOrderNumber,
    resetDemo,
    isOrderPlaced,
  } = useDemo();

  const totalCartQty = cart.reduce((sum, it) => sum + (it.cantidad ?? 0), 0);

  const handleScanQR = (useAnimation = true) => {
    if (useAnimation) setIsScanning(true);
    setTimeout(() => {
      setStep("menu");
      if (useAnimation) setIsScanning(false);
    }, 1800);
  };

  const handleAddProduct = (producto: Producto) => {
    setSelectedProduct(producto);
  };

  const handleConfirmAddProduct = () => {
    if (!selectedProduct) return;
    const mods: Record<string, string> = { ...modalMods };
    if (modalInstructions.trim())
      mods["Instrucciones"] = modalInstructions.trim();
    addToCart({
      producto: selectedProduct,
      cantidad: modalQty,
      modificadores: mods,
    });
    setSelectedProduct(null);
  };

  const handlePlaceOrder = () => {
    const orderNum = `#${Math.floor(Math.random() * 9000) + 1000}`;
    setOrderNumber(orderNum);
    setIsOrderPlaced(true);
    setTransitionDir(Math.sign(STEP_INDEX["confirmation"] - STEP_INDEX[step]));
    setStep("confirmation");
  };

  const handleResetDemo = () => {
    setStep("qr-scan");
    clearCart();
    setIsOrderPlaced(false);
    setOrderNumber(null);
    setActiveNav("menu");
  };

  useEffect(() => {
    if (step === "menu") setActiveNav("menu");
    if (step === "cart" || step === "confirmation") setActiveNav("order");
    if (step === "payment") setActiveNav("pay");
  }, [step]);

  const goTo = (next: ClienteStep) => {
    if (next === step) return;
    const dir = Math.sign(STEP_INDEX[next] - STEP_INDEX[step]);
    setTransitionDir(dir === 0 ? 1 : dir);
    setStep(next);
  };
  const goToMenu = () => goTo("menu");
  const goToCart = () => {
    if (isOrderPlaced) goTo("confirmation");
    else goTo("cart");
  };
  const goToPayment = () => goTo("payment");

  return (
    <DemoWrapper
      type="mobile"
      title="Vista de Cliente - Menú Digital"
      onBack={() => resetDemo()}
      onReset={handleResetDemo}
      // Preserve the original phone frame look on real phones for the client demo
      alwaysShowFrameOnPhone
    >
      <div className="relative h-full">
        {/* Paso QR */}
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
              {isScanning && (
                <div className="absolute inset-0 pointer-events-none">
                  <div className="absolute top-3 left-3 w-8 h-8 border-t-2 border-l-2 border-white/80 rounded-tl-lg" />
                  <div className="absolute top-3 right-3 w-8 h-8 border-t-2 border-r-2 border-white/80 rounded-tr-lg" />
                  <div className="absolute bottom-3 left-3 w-8 h-8 border-b-2 border-l-2 border-white/80 rounded-bl-lg" />
                  <div className="absolute bottom-3 right-3 w-8 h-8 border-b-2 border-r-2 border-white/80 rounded-br-lg" />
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
            <Button
              size="lg"
              className="cursor-pointer"
              onClick={() => handleScanQR()}
            >
              Simular Escaneo
              <ChevronRight className="ml-2 w-5 h-5" />
            </Button>
          </motion.div>
        )}

        {(step === "menu" ||
          step === "cart" ||
          step === "confirmation" ||
          step === "payment") && (
          <div className="relative h-full">
            {/* Header común */}
            <div className="flex bg-gradient-white text-primary-orange p-4 sticky top-0 z-10 shadow-sm border-b">
              <MenuIcon className="w-6 h-6 mr-auto invisible" />
              <h2 className="text-xl font-semibold">
                Cendaruría Los Compadres
              </h2>
              <Search className="ml-auto w-6 h-6" />
            </div>
            <AnimatePresence initial={false} custom={transitionDir}>
              <motion.div
                key={step}
                custom={transitionDir}
                variants={{
                  enter: (dir: number) => ({
                    opacity: 0,
                    x: dir >= 0 ? "100%" : "-100%",
                  }),
                  center: { opacity: 1, x: 0 },
                  exit: (dir: number) => ({
                    opacity: 0,
                    x:
                      dir >= 0
                        ? `-${SALIDA_PARCIAL_PORC}%`
                        : `${SALIDA_PARCIAL_PORC}%`,
                  }),
                }}
                initial="enter"
                animate="center"
                exit="exit"
                transition={{
                  x: {
                    duration: DUR_ENTRADA,
                    ease: [0.33, 0.75, 0.28, 0.97],
                  },
                  opacity: {
                    duration: DUR_SALIDA_OP,
                    ease: [0.4, 0, 0.2, 1],
                  },
                }}
                className="absolute inset-0 top-15"
                style={{ willChange: "transform,opacity" }}
              >
                {(() => {
                  switch (step) {
                    case "menu":
                      return (
                        <MenuScreen
                          onProductAdd={handleAddProduct}
                          onTapCart={goToCart}
                          hideCartButton={isOrderPlaced}
                          onRegisterApi={(api) => (menuApiRef.current = api)}
                        />
                      );
                    case "cart":
                      return (
                        <OrderScreen
                          onPlaceOrder={handlePlaceOrder}
                          view={"cart"}
                          onGoToMenu={() => {
                            setActiveNav("menu");
                            menuApiRef.current?.scrollToTop();
                            goToMenu();
                          }}
                        />
                      );
                    case "payment":
                      return <PaymentScreen />;
                    case "confirmation":
                      return (
                        <OrderScreen
                          onPlaceOrder={handlePlaceOrder}
                          view={"confirmation"}
                          onGoToPayment={() => {
                            // Ir a la pantalla de pago
                            setActiveNav("pay");
                            goToPayment();
                          }}
                        />
                      );
                    default:
                      return null;
                  }
                })()}
              </motion.div>
            </AnimatePresence>

            {/* Bottom Navbar (disabled interactions but visible) */}
            <div
              className="absolute bottom-0 left-0 right-0 z-30 bg-white/95 backdrop-blur shadow-2xl pointer-events-none"
              aria-disabled="true"
            >
              <div className="grid grid-cols-4 text-center py-2">
                {/* Menú */}
                <button
                  onClick={() => {
                    setActiveNav("menu");
                    menuApiRef.current?.scrollToTop();
                    goToMenu();
                  }}
                  className="flex flex-col items-center justify-center gap-1 py-1 focus-visible:outline-none cursor-pointer"
                >
                  <motion.div
                    animate={{ scale: activeNav === "menu" ? 1.1 : 1 }}
                    transition={{ type: "spring", stiffness: 500, damping: 28 }}
                    className="flex flex-col items-center justify-center gap-1"
                  >
                    <Home
                      className={cn(
                        "w-5 h-5",
                        activeNav === "menu"
                          ? "text-primary-orange"
                          : "text-neutral-800"
                      )}
                    />
                    <span
                      className={cn(
                        "text-xs font-medium",
                        activeNav === "menu"
                          ? "text-primary-orange"
                          : "text-neutral-800"
                      )}
                    >
                      Menú
                    </span>
                  </motion.div>
                </button>
                {/* Enviar Orden */}
                <button
                  onClick={() => {
                    setActiveNav("order");
                    goToCart();
                  }}
                  className="flex flex-col items-center justify-center gap-1 py-1 focus-visible:outline-none cursor-pointer"
                >
                  <motion.div
                    animate={{ scale: activeNav === "order" ? 1.1 : 1 }}
                    transition={{ type: "spring", stiffness: 500, damping: 28 }}
                    className="flex flex-col items-center justify-center gap-1"
                  >
                    <div className="relative">
                      <ShoppingCart
                        className={cn(
                          "w-5 h-5",
                          activeNav === "order"
                            ? "text-primary-orange"
                            : "text-neutral-800"
                        )}
                      />
                      {totalCartQty > 0 && !isOrderPlaced && (
                        <span
                          aria-label={`${totalCartQty} artículos en el carrito`}
                          className="absolute -top-2 -right-2 min-w-[18px] h-[18px] px-1 rounded-full bg-red-500 text-white text-[11px] leading-[18px] font-bold text-center"
                        >
                          {totalCartQty}
                        </span>
                      )}
                    </div>
                    <span
                      className={cn(
                        "text-xs font-medium",
                        activeNav === "order"
                          ? "text-primary-orange"
                          : "text-neutral-800"
                      )}
                    >
                      Enviar Orden
                    </span>
                  </motion.div>
                </button>
                {/* Ayuda (placeholder) */}
                <button
                  onClick={() => {
                    setActiveNav("help");
                  }}
                  className="flex flex-col items-center justify-center gap-1 py-1 focus-visible:outline-none cursor-pointer"
                >
                  <motion.div
                    animate={{ scale: activeNav === "help" ? 1.1 : 1 }}
                    transition={{ type: "spring", stiffness: 500, damping: 28 }}
                    className="flex flex-col items-center justify-center gap-1"
                  >
                    <CircleHelp
                      className={cn(
                        "w-5 h-5",
                        activeNav === "help"
                          ? "text-primary-orange"
                          : "text-neutral-800"
                      )}
                    />
                    <span
                      className={cn(
                        "text-xs font-medium",
                        activeNav === "help"
                          ? "text-primary-orange"
                          : "text-neutral-800"
                      )}
                    >
                      Ayuda
                    </span>
                  </motion.div>
                </button>
                {/* Pagar */}
                <button
                  onClick={() => {
                    setActiveNav("pay");
                    if (isOrderPlaced) goToPayment();
                    else goToCart();
                  }}
                  className="flex flex-col items-center justify-center gap-1 py-1 focus-visible:outline-none cursor-pointer"
                >
                  <motion.div
                    animate={{ scale: activeNav === "pay" ? 1.1 : 1 }}
                    transition={{ type: "spring", stiffness: 500, damping: 28 }}
                    className="flex flex-col items-center justify-center gap-1"
                  >
                    <HandCoins
                      className={cn(
                        "w-5 h-5",
                        activeNav === "pay"
                          ? "text-primary-orange"
                          : "text-neutral-800"
                      )}
                    />
                    <span
                      className={cn(
                        "text-xs font-medium",
                        activeNav === "pay"
                          ? "text-primary-orange"
                          : "text-neutral-800"
                      )}
                    >
                      Pagar
                    </span>
                  </motion.div>
                </button>
              </div>
            </div>
          </div>
        )}

        {/* Modal detalle producto */}
        <AnimatePresence>
          {selectedProduct && (
            <div className="absolute inset-0 z-50 flex items-center justify-center p-2 sm:p-4">
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.18, ease: "easeOut" }}
                onClick={() => setSelectedProduct(null)}
                className="absolute inset-0 bg-black/55"
              />
              <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ duration: 0.25, ease: "easeOut" }}
                className="relative bg-white rounded-2xl shadow-2xl w-full max-w-[640px] max-h-[90%] flex flex-col overflow-hidden"
                onClick={(e) => e.stopPropagation()}
              >
                <div className="relative flex items-center justify-center border-b bg-white px-4 py-3">
                  <button
                    onClick={() => setSelectedProduct(null)}
                    className="absolute left-3 top-1/2 -translate-y-1/2 w-8 h-8 bg-neutral-100 rounded-full flex items-center justify-center hover:bg-neutral-200 cursor-pointer"
                    aria-label="Cerrar"
                  >
                    <X className="w-5 h-5" />
                  </button>
                  <span className="text-sm font-extrabold gradient-text">
                    Detalle del producto
                  </span>
                </div>
                <div className="flex-1 min-h-0 overflow-y-auto">
                  <img
                    src={selectedProduct.imagen}
                    alt={selectedProduct.nombre}
                    className="w-full h-56 object-cover"
                    onError={(e) => {
                      (e.currentTarget as HTMLImageElement).style.display =
                        "none";
                    }}
                  />
                  <div className="px-4 pt-3 pb-2 space-y-2">
                    <h3 className="text-xl font-bold leading-snug line-clamp-2">
                      {selectedProduct.nombre}
                    </h3>
                    {selectedProduct.descripcion && (
                      <p className="text-neutral-600 text-sm">
                        {selectedProduct.descripcion}
                      </p>
                    )}
                    <p className="font-semibold mt-1">
                      Precio: ${selectedProduct.precio}
                    </p>
                    <div className="mt-3">
                      <textarea
                        placeholder="¿Instrucciones especiales?"
                        value={modalInstructions}
                        onChange={(e) => setModalInstructions(e.target.value)}
                        rows={3}
                        className="w-full min-h-24 max-h-48 p-2 rounded-lg border border-neutral-200 outline-none focus:ring-2 focus:ring-primary-orange/30 resize-none overflow-y-auto"
                        aria-label="Instrucciones especiales"
                      />
                    </div>
                  </div>
                </div>
                <div className="border-t bg-white p-4 space-y-3">
                  <div className="flex items-center justify-between">
                    <span className="text-neutral-600">Cantidad</span>
                    <div className="flex items-center gap-1 bg-neutral-50 border border-neutral-200 rounded-full px-1 py-0.5">
                      <button
                        disabled={modalQty <= 1}
                        onClick={() => setModalQty((c) => Math.max(1, c - 1))}
                        className="w-8 h-8 rounded-full flex items-center justify-center hover:bg-neutral-100 disabled:opacity-50 cursor-pointer"
                        aria-label="Disminuir"
                      >
                        <Minus className="w-4 h-4" />
                      </button>
                      <span className="w-8 text-center font-semibold">
                        {modalQty}
                      </span>
                      <button
                        onClick={() => setModalQty((c) => c + 1)}
                        className="w-8 h-8 rounded-full flex items-center justify-center hover:bg-neutral-100 cursor-pointer"
                        aria-label="Aumentar"
                      >
                        <Plus className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="font-semibold">Subtotal:</span>
                    <span className="text-xl font-extrabold gradient-text">
                      ${Number(selectedProduct.precio) * modalQty}
                    </span>
                  </div>
                  <Button
                    size="lg"
                    onClick={handleConfirmAddProduct}
                    className="w-full cursor-pointer"
                  >
                    Agregar a mi Orden
                    <ChevronRight className="ml-2 w-5 h-5" />
                  </Button>
                </div>
              </motion.div>
            </div>
          )}
        </AnimatePresence>
      </div>
    </DemoWrapper>
  );
}
