"use client";
import { motion } from "framer-motion";
import { Plus, Store, Move } from "lucide-react";
import { cn } from "@/lib/utils";
import SucursalesTabs from "../SucursalesTabs";
import MesasMapDemo, { generateDemoMesas } from "../mesas/MesasMapDemo";
import { sucursales } from "@/data/demoMockup";

export default function MesasView({
  isDark,
  selectedSucursal,
  setSelectedSucursal,
}: {
  isDark: boolean;
  selectedSucursal: string | "todas";
  setSelectedSucursal: (id: string | "todas") => void;
}) {
  const sucursalActual =
    selectedSucursal === "todas"
      ? null
      : sucursales.find((s) => s.id === selectedSucursal) || null;

  return (
    <div className="p-6 space-y-6">
      <SucursalesTabs
        sucursales={sucursales}
        selected={selectedSucursal}
        onSelect={(id) => setSelectedSucursal(id)}
        isDark={isDark}
        includeAllTab={false}
      />

      <div className="flex flex-col sm:flex-row sm:items-center gap-3">
        <div className="flex items-center gap-2">
          <button
            disabled
            title="Demo"
            className={cn(
              "inline-flex items-center gap-2 px-3 py-2 rounded-md",
              "bg-primary-orange text-white hover:opacity-95",
              "cursor-not-allowed"
            )}
          >
            <Store className="w-4 h-4" />
            <span className="text-sm">Añadir Sala</span>
          </button>
          <button
            disabled
            title="Demo"
            className={cn(
              "inline-flex items-center gap-2 px-3 py-2 rounded-md",
              "bg-primary-orange text-white hover:opacity-95",
              "cursor-not-allowed"
            )}
          >
            <Plus className="w-4 h-4" />
            <span className="text-sm">Añadir Mesa</span>
          </button>
          <button
            disabled
            title="Demo"
            className={cn(
              "inline-flex items-center gap-2 px-3 py-2 rounded-md",
              "bg-primary-orange text-white hover:opacity-95",
              "cursor-not-allowed"
            )}
          >
            <Move className="w-4 h-4" />
            <span className="text-sm">Mover Mesas</span>
          </button>
        </div>
      </div>

      {!sucursalActual ? (
        <div
          className={cn(
            "rounded-xl p-8 text-center",
            isDark
              ? "bg-neutral-900 border border-neutral-800 text-neutral-300"
              : "bg-white border border-neutral-200 text-neutral-600"
          )}
        >
          Selecciona una sucursal para ver la distribución de mesas
        </div>
      ) : (
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          className={cn(
            "rounded-xl p-6 shadow-soft",
            isDark
              ? "bg-neutral-900 border border-neutral-800 text-neutral-100"
              : "bg-white border border-neutral-200 text-neutral-900"
          )}
        >
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-xl font-bold">Mapa de Mesas</h3>
            <span
              className={cn(
                "text-sm px-2 py-0.5 rounded-full border",
                isDark
                  ? "bg-neutral-800 border-neutral-700 text-neutral-300"
                  : "bg-neutral-100 border-neutral-300 text-neutral-700"
              )}
            >
              {(() => {
                const mesas = generateDemoMesas(sucursalActual.id);
                return `${mesas.length} mesas`;
              })()}
            </span>
          </div>
          {(() => {
            const mesas = generateDemoMesas(sucursalActual.id);
            return <MesasMapDemo mesas={mesas} altura={520} isDark={isDark} />;
          })()}
        </motion.div>
      )}
    </div>
  );
}
