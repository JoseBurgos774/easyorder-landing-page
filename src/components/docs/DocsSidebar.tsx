"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { NavCategory } from "@/lib/docs";

interface DocsSidebarProps {
  navigation: NavCategory[];
}

export default function DocsSidebar({ navigation }: DocsSidebarProps) {
  const pathname = usePathname();

  return (
    <aside className="w-64 border-r border-neutral-200 dark:border-neutral-700 bg-white dark:bg-neutral-800 overflow-y-auto transition-colors duration-200">
      <div className="p-6">
        <h2 className="text-lg font-bold text-neutral-900 dark:text-neutral-100 mb-4">
          Documentación
        </h2>
        <nav className="space-y-6">
          {navigation.map((category) => (
            <div key={category.category}>
              <h3 className="text-sm font-semibold text-neutral-700 dark:text-neutral-300 mb-2">
                {category.displayName}
              </h3>
              <ul className="space-y-1">
                {category.items.map((item) => {
                  const href = `/docs/${item.slug}`;
                  const isActive = pathname === href;
                  return (
                    <li key={item.slug}>
                      <Link
                        href={href}
                        className={`block px-3 py-2 rounded-md text-sm transition-colors duration-200 ${
                          isActive
                            ? "bg-primary-orange text-white font-medium"
                            : "text-neutral-600 dark:text-neutral-400 hover:bg-neutral-100 dark:hover:bg-neutral-700 hover:text-neutral-900 dark:hover:text-neutral-100"
                        }`}
                      >
                        {item.title}
                      </Link>
                    </li>
                  );
                })}
              </ul>
            </div>
          ))}
        </nav>
      </div>
    </aside>
  );
}
