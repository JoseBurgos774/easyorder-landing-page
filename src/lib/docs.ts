import fs from "fs";
import path from "path";
import matter from "gray-matter";

const docsDirectory = path.join(process.cwd(), "src/content/docs");

export interface DocFrontmatter {
  title: string;
  description: string;
  category: string;
  order: number;
  lastUpdated: string;
  author: string;
  tags: string[];
}

export interface DocMetadata extends DocFrontmatter {
  slug: string;
  filePath: string;
}

export interface DocContent extends DocMetadata {
  content: string;
}

/**
 * Recursively get all MDX files from a directory
 */
function getMDXFiles(dir: string, fileList: string[] = []): string[] {
  const files = fs.readdirSync(dir);

  files.forEach((file) => {
    const filePath = path.join(dir, file);
    const stat = fs.statSync(filePath);

    if (stat.isDirectory()) {
      getMDXFiles(filePath, fileList);
    } else if (file.endsWith(".mdx")) {
      fileList.push(filePath);
    }
  });

  return fileList;
}

/**
 * Convert file path to URL slug
 */
function filePathToSlug(filePath: string): string {
  const relativePath = path.relative(docsDirectory, filePath);
  const slug = relativePath
    .replace(/\.mdx$/, "")
    .replace(/\\/g, "/") // Windows path separator
    .toLowerCase();
  return slug;
}

/**
 * Get all documentation files with metadata
 */
export function getAllDocs(): DocMetadata[] {
  const files = getMDXFiles(docsDirectory);

  const docs = files.map((filePath) => {
    const fileContents = fs.readFileSync(filePath, "utf8");
    const { data } = matter(fileContents);
    const slug = filePathToSlug(filePath);

    return {
      slug,
      filePath,
      ...(data as DocFrontmatter),
    };
  });

  // Sort by category and order
  return docs.sort((a, b) => {
    if (a.category !== b.category) {
      return a.category.localeCompare(b.category);
    }
    return a.order - b.order;
  });
}

/**
 * Get a single document by slug
 */
export function getDocBySlug(slug: string): DocContent | null {
  try {
    // Normalize slug (remove leading/trailing slashes)
    const normalizedSlug = slug.replace(/^\/+|\/+$/g, "");
    
    // Construct file path
    const filePath = path.join(docsDirectory, `${normalizedSlug}.mdx`);

    if (!fs.existsSync(filePath)) {
      return null;
    }

    const fileContents = fs.readFileSync(filePath, "utf8");
    const { data, content } = matter(fileContents);

    return {
      slug: normalizedSlug,
      filePath,
      content,
      ...(data as DocFrontmatter),
    };
  } catch (error) {
    console.error(`Error reading doc with slug: ${slug}`, error);
    return null;
  }
}

/**
 * Get docs by category
 */
export function getDocsByCategory(category: string): DocMetadata[] {
  const allDocs = getAllDocs();
  return allDocs.filter((doc) => doc.category === category);
}

/**
 * Search docs by query (title, description, tags, content)
 */
export function searchDocs(query: string): DocContent[] {
  const allFiles = getMDXFiles(docsDirectory);
  const lowerQuery = query.toLowerCase();

  const results = allFiles
    .map((filePath) => {
      const fileContents = fs.readFileSync(filePath, "utf8");
      const { data, content } = matter(fileContents);
      const frontmatter = data as DocFrontmatter;
      const slug = filePathToSlug(filePath);

      // Search in title, description, tags, and content
      const titleMatch = frontmatter.title.toLowerCase().includes(lowerQuery);
      const descriptionMatch = frontmatter.description
        .toLowerCase()
        .includes(lowerQuery);
      const tagsMatch = frontmatter.tags.some((tag) =>
        tag.toLowerCase().includes(lowerQuery)
      );
      const contentMatch = content.toLowerCase().includes(lowerQuery);

      if (titleMatch || descriptionMatch || tagsMatch || contentMatch) {
        return {
          slug,
          filePath,
          content,
          ...frontmatter,
        };
      }

      return null;
    })
    .filter((doc): doc is DocContent => doc !== null);

  return results;
}

/**
 * Get all unique categories
 */
export function getAllCategories(): string[] {
  const allDocs = getAllDocs();
  const categories = new Set(allDocs.map((doc) => doc.category));
  return Array.from(categories).sort();
}

/**
 * Get all unique tags
 */
export function getAllTags(): string[] {
  const allDocs = getAllDocs();
  const tags = new Set(allDocs.flatMap((doc) => doc.tags));
  return Array.from(tags).sort();
}

/**
 * Get docs by tag
 */
export function getDocsByTag(tag: string): DocMetadata[] {
  const allDocs = getAllDocs();
  return allDocs.filter((doc) =>
    doc.tags.some((t) => t.toLowerCase() === tag.toLowerCase())
  );
}

/**
 * Get navigation structure for sidebar
 */
export interface NavItem {
  title: string;
  slug: string;
  order: number;
}

export interface NavCategory {
  category: string;
  displayName: string;
  items: NavItem[];
}

export function getNavigation(): NavCategory[] {
  const allDocs = getAllDocs();
  const categoriesMap = new Map<string, NavItem[]>();

  allDocs.forEach((doc) => {
    if (!categoriesMap.has(doc.category)) {
      categoriesMap.set(doc.category, []);
    }
    categoriesMap.get(doc.category)!.push({
      title: doc.title,
      slug: doc.slug,
      order: doc.order,
    });
  });

  // Convert to array and format
  const navigation: NavCategory[] = [];
  categoriesMap.forEach((items, category) => {
    navigation.push({
      category,
      displayName: formatCategoryName(category),
      items: items.sort((a, b) => a.order - b.order),
    });
  });

  return navigation.sort((a, b) => a.category.localeCompare(b.category));
}

/**
 * Format category name for display
 */
function formatCategoryName(category: string): string {
  // Convert "guias-usuario/admin" to "Admin"
  // Convert "legal" to "Legal"
  const parts = category.split("/");
  const lastPart = parts[parts.length - 1];
  return lastPart
    .split("-")
    .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
    .join(" ");
}
