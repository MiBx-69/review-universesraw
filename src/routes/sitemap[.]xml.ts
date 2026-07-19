import { createFileRoute } from "@tanstack/react-router";
import type {} from "@tanstack/react-start";

const SITE_URL = (() => {
  const envUrl = import.meta.env.VITE_SITE_URL ?? import.meta.env.SITE_URL;
  const url = typeof envUrl === "string" && envUrl.trim() ? envUrl.trim() : "https://universesraw.com";
  return url.replace(/\/+$/, "");
})();

export const Route = createFileRoute("/sitemap.xml")({
  server: {
    handlers: {
      GET: async () => {
        const xml = [
          `<?xml version="1.0" encoding="UTF-8"?>`,
          `<sitemapindex xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">`,
          `  <sitemap>`,
          `    <loc>${SITE_URL}/sitemap_universesraw.xml</loc>`,
          `    <lastmod>${new Date().toISOString().slice(0, 10)}</lastmod>`,
          `  </sitemap>`,
          `  <sitemap>`,
          `    <loc>https://review.universesraw.com/sitemap_review.xml</loc>`,
          `    <lastmod>${new Date().toISOString().slice(0, 10)}</lastmod>`,
          `  </sitemap>`,
          `</sitemapindex>`,
        ].join("\n");

        return new Response(xml, {
          headers: {
            "Content-Type": "application/xml",
            "Cache-Control": "public, max-age=3600",
          },
        });
      },
    },
  },
});
