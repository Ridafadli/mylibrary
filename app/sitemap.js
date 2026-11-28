import { books } from "@/data/books";
import { site } from "@/data/site";

export default function sitemap() {
  const now = new Date();
  return [
    { url: site.url, lastModified: now, priority: 1 },
    { url: `${site.url}/how-to-order`, lastModified: now, priority: 0.6 },
    { url: `${site.url}/about`, lastModified: now, priority: 0.5 },
    ...books.map((b) => ({
      url: `${site.url}/books/${b.slug}`,
      lastModified: now,
      priority: 0.9,
    })),
  ];
}
