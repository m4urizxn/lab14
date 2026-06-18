const BASE_URL = "http://localhost:3000";

// Simulación de datos dinámicos (como si vinieran de una BD o CMS)
const posts = [
  { slug: "articulo-seo" },
  { slug: "nextjs-optimizacion" },
  { slug: "mejorar-rendimiento-web" }
];

export default function handler(req, res) {
  const staticRoutes = ["/", "/blog", "/contacto"];

  const dynamicRoutes = posts.map(
    (post) => `/blog/${post.slug}`
  );

  const allRoutes = [...staticRoutes, ...dynamicRoutes];

  const sitemap = `<?xml version="1.0" encoding="UTF-8"?>
  <urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
    ${allRoutes
      .map(
        (route) => `
        <url>
          <loc>${BASE_URL}${route}</loc>
        </url>`
      )
      .join("")}
  </urlset>`;

  res.setHeader("Content-Type", "text/xml");
  res.write(sitemap);
  res.end();
}