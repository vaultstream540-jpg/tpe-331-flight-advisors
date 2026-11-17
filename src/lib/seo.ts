type PageSeo = { path?: string; image?: string; schemas?: Record<string, unknown>[] };

export function pageHead(title: string, description: string, options: PageSeo = {}) {
  return {
    meta: [
      { title },
      { name: "description", content: description },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:title", content: title },
      { name: "twitter:description", content: description },
      ...(options.path ? [{ property: "og:url", content: options.path }] : []),
      ...(options.image?.startsWith("https://") ? [
        { property: "og:image", content: options.image },
        { name: "twitter:image", content: options.image },
      ] : []),
    ],
    links: options.path ? [{ rel: "canonical", href: options.path }] : [],
    scripts: (options.schemas ?? []).map(schema => ({ type: "application/ld+json", children: JSON.stringify(schema) })),
  };
}
