"use client";

import { Producto } from "@/data/demoMockup";
import { createContext, ReactNode, useContext, useEffect, useState } from "react";

export type DemoRole = "cliente" | "admin" | null;
export type AdminView =
  | "dashboard"
  | "sucursales"
  | "estadisticasProductos"
  | "personal"
  | "mesas";

export interface CartItem {
  producto: Producto;
  cantidad: number;
  modificadores?: Record<string, string>;
  notas?: string;
}

// PLG Landing specific state
export interface PLGState {
  source: string | null;
  isTrialMode: boolean;
  segment: string | null;
}

interface DemoContextType {
  // Role selection
  selectedRole: DemoRole;
  setSelectedRole: (role: DemoRole) => void;

  // Admin state
  selectedSucursal: string | "todas";
  setSelectedSucursal: (id: string | "todas") => void;
  adminView: AdminView;
  setAdminView: (view: AdminView) => void;

  // Cliente state
  cart: CartItem[];
  addToCart: (item: CartItem) => void;
  removeFromCart: (productId: string) => void;
  updateCartItem: (productId: string, updates: Partial<CartItem>) => void;
  // Preciso por índice para no mezclar variantes (mismo producto con distintas notas/mods)
  removeFromCartAt: (index: number) => void;
  updateCartItemAt: (index: number, updates: Partial<CartItem>) => void;
  clearCart: () => void;
  getCartTotal: () => number;

  // Demo state
  isOrderPlaced: boolean;
  setIsOrderPlaced: (value: boolean) => void;
  orderNumber: string | null;
  setOrderNumber: (value: string | null) => void;

  // PLG state
  plgState: PLGState;
  initFromURLParams: () => void;

  // Reset demo
  resetDemo: () => void;
}

const DemoContext = createContext<DemoContextType | undefined>(undefined);

export function DemoProvider({ children }: { children: ReactNode }) {
  const [selectedRole, setSelectedRole] = useState<DemoRole>(null);
  const [selectedSucursal, setSelectedSucursal] = useState<string | "todas">(
    "todas"
  );
  const [adminView, setAdminView] = useState<AdminView>("dashboard");
  const [cart, setCart] = useState<CartItem[]>([]);
  const [isOrderPlaced, setIsOrderPlaced] = useState(false);
  const [orderNumber, setOrderNumber] = useState<string | null>(null);
  const [plgState, setPLGState] = useState<PLGState>({
    source: null,
    isTrialMode: false,
    segment: null,
  });

  // Initialize from URL params (called from /demo page)
  const initFromURLParams = () => {
    if (typeof window === "undefined") return;
    
    const params = new URLSearchParams(window.location.search);
    const role = params.get("role");
    const source = params.get("source");
    const trial = params.get("trial");
    const segment = params.get("segment");

    // Set PLG state
    setPLGState({
      source: source,
      isTrialMode: trial === "true",
      segment: segment,
    });

    // Auto-select role if provided
    if (role === "admin" || role === "cliente") {
      setSelectedRole(role);
    }
  };

  // Auto-init on mount if we're in browser
  useEffect(() => {
    initFromURLParams();
  }, []);

  const addToCart = (item: CartItem) => {
    setCart((prev) => {
      const existingIndex = prev.findIndex(
        (i) =>
          i.producto.id === item.producto.id &&
          JSON.stringify(i.modificadores) === JSON.stringify(item.modificadores)
      );

      if (existingIndex >= 0) {
        const newCart = [...prev];
        newCart[existingIndex].cantidad += item.cantidad;
        return newCart;
      }

      return [...prev, item];
    });
  };

  const removeFromCart = (productId: string) => {
    setCart((prev) => prev.filter((item) => item.producto.id !== productId));
  };

  const updateCartItem = (productId: string, updates: Partial<CartItem>) => {
    setCart((prev) =>
      prev.map((item) =>
        item.producto.id === productId ? { ...item, ...updates } : item
      )
    );
  };

  // Operaciones por índice para items con mismas IDs pero distintas notas/modificadores
  const removeFromCartAt = (index: number) => {
    setCart((prev) => prev.filter((_, i) => i !== index));
  };

  const updateCartItemAt = (index: number, updates: Partial<CartItem>) => {
    setCart((prev) =>
      prev.map((item, i) => (i === index ? { ...item, ...updates } : item))
    );
  };

  const clearCart = () => {
    setCart([]);
  };

  const getCartTotal = () => {
    return cart.reduce((total, item) => {
      let itemPrice = item.producto.precio;

      // Agregar precio de modificadores
      if (item.modificadores) {
        Object.entries(item.modificadores).forEach(([modName, optName]) => {
          const mod = item.producto.modificadores?.find(
            (m) => m.nombre === modName
          );
          const opt = mod?.opciones.find((o) => o.nombre === optName);
          if (opt) {
            itemPrice += opt.precioExtra;
          }
        });
      }

      return total + itemPrice * item.cantidad;
    }, 0);
  };

  const resetDemo = () => {
    setSelectedRole(null);
    setSelectedSucursal("todas");
    setAdminView("dashboard");
    setCart([]);
    setIsOrderPlaced(false);
    setOrderNumber(null);
    setPLGState({
      source: null,
      isTrialMode: false,
      segment: null,
    });
  };

  return (
    <DemoContext.Provider
      value={{
        selectedRole,
        setSelectedRole,
        selectedSucursal,
        setSelectedSucursal,
        adminView,
        setAdminView,
        cart,
        addToCart,
        removeFromCart,
        updateCartItem,
        removeFromCartAt,
        updateCartItemAt,
        clearCart,
        getCartTotal,
        isOrderPlaced,
        setIsOrderPlaced,
        orderNumber,
        setOrderNumber,
        plgState,
        initFromURLParams,
        resetDemo,
      }}
    >
      {children}
    </DemoContext.Provider>
  );
}

export function useDemo() {
  const context = useContext(DemoContext);
  if (context === undefined) {
    throw new Error("useDemo must be used within a DemoProvider");
  }
  return context;
}
