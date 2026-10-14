import Link from "next/link";
import WhatsAppLink from "@/components/shared/WhatsAppLink";
import { getAllDocs, getAllCategories } from "@/lib/docs";

export const metadata = {
  title: "Documentación | easy order",
  description:
    "Documentación completa de easy order: guías de usuario, configuración, integraciones y más.",
};

export default function DocsIndexPage() {
  const allDocs = getAllDocs();
  const categories = getAllCategories();

  // Group docs by category
  const docsByCategory = categories.map((category) => ({
    category,
    displayName: formatCategoryName(category),
    docs: allDocs.filter((doc) => doc.category === category),
  }));

  return (
    <div className="container mx-auto px-4 py-12 max-w-6xl bg-neutral-50 dark:bg-neutral-900 transition-colors duration-200">
      {/* Hero Section */}
      <div className="mb-12">
        <h1 className="text-4xl font-bold text-neutral-900 dark:text-neutral-100 mb-4">
          Documentación de easy order
        </h1>
        <p className="text-lg text-neutral-600 dark:text-neutral-300 max-w-3xl">
          Encuentra guías, tutoriales y referencias para aprovechar al máximo
          easy order. Desde configuración inicial hasta funciones avanzadas.
        </p>
      </div>

      {/* Quick Links */}
      <div className="grid md:grid-cols-3 gap-6 mb-12">
        <Link
          href="/docs/guias-usuario/getting-started"
          className="p-6 bg-white dark:bg-neutral-800 rounded-lg border border-neutral-200 dark:border-neutral-700 hover:border-primary-orange hover:shadow-md transition-all duration-200"
        >
          <div className="text-3xl mb-3">🚀</div>
          <h3 className="text-lg font-semibold text-neutral-900 dark:text-neutral-100 mb-2">
            Comenzar
          </h3>
          <p className="text-sm text-neutral-600 dark:text-neutral-400">
            Primeros pasos con easy order
          </p>
        </Link>

        <Link
          href="/docs/guias-usuario/admin/configuracion-inicial"
          className="p-6 bg-white dark:bg-neutral-800 rounded-lg border border-neutral-200 dark:border-neutral-700 hover:border-primary-orange hover:shadow-md transition-all duration-200"
        >
          <div className="text-3xl mb-3">⚙️</div>
          <h3 className="text-lg font-semibold text-neutral-900 dark:text-neutral-100 mb-2">
            Configuración
          </h3>
          <p className="text-sm text-neutral-600 dark:text-neutral-400">
            Configura tu restaurante paso a paso
          </p>
        </Link>

        <Link
          href="/docs/guias-usuario/comensal/como-ordenar"
          className="p-6 bg-white dark:bg-neutral-800 rounded-lg border border-neutral-200 dark:border-neutral-700 hover:border-primary-orange hover:shadow-md transition-all duration-200"
        >
          <div className="text-3xl mb-3">📱</div>
          <h3 className="text-lg font-semibold text-neutral-900 dark:text-neutral-100 mb-2">
            Para Comensales
          </h3>
          <p className="text-sm text-neutral-600 dark:text-neutral-400">
            Cómo ordenar desde tu celular
          </p>
        </Link>
      </div>

      {/* All Documentation by Category */}
      <div className="space-y-12">
        {docsByCategory.map(({ category, displayName, docs }) => (
          <section key={category}>
            <h2 className="text-2xl font-bold text-neutral-900 dark:text-neutral-100 mb-6 pb-2 border-b border-neutral-200 dark:border-neutral-700">
              {displayName}
            </h2>
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
              {docs.map((doc) => (
                <Link
                  key={doc.slug}
                  href={`/docs/${doc.slug}`}
                  className="p-4 bg-white dark:bg-neutral-800 rounded-lg border border-neutral-200 dark:border-neutral-700 hover:border-primary-orange hover:shadow-sm transition-all duration-200"
                >
                  <h3 className="font-semibold text-neutral-900 dark:text-neutral-100 mb-2">
                    {doc.title}
                  </h3>
                  <p className="text-sm text-neutral-600 dark:text-neutral-400 line-clamp-2">
                    {doc.description}
                  </p>
                  <div className="flex flex-wrap gap-2 mt-3">
                    {doc.tags.slice(0, 2).map((tag) => (
                      <span
                        key={tag}
                        className="text-xs bg-neutral-100 dark:bg-neutral-700 text-neutral-600 dark:text-neutral-300 px-2 py-1 rounded"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </Link>
              ))}
            </div>
          </section>
        ))}
      </div>

      {/* Footer CTA */}
      <div className="mt-16 p-8 bg-primary-orange/5 dark:bg-primary-orange/10 rounded-lg border border-primary-orange/20 dark:border-primary-orange/30">
        <h3 className="text-xl font-bold text-neutral-900 dark:text-neutral-100 mb-2">
          ¿No encuentras lo que buscas?
        </h3>
        <p className="text-neutral-600 dark:text-neutral-300 mb-4">
          Contáctanos y con gusto te ayudaremos.
        </p>
        <div className="flex gap-4">
          <a
            href="mailto:admin@easyorder.mx"
            className="px-4 py-2 bg-primary-orange text-white rounded-lg hover:bg-primary-orange/90 transition-colors"
          >
            Contactar Soporte
          </a>
          <WhatsAppLink
            intent="soporte_docs"
            text="Hola, tengo una duda sobre la documentacion de easy order"
            source="docs_whatsapp"
            className="px-4 py-2 border border-primary-orange text-primary-orange rounded-lg hover:bg-primary-orange/5 transition-colors"
          >
            WhatsApp
          </WhatsAppLink>
        </div>
      </div>
    </div>
  );
}

function formatCategoryName(category: string): string {
  const parts = category.split("/");
  const lastPart = parts[parts.length - 1];
  return lastPart
    .split("-")
    .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
    .join(" ");
}
