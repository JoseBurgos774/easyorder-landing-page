"use client";

import { cn } from "@/lib/utils";
import { Plus } from "lucide-react";

interface SucursalesTabsProps {
  sucursales: Array<{ id: string; nombre: string }>;
  selected: string | "todas";
  onSelect: (id: string | "todas") => void;
  isDark?: boolean;
  showAddButton?: boolean;
  onAdd?: () => void;
}

export default function SucursalesTabs({
  sucursales,
  selected,
  onSelect,
  isDark = false,
}: SucursalesTabsProps) {
  return (
    <div
      className={cn(
        "flex gap-2 whitespace-nowrap pr-2 items-center overflow-x-auto pb-2"
      )}
    >
      {/* Tab "Todas" */}
      <button
        onClick={() => onSelect("todas")}
        className={cn(
          "rounded-full px-4 py-1.5 text-sm shrink-0 transition-colors",
          selected === "todas"
            ? "bg-orange-500 text-white shadow-sm"
            : isDark
            ? "bg-neutral-700 text-white hover:bg-neutral-600"
            : "bg-neutral-100 text-gray-800 hover:bg-neutral-200"
        )}
      >
        Todas
      </button>

      {/* Tabs dinámicos de sucursales */}
      {sucursales.map((sucursal) => (
        <button
          key={sucursal.id}
          onClick={() => onSelect(sucursal.id)}
          className={cn(
            "rounded-full px-4 py-1.5 text-sm shrink-0 transition-colors",
            selected === sucursal.id
              ? "bg-orange-500 text-white shadow-sm"
              : isDark
              ? "bg-neutral-700 text-white hover:bg-neutral-600"
              : "bg-neutral-100 text-gray-800 hover:bg-neutral-200"
          )}
        >
          {sucursal.nombre}
        </button>
      ))}
    </div>
  );
}
