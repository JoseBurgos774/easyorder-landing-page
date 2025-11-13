"use client";

import { cn } from "@/lib/utils";

interface FiltersTabsProps {
  tabs: Array<{ id: string; label: string }>;
  selected: string;
  onSelect: (id: string) => void;
  isDark?: boolean;
}

export const tabIds = {
  hoy: "hoy",
  sieteDias: "7dias",
  treintaDias: "30dias",
  diaEspecifico: "diaEspecifico",
  rangoPersonalizado: "rangoPersonalizado",
};

export default function FiltersTabs({
  tabs,
  selected,
  onSelect,
  isDark = false,
}: FiltersTabsProps) {
  const disabledIds = [tabIds.diaEspecifico, tabIds.rangoPersonalizado];
  return (
    <div
      className={cn(
        "flex gap-2 whitespace-nowrap pr-2 items-center overflow-x-auto no-scrollbar",
        isDark && "dark"
      )}
    >
      {tabs.map((tab) => (
        <button
          key={tab.id}
          onClick={() => {
            if (disabledIds.includes(tab.id)) return;
            onSelect(tab.id);
          }}
          className={cn(
            "relative px-4 py-1.5 rounded-full text-sm transition-colors border border-transparent outline-none focus:outline-none focus-visible:outline-none ring-0 focus:ring-0 focus-visible:ring-0 cursor-pointer",
            selected === tab.id
              ? "bg-orange-500 text-white"
              : isDark
              ? "bg-neutral-800 text-white hover:bg-neutral-600"
              : "bg-neutral-200/30 text-gray-800 hover:bg-neutral-200"
          )}
          aria-disabled={disabledIds.includes(tab.id)}
          disabled={disabledIds.includes(tab.id)}
          title={disabledIds.includes(tab.id) ? "Bloqueado en demo" : undefined}
          style={
            disabledIds.includes(tab.id)
              ? { opacity: 0.45, pointerEvents: "none" }
              : undefined
          }
        >
          {tab.label}
        </button>
      ))}
    </div>
  );
}
