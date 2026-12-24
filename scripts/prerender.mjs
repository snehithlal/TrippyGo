import { mkdir, readFile, writeFile } from "node:fs/promises";
import { createServer } from "vite";
import React from "react";
import { renderToString } from "react-dom/server";

const vite = await createServer({
  appType: "custom",
  ssr: {
    noExternal: ["react-router", "react-router-dom"],
    resolve: { conditions: ["import", "module"] },
  },
  server: { middlewareMode: true },
});

const escape = (text) =>
  text.replace(/&/g, "&amp;").replace(/"/g, "&quot;").replace(/</g, "&lt;");

try {
  const [
    { default: App },
    { StaticRouter },
    { publicPages },
    { packages, sortPackages },
    { matchesCategory },
  ] = await Promise.all(
    [
      "/src/App.tsx",
      "/scripts/prerender-router.tsx",
      "/src/seo.ts",
      "/src/data/packages.ts",
      "/src/utils/categories.ts",
    ].map((path) => vite.ssrLoadModule(path)),
  );
  const dist = new URL("../dist/", import.meta.url);
  const template = await readFile(new URL("index.html", dist), "utf8");
  const home = template.match(/<link rel="canonical" href="([^"]+)"/)?.[1];
  if (!home) throw new Error("index.html has no canonical link.");
  const urlFor = (path) => new URL(path.slice(1), home).href;

  // Swaps the content of one head tag, and fails the build if it has moved.
  const setTag = (html, pattern, value) => {
    if (!pattern.test(html)) throw new Error(`Missing head tag: ${pattern}`);
    return html.replace(pattern, (_, start, end) => start + value + end);
  };
  const meta = (key) =>
    new RegExp(`(<meta\\s+(?:name|property)="${key}"\\s+content=")[^"]*(")`);

  await mkdir(new URL("packages/", dist), { recursive: true });
  for (const { path, title, description, category } of publicPages) {
    const markup = renderToString(
      React.createElement(
        StaticRouter,
        // Links must carry the base path GitHub Pages serves the site under.
        {
          basename: vite.config.base,
          location: vite.config.base + path.slice(1),
        },
        React.createElement(App),
      ),
    );
    if (!markup.includes("package-card"))
      throw new Error(`Prerender of ${path} has no packages.`);
    let html = template.replace(
      '<div id="root"></div>',
      () => `<div id="root" data-prerendered="${path}">${markup}</div>`,
    );
    html = setTag(html, /(<title>)[^<]*(<\/title>)/, escape(title));
    html = setTag(html, /(<link rel="canonical" href=")[^"]*(")/, urlFor(path));
    html = setTag(html, meta("description"), escape(description));
    html = setTag(html, meta("og:url"), urlFor(path));
    for (const key of ["og:title", "twitter:title"])
      html = setTag(html, meta(key), escape(title));
    for (const key of ["og:description", "twitter:description"])
      html = setTag(html, meta(key), escape(description));
    if (category) {
      const list = {
        "@context": "https://schema.org",
        "@type": "ItemList",
        name: title,
        itemListElement: sortPackages(packages)
          .filter((item) => matchesCategory(item, category))
          .map((item, index) => ({
            "@type": "ListItem",
            position: index + 1,
            item: {
              "@type": "TouristTrip",
              name: item.title,
              description: item.description,
            },
          })),
      };
      const json = JSON.stringify(list).replace(/</g, "\\u003c");
      html = html.replace(
        "</head>",
        () => `<script type="application/ld+json">${json}</script></head>`,
      );
    }
    const file = path === "/" ? "index.html" : `${path.slice(1)}.html`;
    await writeFile(new URL(file, dist), html);
  }

  const urls = publicPages
    .map(({ path }) => `  <url>\n    <loc>${urlFor(path)}</loc>\n  </url>`)
    .join("\n");
  await writeFile(
    new URL("sitemap.xml", dist),
    `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`,
  );
  console.log(`Prerendered ${publicPages.length} pages and the sitemap.`);
} finally {
  await vite.close();
}
