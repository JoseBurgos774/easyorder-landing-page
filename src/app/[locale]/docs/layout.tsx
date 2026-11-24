import { getNavigation } from "@/lib/docs";
import DocsSidebar from "@/components/docs/DocsSidebar";
import DocsSearch from "@/components/docs/DocsSearch";
import ThemeToggle from "@/components/docs/ThemeToggle";
import { ThemeProvider } from "@/contexts/ThemeContext";

export default function DocsLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const navigation = getNavigation();

  return (
    <ThemeProvider>
      <div className="min-h-screen bg-neutral-50 dark:bg-neutral-900 transition-colors duration-200">
        {/* Header */}
        <header className="sticky top-0 z-40 bg-white dark:bg-neutral-800 border-b border-neutral-200 dark:border-neutral-700 transition-colors duration-200">
          <div className="container mx-auto px-4 py-4">
            <div className="flex items-center justify-between gap-4">
              <div className="flex items-center gap-4">
                <a
                  href="/"
                  className="text-sm font-medium text-neutral-600 dark:text-neutral-300 hover:text-primary-orange dark:hover:text-primary-orange transition-colors"
                >
                  ← Volver al inicio
                </a>
              </div>
              <div className="flex items-center gap-4">
                <ThemeToggle />
                <DocsSearch />
              </div>
            </div>
          </div>
        </header>

        {/* Main Layout */}
        <div className="flex">
          {/* Sidebar */}
          <DocsSidebar navigation={navigation} />

          {/* Content */}
          <main className="flex-1 overflow-x-hidden">{children}</main>
        </div>
      </div>
    </ThemeProvider>
  );
}
