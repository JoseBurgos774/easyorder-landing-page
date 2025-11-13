"use client";

import { useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";
import {
  categorias,
  getProductosByCategoria,
  Producto,
} from "@/data/demoMockup";
import { cn } from "@/lib/utils";
import ProductCard from "@/components/demo/ProductCard";
import { Button } from "@/components/ui/button";
import { ShoppingCart } from "lucide-react";
import { useDemo } from "@/contexts/DemoContext";

type MenuScreenProps = {
  onProductAdd: (p: Producto) => void;
  onTapCart: () => void;
  onRegisterApi?: (api: { scrollToTop: () => void }) => void;
  hideCartButton?: boolean;
};

export default function MenuScreen({
  onProductAdd,
  onTapCart,
  onRegisterApi,
  hideCartButton,
}: MenuScreenProps) {
  const [selectedCategoria, setSelectedCategoria] = useState(categorias[0].id);
  const productsScrollRef = useRef<HTMLDivElement | null>(null);
  const sectionRefs = useRef<Record<string, HTMLElement | null>>({});
  const categoriesBarRef = useRef<HTMLDivElement | null>(null);
  const tabRefs = useRef<Record<string, HTMLButtonElement | null>>({});
  const suppressSpyRef = useRef(false);
  const rafIdRef = useRef<number | null>(null);
  const waitRafRef = useRef<number | null>(null);
  const lastTargetYRef = useRef<number | null>(null);

  const { cart, getCartTotal } = useDemo();

  // simple smooth scroll helper
  const animateScroll = (
    el: HTMLElement,
    key: "scrollTop" | "scrollLeft",
    to: number,
    duration = 260,
    onComplete?: () => void
  ) => {
    const start = el[key];
    const change = to - start;
    const startTime = performance.now();
    const easeOutCubic = (t: number) => 1 - Math.pow(1 - t, 3);
    const step = (now: number) => {
      const elapsed = now - startTime;
      const progress = Math.min(1, elapsed / duration);
      const eased = easeOutCubic(progress);
      el[key] = start + change * eased;
      if (progress < 1) requestAnimationFrame(step);
      else onComplete?.();
    };
    requestAnimationFrame(step);
  };

  // Expose API
  useEffect(() => {
    if (onRegisterApi) {
      onRegisterApi({
        scrollToTop: () => {
          const c = productsScrollRef.current;
          if (!c) return;
          animateScroll(c, "scrollTop", 0, 220);
        },
      });
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // scroll spy using container scrollTop
  useEffect(() => {
    const container = productsScrollRef.current;
    if (!container) return;
    const onScroll = () => {
      if (suppressSpyRef.current) return;
      if (rafIdRef.current) return;
      rafIdRef.current = requestAnimationFrame(() => {
        rafIdRef.current = null;
        const pos = container.scrollTop + 125; // anticipar cambio
        let activeId = categorias[0].id;
        for (let i = 0; i < categorias.length; i++) {
          const cat = categorias[i];
          const el = sectionRefs.current[cat.id];
          if (!el) continue;
          if (el.offsetTop <= pos) activeId = cat.id;
          else break;
        }
        if (activeId !== selectedCategoria) setSelectedCategoria(activeId);
      });
    };
    container.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
    return () => {
      container.removeEventListener("scroll", onScroll);
      if (rafIdRef.current) cancelAnimationFrame(rafIdRef.current);
      rafIdRef.current = null;
    };
  }, [selectedCategoria]);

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
    const containerRect = container.getBoundingClientRect();
    const targetRect = target.getBoundingClientRect();
    const gap = 6;
    const targetY = Math.max(
      container.scrollTop + (targetRect.top - containerRect.top) - gap,
      0
    );
    lastTargetYRef.current = targetY;
    suppressSpyRef.current = true;
    const startTime = performance.now();
    animateScroll(container, "scrollTop", targetY, 280, () => {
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

  return (
    <div className="flex flex-col h-full">
      {/* Tabs */}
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

      {/* Products */}
      <div
        ref={productsScrollRef}
        className="flex-1 overflow-y-auto p-4 space-y-10 mb-16 no-scrollbar"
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
              <span className="text-primary-orange">•</span> {cat.nombre}
            </h3>
            <div className="grid grid-cols-2 gap-4">
              {getProductosByCategoria(cat.id).map((producto) => (
                <ProductCard
                  key={producto.id}
                  producto={producto}
                  onAdd={onProductAdd}
                />
              ))}
            </div>
          </div>
        ))}
        <div className="pb-6" />
      </div>

      {/* Cart Button */}
      {cart.length > 0 && !hideCartButton && (
        <motion.div
          initial={{ y: 100 }}
          animate={{ y: 0 }}
          className="absolute bottom-20 left-4 right-4 z-40"
        >
          <Button
            size="lg"
            onClick={onTapCart}
            className="w-full flex items-center justify-between shadow-xl cursor-pointer"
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
  );
}
