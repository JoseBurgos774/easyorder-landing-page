import type { MDXComponents } from "mdx/types";
import Link from "next/link";

export function useMDXComponents(components: MDXComponents): MDXComponents {
  return {
    // Headings con estilos personalizados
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
    // Párrafos y texto
    p: ({ children }) => (
      <p className="text-neutral-600 dark:text-neutral-300 leading-8 mb-4">{children}</p>
    ),
    // Links internos y externos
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
    // Listas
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
    // Código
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
    // Blockquotes para callouts
    blockquote: ({ children }) => (
      <blockquote className="border-l-4 border-primary-orange bg-primary-orange/5 dark:bg-primary-orange/10 pl-4 py-2 my-4 italic text-neutral-700 dark:text-neutral-300">
        {children}
      </blockquote>
    ),
    // Tablas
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
    // Línea horizontal
    hr: () => <hr className="my-8 border-neutral-200 dark:border-neutral-700" />,
    // Imágenes
    img: (props) => (
      // eslint-disable-next-line @next/next/no-img-element
      <img
        {...props}
        alt={props.alt || ""}
        className="rounded-lg max-w-full h-auto my-4"
      />
    ),
    // Strong y emphasis
    strong: ({ children }) => (
      <strong className="font-semibold text-neutral-900 dark:text-neutral-100">{children}</strong>
    ),
    em: ({ children }) => <em className="italic">{children}</em>,
    ...components,
  };
}
