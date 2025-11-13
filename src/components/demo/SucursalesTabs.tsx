"use client";

import { cn } from "@/lib/utils";

interface SucursalesTabsProps {
  sucursales: Array<{ id: string; nombre: string }>;
  selected: string | "todas";
  onSelect: (id: string | "todas") => void;
  isDark?: boolean;
  showAddButton?: boolean;
  onAdd?: () => void;
  /**
   * Include the "Todas" (All) tab. Defaults to true.
   * Set to false when a view must restrict selection to a specific sucursal only.
   */
  includeAllTab?: boolean;
}

export default function SucursalesTabs({
  sucursales,
  selected,
  onSelect,
  isDark = false,
  includeAllTab = true,
}: SucursalesTabsProps) {
  return (
    <div
      className={cn(
        "flex gap-2 whitespace-nowrap pr-2 items-center overflow-x-auto no-scrollbar"
      )}
    >
      {/* Tab "Todas" (opcional) */}
      {includeAllTab && (
        <button
          onClick={() => onSelect("todas")}
          className={cn(
            "rounded-full px-4 py-1.5 text-sm transition-colors border border-transparent outline-none focus:outline-none focus-visible:outline-none ring-0 focus:ring-0 focus-visible:ring-0 cursor-pointer",
            selected === "todas"
              ? "bg-orange-500 text-white"
              : isDark
              ? "bg-neutral-800 text-white hover:bg-neutral-600"
              : "bg-neutral-200/30 text-gray-800 hover:bg-neutral-200"
          )}
        >
          Todas
        </button>
      )}

      {/* Tabs dinámicos de sucursales */}
      {sucursales.map((sucursal) => (
        <button
          key={sucursal.id}
          onClick={() => onSelect(sucursal.id)}
          className={cn(
            "rounded-full px-4 py-1.5 text-sm transition-colors border border-transparent outline-none focus:outline-none focus-visible:outline-none ring-0 focus:ring-0 focus-visible:ring-0 cursor-pointer",
            selected === sucursal.id
              ? "bg-orange-500 text-white"
              : isDark
              ? "bg-neutral-800 text-white hover:bg-neutral-600"
              : "bg-neutral-200/30 text-gray-800 hover:bg-neutral-200"
          )}
        >
          {sucursal.nombre}
        </button>
      ))}
    </div>
  );
}
