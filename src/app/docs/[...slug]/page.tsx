import { notFound } from "next/navigation";
import { getDocBySlug, getAllDocs } from "@/lib/docs";
import TableOfContents from "@/components/docs/TableOfContents";
import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";
import rehypeSlug from "rehype-slug";
import rehypeAutolinkHeadings from "rehype-autolink-headings";
import rehypeRaw from "rehype-raw";
import Link from "next/link";
import type { Components } from "react-markdown";

interface DocPageProps {
  params: {
    slug: string[];
  };
}

// Generate static params for all docs
export async function generateStaticParams() {
  const allDocs = getAllDocs();
  return allDocs.map((doc) => ({
    slug: doc.slug.split("/"),
  }));
}

// Generate metadata for SEO
export async function generateMetadata({ params }: DocPageProps) {
  const resolvedParams = await params;
  const slug = resolvedParams.slug.join("/");
  const doc = getDocBySlug(slug);

  if (!doc) {
    return {
      title: "Documento no encontrado",
    };
  }

  return {
    title: `${doc.title} | easy order Docs`,
    description: doc.description,
    keywords: doc.tags.join(", "),
    authors: [{ name: doc.author }],
    openGraph: {
      title: doc.title,
      description: doc.description,
      type: "article",
      publishedTime: doc.lastUpdated,
    },
  };
}

