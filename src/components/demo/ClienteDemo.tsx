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
  Search,
  Menu,
  Home,
  CircleHelp,
  HandCoins,
} from "lucide-react";
import { useState, useEffect, useRef } from "react";

type ClienteStep = "qr-scan" | "menu" | "cart" | "confirmation";

export default function ClienteDemo() {
  const [step, setStep] = useState<ClienteStep>("qr-scan");
  const [selectedCategoria, setSelectedCategoria] = useState(categorias[0].id); // categoría activa (scroll spy)
  const [selectedProduct, setSelectedProduct] = useState<Producto | null>(null);
  const [isScanning, setIsScanning] = useState(false);
  const [activeNav, setActiveNav] = useState<"menu" | "order" | "help" | "pay">(
    "menu"
  );
  // Dirección de transición entre pantallas de flujo (menu -> cart / cart -> menu)
  const [transitionDir, setTransitionDir] = useState<number>(1);
  // Orden lógico de pantallas para calcular dirección de transición
  const STEP_INDEX: Record<ClienteStep, number> = {
    "qr-scan": -1,
    menu: 0,
    cart: 1,
    confirmation: 2,
  };
  // Offset para adelantar el cambio de categoría al hacer scroll.
  // Aumentar este valor hace que la categoría activa cambie antes de que su encabezado llegue a la parte superior.
  // Disminuirlo hace el cambio más tardío (casi cuando el título toca el top).
  const CATEGORY_SWITCH_OFFSET = 125; // px
  // Duraciones y configuración de transición de pantallas (inspirado en snippet de referencia)
  const DUR_ENTRADA = 0.42;
  const DUR_SALIDA_OP = 0.28;
  const SALIDA_PARCIAL_PORC = 12; // % desplazamiento parcial al salir

  // Refs para scroll y secciones por categoría
  const productsScrollRef = useRef<HTMLDivElement | null>(null);
  const sectionRefs = useRef<Record<string, HTMLElement | null>>({});
  const categoriesBarRef = useRef<HTMLDivElement | null>(null);
  const tabRefs = useRef<Record<string, HTMLButtonElement | null>>({});
  const headerRef = useRef<HTMLDivElement | null>(null);
  const suppressSpyRef = useRef(false);
  const suppressTimeoutRef = useRef<number | null>(null);
  const waitRafRef = useRef<number | null>(null);
  const lastTargetYRef = useRef<number | null>(null);
  // Estado para modal de producto (cantidad, instrucciones, modificadores)
  const [modalQty, setModalQty] = useState<number>(1);
  const [modalInstructions, setModalInstructions] = useState<string>("");
  const [modalMods, setModalMods] = useState<Record<string, string>>({});

  useEffect(() => {
    // Resetear estados del modal cuando se abre/cambia el producto seleccionado
    if (selectedProduct) {
      setModalQty(1);
      setModalInstructions("");
      setModalMods({});
    }
  }, [selectedProduct]);

  // Animaciones de scroll rápidas (X e Y)
  // Animación con cancelación para evitar condiciones de carrera al hacer clic rápido
  const currentAnimRef = useRef<{ cancel: () => void } | null>(null);
  const animateScroll = (
    el: HTMLElement,
    key: "scrollTop" | "scrollLeft",
    to: number,
    duration = 220,
    onComplete?: () => void
  ) => {
    // Cancelar animación previa si existe
    if (currentAnimRef.current) currentAnimRef.current.cancel();
    const start = el[key];
    const change = to - start;
    const startTime = performance.now();
    let cancelled = false;
    const easeOutCubic = (t: number) => 1 - Math.pow(1 - t, 3);
    const step = (now: number) => {
      if (cancelled) return;
      const elapsed = now - startTime;
      const progress = Math.min(1, elapsed / duration);
      const eased = easeOutCubic(progress);
      el[key] = start + change * eased;
      if (progress < 1) requestAnimationFrame(step);
      else if (!cancelled && onComplete) onComplete();
    };
    currentAnimRef.current = {
      cancel: () => {
        cancelled = true;
        currentAnimRef.current = null;
      },
    };
    requestAnimationFrame(step);
  };

  // Scroll spy basado en scrollTop del contenedor (más responsivo que IO en contenedores)
  const rafIdRef = useRef<number | null>(null);
  useEffect(() => {
    if (step !== "menu" || !productsScrollRef.current) return;
    const container = productsScrollRef.current;
    const onScroll = () => {
      if (suppressSpyRef.current) return;
      if (rafIdRef.current) return;
      rafIdRef.current = requestAnimationFrame(() => {
        rafIdRef.current = null;
        // Usamos un offset mayor para detectar antes la siguiente sección.
        // Esto simula que el usuario "entra" a la siguiente categoría cuando su encabezado
        // aún está algo más abajo en la pantalla (scroll anticipado).
        const pos = container.scrollTop + CATEGORY_SWITCH_OFFSET;
        let activeId = categorias[0].id;
        for (let i = 0; i < categorias.length; i++) {
          const cat = categorias[i];
          const el = sectionRefs.current[cat.id];
          if (!el) continue;
          if (el.offsetTop <= pos) {
            activeId = cat.id;
          } else {
            break;
          }
        }
        if (activeId !== selectedCategoria) {
          setSelectedCategoria(activeId);
        }
      });
    };
    container.addEventListener("scroll", onScroll, { passive: true });
    // Ejecutar una vez para estado inicial
    onScroll();
    return () => {
      container.removeEventListener("scroll", onScroll);
      if (rafIdRef.current) cancelAnimationFrame(rafIdRef.current);
      rafIdRef.current = null;
    };
  }, [step, selectedCategoria]);

  const ensureActiveTabInView = (id: string) => {
    const bar = categoriesBarRef.current;
    const btn = tabRefs.current[id];
    if (!bar || !btn) return;
    const barWidth = bar.clientWidth;
    const target = btn.offsetLeft + btn.clientWidth / 2 - barWidth / 2;
    const clamped = Math.max(0, Math.min(target, bar.scrollWidth - barWidth));
    animateScroll(bar, "scrollLeft", clamped, 160);
  };

  const scrollToCategoria = (id: string) => {
    const target = sectionRefs.current[id];
    const container = productsScrollRef.current;
    if (!target || !container) return;
    // Calcular desplazamiento relativo dentro del contenedor de scroll
    const top = target.offsetTop;
    const headerH = headerRef.current?.clientHeight ?? 0;
    const barH = categoriesBarRef.current?.clientHeight ?? 0;
    const offset = headerH + barH + 25;
    const targetY = Math.max(top - offset, 0);
    lastTargetYRef.current = targetY;
    suppressSpyRef.current = true;
    // cancelar timers/raf previos
    if (suppressTimeoutRef.current) {
      window.clearTimeout(suppressTimeoutRef.current);
      suppressTimeoutRef.current = null;
    }
    if (waitRafRef.current) {
      cancelAnimationFrame(waitRafRef.current);
      waitRafRef.current = null;
    }
    setSelectedCategoria(id);

    const isCoarse =
      typeof window !== "undefined" &&
      window.matchMedia &&
      window.matchMedia("(pointer: coarse)").matches;
    const distance = Math.abs(container.scrollTop - targetY);
    const base = isCoarse ? 320 : 220;
    const duration = Math.min(
      Math.max(base + Math.min(distance * 0.15, 180), 220),
      700
    );

    animateScroll(container, "scrollTop", targetY, duration, () => {
      const startTime = performance.now();
      const maxWait = 900;
      const check = (now: number) => {
        const cur = productsScrollRef.current?.scrollTop ?? 0;
        const near = Math.abs(cur - (lastTargetYRef.current ?? cur)) < 3;
        const expired = now - startTime > maxWait;
        if (near || expired) {
          suppressSpyRef.current = false;
          setSelectedCategoria(id);
          ensureActiveTabInView(id);
          waitRafRef.current = null;
        } else {
          waitRafRef.current = requestAnimationFrame(check);
        }
      };
      waitRafRef.current = requestAnimationFrame(check);
    });
  };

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

  // Total de unidades en el carrito (no solo ítems distintos)
  const totalCartQty = cart.reduce((sum, it) => sum + (it.cantidad ?? 0), 0);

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
    // transición hacia adelante a "pagar" (confirmación)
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

  // Sincronizar navbar activo según la vista
  useEffect(() => {
    if (step === "menu") setActiveNav("menu");
    if (step === "cart") setActiveNav("order");
    if (step === "confirmation") setActiveNav("pay");
  }, [step]);

  // Helpers para navegación con dirección
  const goTo = (next: ClienteStep) => {
    if (next === step) return;
    const dir = Math.sign(STEP_INDEX[next] - STEP_INDEX[step]);
    setTransitionDir(dir === 0 ? 1 : dir);
    setStep(next);
  };
  const goToMenu = () => goTo("menu");
  const goToCart = () => goTo("cart");
  const goToConfirmation = () => goTo("confirmation");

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

        {/* Pantallas con transición: Menú y Orden (Carrito) */}
        {(step === "menu" || step === "cart" || step === "confirmation") && (
          <div className="relative h-full">
            {/* Header */}
            <div
              ref={headerRef}
              className="flex bg-gradient-white text-primary-orange p-4 sticky top-0 z-10 shadow-sm border-b"
            >
              <Menu className="w-6 h-6 mr-auto invisible" />
              <h2 className="text-xl font-semibold">
                Sendaruría Los Compadres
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
                    y: 0,
                  }),
                  center: { opacity: 1, x: 0, y: 0 },
                  exit: (dir: number) => ({
                    opacity: 0,
                    x:
                      dir >= 0
                        ? `-${SALIDA_PARCIAL_PORC}%`
                        : `${SALIDA_PARCIAL_PORC}%`,
                    y: 0,
                  }),
                }}
                initial="enter"
                animate="center"
                exit="exit"
                transition={{
                  x: { duration: DUR_ENTRADA, ease: [0.33, 0.75, 0.28, 0.97] },
                  opacity: { duration: DUR_SALIDA_OP, ease: [0.4, 0, 0.2, 1] },
                }}
                className="absolute inset-0 top-15"
                style={{ willChange: "transform,opacity" }}
              >
                {step === "menu" ? (
                  <div className="flex flex-col h-full">
                    {/* Categories Tabs con subrayado dinámico */}
                    <div className="sticky top-0 bg-white z-10 p-1 px-3 shadow-sm">
                      <div
                        ref={categoriesBarRef}
                        className="flex gap-6 overflow-x-auto relative p-1 no-scrollbar"
                      >
                        {categorias.map((cat) => (
                          <button
                            key={cat.id}
                            onClick={() => {
                              setSelectedCategoria(cat.id);
                              scrollToCategoria(cat.id);
                            }}
                            ref={(el) => {
                              tabRefs.current[cat.id] = el;
                            }}
                            className={cn(
                              "relative pb-2 text-md font-medium whitespace-nowrap transition-colors focus-visible:outline-none cursor-pointer",
                              "text-primary-orange hover:text-neutral-900"
                            )}
                          >
                            {cat.nombre}
                            {/* Línea debajo */}
                            <span
                              className={cn(
                                "absolute left-0 right-0 -bottom-0.5 h-[3px] rounded-full transition-opacity",
                                selectedCategoria === cat.id
                                  ? "bg-gradient-primary opacity-100"
                                  : "opacity-0"
                              )}
                            />
                          </button>
                        ))}
                      </div>
                    </div>

                    {/* Products agrupados por categoría con scroll spy */}
                    <div
                      ref={productsScrollRef}
                      className="flex-1 overflow-y-auto p-4 space-y-10 no-scrollbar"
                    >
                      {categorias.map((cat) => (
                        <div
                          key={cat.id}
                          id={cat.id}
                          data-cat-id={cat.id}
                          ref={(el) => {
                            sectionRefs.current[cat.id] = el;
                          }}
                          className="scroll-mt-20"
                        >
                          <h3 className="text-lg font-bold mb-4 flex items-center gap-2">
                            <span className="text-primary-orange">•</span>{" "}
                            {cat.nombre}
                          </h3>
                          <div className="grid grid-cols-2 gap-4">
                            {getProductosByCategoria(cat.id).map((producto) => (
                              <ProductCard
                                key={producto.id}
                                producto={producto}
                                onAdd={handleAddProduct}
                              />
                            ))}
                          </div>
                        </div>
                      ))}
                      <div className="pb-24" />
                    </div>

                    {/* Cart Button (Absolute dentro del frame) */}
                    {cart.length > 0 && (
                      <motion.div
                        initial={{ y: 100 }}
                        animate={{ y: 0 }}
                        className="absolute bottom-20 left-4 right-4 z-40"
                      >
                        <Button
                          size="lg"
                          onClick={goToCart}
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
                ) : step === "cart" ? (
                  // Pantalla Cart (Orden) completa
                  <div className="flex flex-col h-full p-4">
                    <div className="flex items-center justify-center sticky top-0 bg-white z-10 mb-4">
                      <h3 className="text-xl font-bold">Tu Orden</h3>
                    </div>
                    <div className="flex-1 overflow-y-auto">
                      {cart.length === 0 ? (
                        <div className="text-center py-12">
                          <ShoppingCart className="w-16 h-16 text-neutral-300 mx-auto mb-4" />
                          <p className="text-neutral-500">
                            Tu Orden está vacía
                          </p>
                        </div>
                      ) : (
                        <div className="space-y-4">
                          {cart.map((item, index) => (
                            <div
                              key={index}
                              className="flex gap-4 bg-neutral-50 rounded-lg p-4"
                            >
                              {/* Imagen del producto */}
                              <img
                                src={item.producto.imagen}
                                alt={item.producto.nombre}
                                className="w-16 h-16 rounded-lg object-cover shrink-0"
                                onError={(e) => {
                                  (
                                    e.currentTarget as HTMLImageElement
                                  ).style.display = "none";
                                }}
                              />
                              {/* Detalles y controles */}
                              <div className="flex-1 min-w-0">
                                <div className="flex items-start justify-between gap-2">
                                  <div className="min-w-0">
                                    <h4 className="font-semibold mb-1 leading-snug line-clamp-1">
                                      {item.producto.nombre}
                                    </h4>
                                    <p className="text-sm text-neutral-600 mb-2">
                                      ${item.producto.precio} c/u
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
                                  </div>
                                  <button
                                    onClick={() =>
                                      removeFromCart(item.producto.id)
                                    }
                                    className="text-red-500 hover:bg-red-50 p-1 rounded"
                                    aria-label="Quitar del carrito"
                                  >
                                    <Trash2 className="w-4 h-4" />
                                  </button>
                                </div>
                                <div className="mt-3 flex items-center justify-between">
                                  <div className="flex items-center gap-2">
                                    <button
                                      onClick={() =>
                                        updateCartItem(item.producto.id, {
                                          cantidad: Math.max(
                                            1,
                                            item.cantidad - 1
                                          ),
                                        })
                                      }
                                      className="w-7 h-7 bg-white rounded flex items-center justify-center border"
                                      aria-label="Disminuir cantidad"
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
                                      ${item.producto.precio * item.cantidad}
                                    </span>
                                  </div>
                                </div>
                              </div>
                            </div>
                          ))}
                        </div>
                      )}
                      <div className="pb-28" />
                    </div>
                    {cart.length > 0 && (
                      <div className="border-t p-2 space-y-4 sticky bg-white z-10 mb-13">
                        <div className="flex items-center justify-between text-lg mt-2">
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
                          Enviar Orden a Cocina
                          <ChevronRight className="ml-2 w-5 h-5" />
                        </Button>
                      </div>
                    )}
                  </div>
                ) : (
                  // Pantalla Confirmación (Pagar)
                  <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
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

                    <h2 className="text-2xl font-bold mb-2">
                      ¡Pedido Enviado!
                    </h2>
                    <p className="text-neutral-600 mb-6 text-center">
                      Tu orden ha sido enviada a la cocina
                    </p>

                    <div className="bg-neutral-50 rounded-2xl p-6 w-full mb-8">
                      <div className="flex items-center justify-between mb-4 pb-4 border-b">
                        <span className="text-neutral-600">
                          Número de orden
                        </span>
                        <span className="text-2xl font-bold gradient-text">
                          {cart.length > 0 ? `#${1234}` : "#0000"}
                        </span>
                      </div>
                      <div className="flex items-center gap-2 text-neutral-600">
                        <Clock className="w-5 h-5" />
                        <span>Tiempo estimado: 10-15 minutos</span>
                      </div>
                    </div>

                    <Button
                      size="lg"
                      onClick={handleResetDemo}
                      className="w-full"
                    >
                      Hacer Otro Pedido
                    </Button>
                  </motion.div>
                )}
              </motion.div>
            </AnimatePresence>

            {/* Bottom Navbar */}
            {step !== "confirmation" && (
              <div className="absolute bottom-0 left-0 right-0 z-30 bg-white/95 backdrop-blur shadow-2xl">
                <div className="grid grid-cols-4 text-center py-2">
                  {/* Menú */}
                  <button
                    onClick={() => {
                      setActiveNav("menu");
                      const container = productsScrollRef.current;
                      if (container)
                        animateScroll(container, "scrollTop", 0, 220);
                      goToMenu();
                    }}
                    className="flex flex-col items-center justify-center gap-1 py-1 focus-visible:outline-none"
                  >
                    <motion.div
                      animate={{ scale: activeNav === "menu" ? 1.1 : 1 }}
                      transition={{
                        type: "spring",
                        stiffness: 500,
                        damping: 28,
                      }}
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
                    className="flex flex-col items-center justify-center gap-1 py-1 focus-visible:outline-none"
                  >
                    <motion.div
                      animate={{ scale: activeNav === "order" ? 1.1 : 1 }}
                      transition={{
                        type: "spring",
                        stiffness: 500,
                        damping: 28,
                      }}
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
                        {totalCartQty > 0 && (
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
                  {/* Ayuda */}
                  <button
                    onClick={() => {
                      setActiveNav("help");
                    }}
                    className="flex flex-col items-center justify-center gap-1 py-1 focus-visible:outline-none"
                  >
                    <motion.div
                      animate={{ scale: activeNav === "help" ? 1.1 : 1 }}
                      transition={{
                        type: "spring",
                        stiffness: 500,
                        damping: 28,
                      }}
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
                      // Por ahora dirigir a Orden; al confirmar se irá a "pagar" con transición hacia adelante
                      goToCart();
                    }}
                    className="flex flex-col items-center justify-center gap-1 py-1 focus-visible:outline-none"
                  >
                    <motion.div
                      animate={{ scale: activeNav === "pay" ? 1.1 : 1 }}
                      transition={{
                        type: "spring",
                        stiffness: 500,
                        damping: 28,
                      }}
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
            )}
          </div>
        )}

        {/* (Cart Sheet eliminado: ahora pantalla completa con transición) */}

        {/* Product Detail Modal (con cantidad, instrucciones y modificadores) */}
        <AnimatePresence>
          {selectedProduct && (
            <div className="absolute inset-0 z-50 flex items-center justify-center p-2 sm:p-4">
              {/* Backdrop */}
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.18, ease: "easeOut" }}
                onClick={() => setSelectedProduct(null)}
                className="absolute inset-0 bg-black/55"
              />
              {/* Modal */}
              <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ duration: 0.25, ease: "easeOut" }}
                className="relative bg-white rounded-2xl shadow-2xl w-full max-w-[640px] max-h-[90%] flex flex-col overflow-hidden"
                onClick={(e) => e.stopPropagation()}
              >
                {/* Header */}
                <div className="relative flex items-center justify-center border-b bg-white px-4 py-3">
                  <button
                    onClick={() => setSelectedProduct(null)}
                    className="absolute left-3 top-1/2 -translate-y-1/2 w-8 h-8 bg-neutral-100 rounded-full flex items-center justify-center hover:bg-neutral-200"
                    aria-label="Cerrar"
                  >
                    <X className="w-5 h-5" />
                  </button>
                  <span className="text-sm font-extrabold gradient-text">
                    Detalle del producto
                  </span>
                </div>

                {/* Body con scroll interno */}
                <div className="flex-1 min-h-0 overflow-y-auto">
                  {/* Imagen */}
                  <img
                    src={selectedProduct.imagen}
                    alt={selectedProduct.nombre}
                    className="w-full h-56 object-cover"
                    onError={(e) => {
                      (e.currentTarget as HTMLImageElement).style.display =
                        "none";
                    }}
                  />
                  {/* Info */}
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

                    {/* Instrucciones */}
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

                {/* Footer */}
                <div className="border-t bg-white p-4 space-y-3">
                  <div className="flex items-center justify-between">
                    <span className="text-neutral-600">Cantidad</span>
                    <div className="flex items-center gap-1 bg-neutral-50 border border-neutral-200 rounded-full px-1 py-0.5">
                      <button
                        disabled={modalQty <= 1}
                        onClick={() => setModalQty((c) => Math.max(1, c - 1))}
                        className="w-8 h-8 rounded-full flex items-center justify-center hover:bg-neutral-100 disabled:opacity-50"
                        aria-label="Disminuir"
                      >
                        <Minus className="w-4 h-4" />
                      </button>
                      <span className="w-8 text-center font-semibold">
                        {modalQty}
                      </span>
                      <button
                        onClick={() => setModalQty((c) => c + 1)}
                        className="w-8 h-8 rounded-full flex items-center justify-center hover:bg-neutral-100"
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
                    className="w-full"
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