export default async function DocPage({ params }: DocPageProps) {
  const resolvedParams = await params;
  const slug = resolvedParams.slug.join("/");
  const doc = getDocBySlug(slug);

  if (!doc) {
    notFound();
  }

  return (
    <div className="flex">
      {/* Main Content */}
      <div className="flex-1 px-8 py-12 max-w-4xl bg-neutral-50 dark:bg-neutral-900 transition-colors duration-200">
        {/* Breadcrumbs */}
        <nav className="text-sm text-neutral-500 dark:text-neutral-400 mb-6">
          <ol className="flex items-center gap-2">
            <li>
              <a href="/docs" className="hover:text-primary-orange transition-colors">
                Docs
              </a>
            </li>
            {doc.category.split("/").map((part, index, array) => (
              <li key={index} className="flex items-center gap-2">
                <span>/</span>
                <span
                  className={
                    index === array.length - 1
                      ? "text-neutral-900 dark:text-neutral-100 font-medium"
                      : ""
                  }
                >
                  {part
                    .split("-")
                    .map((w) => w.charAt(0).toUpperCase() + w.slice(1))
                    .join(" ")}
                </span>
              </li>
            ))}
          </ol>
        </nav>

        {/* Document Header */}
        <header className="mb-8">
          <h1 className="text-4xl font-bold text-neutral-900 dark:text-neutral-100 mb-4">
            {doc.title}
          </h1>
          <p className="text-lg text-neutral-600 dark:text-neutral-300 mb-4">{doc.description}</p>
          <div className="flex items-center gap-4 text-sm text-neutral-500 dark:text-neutral-400">
            <span>Por {doc.author}</span>
            <span>•</span>
            <span>
              Actualizado:{" "}
              {new Date(doc.lastUpdated).toLocaleDateString("es-MX", {
                year: "numeric",
                month: "long",
                day: "numeric",
              })}
            </span>
          </div>
          <div className="flex flex-wrap gap-2 mt-4">
            {doc.tags.map((tag) => (
              <span
                key={tag}
                className="text-xs bg-neutral-100 dark:bg-neutral-700 text-neutral-600 dark:text-neutral-300 px-3 py-1 rounded-full"
              >
                {tag}
              </span>
            ))}
          </div>
        </header>

        <hr className="mb-8 border-neutral-200 dark:border-neutral-700" />

        {/* MDX Content */}
        <article className="prose prose-neutral max-w-none dark:prose-invert">
          <ReactMarkdown
            remarkPlugins={[remarkGfm]}
            rehypePlugins={[
              rehypeRaw,
              rehypeSlug,
              [rehypeAutolinkHeadings, { behavior: "wrap" }],
            ]}
            components={{
              h1: ({ children }) => (
                <h1 className="text-3xl font-bold text-neutral-900 dark:text-neutral-100 mt-8 mb-4 first:mt-0">
                  {children}
                </h1>
              ),
              h2: ({ children }) => (
                <h2 className="text-2xl font-semibold text-neutral-800 dark:text-neutral-200 mt-8 mb-3 pb-2 border-b border-neutral-200 dark:border-neutral-700">
                  {children}
                </h2>
              ),
              h3: ({ children }) => (
                <h3 className="text-xl font-semibold text-neutral-800 dark:text-neutral-200 mt-6 mb-2">
                  {children}
                </h3>
              ),
              h4: ({ children }) => (
                <h4 className="text-lg font-medium text-neutral-700 dark:text-neutral-300 mt-4 mb-2">
                  {children}
                </h4>
              ),
              p: ({ children }) => (
                <p className="text-neutral-600 dark:text-neutral-300 leading-8 mb-4">{children}</p>
              ),
              a: ({ href, children }) => {
                const isInternal = href?.startsWith("/") || href?.startsWith("#");
                if (isInternal) {
                  return (
                    <Link
                      href={href || "#"}
                      className="text-primary-orange hover:text-primary-orange/80 underline underline-offset-2"
                    >
                      {children}
                    </Link>
                  );
                }
                return (
                  <a
                    href={href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-primary-orange hover:text-primary-orange/80 underline underline-offset-2"
                  >
                    {children}
                  </a>
                );
              },
              ul: ({ children }) => (
                <ul className="list-disc list-inside mb-4 space-y-1 text-neutral-600 dark:text-neutral-300">
                  {children}
                </ul>
              ),
              ol: ({ children }) => (
                <ol className="list-decimal list-inside mb-4 space-y-1 text-neutral-600 dark:text-neutral-300">
                  {children}
                </ol>
              ),
              li: ({ children }) => <li className="leading-7">{children}</li>,
              code: ({ children }) => (
                <code className="bg-neutral-100 dark:bg-neutral-700 text-neutral-800 dark:text-neutral-100 px-1.5 py-0.5 rounded text-sm font-mono">
                  {children}
                </code>
              ),
              pre: ({ children }) => (
                <pre className="bg-neutral-900 text-neutral-100 p-4 rounded-lg overflow-x-auto mb-4 text-sm">
                  {children}
                </pre>
              ),
              blockquote: ({ children }) => (
                <blockquote className="border-l-4 border-primary-orange bg-primary-orange/5 dark:bg-primary-orange/10 pl-4 py-2 my-4 italic text-neutral-700 dark:text-neutral-300">
                  {children}
                </blockquote>
              ),
              table: ({ children }) => (
                <div className="overflow-x-auto mb-4">
                  <table className="min-w-full divide-y divide-neutral-200 dark:divide-neutral-700">
                    {children}
                  </table>
                </div>
              ),
              thead: ({ children }) => (
                <thead className="bg-neutral-50 dark:bg-neutral-800">{children}</thead>
              ),
              th: ({ children }) => (
                <th className="px-4 py-3 text-left text-sm font-semibold text-neutral-900 dark:text-neutral-100">
                  {children}
                </th>
              ),
              td: ({ children }) => (
                <td className="px-4 py-3 text-sm text-neutral-600 dark:text-neutral-300 border-t border-neutral-100 dark:border-neutral-700">
                  {children}
                </td>
              ),
              hr: () => <hr className="my-8 border-neutral-200 dark:border-neutral-700" />,
              strong: ({ children }) => (
                <strong className="font-semibold text-neutral-900 dark:text-neutral-100">{children}</strong>
              ),
              em: ({ children }) => <em className="italic">{children}</em>,
            } as Components}
          >
            {doc.content}
          </ReactMarkdown>
        </article>

        {/* Footer Navigation */}
        <footer className="mt-16 pt-8 border-t border-neutral-200 dark:border-neutral-700">
          <div className="flex justify-between items-center">
            <a
              href="/docs"
              className="text-sm text-primary-orange hover:underline"
            >
              ← Volver al índice
            </a>
            <a
              href="mailto:admin@easyorder.mx"
              className="text-sm text-neutral-600 dark:text-neutral-400 hover:text-primary-orange transition-colors"
            >
              ¿Encontraste un error? Repórtalo
            </a>
          </div>
        </footer>
      </div>

      {/* Table of Contents */}
      <TableOfContents />
    </div>
  );
}
