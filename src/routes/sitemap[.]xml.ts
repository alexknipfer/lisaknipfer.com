import { createFileRoute } from "@tanstack/react-router";

import { SITE_URL } from "#/lib/site";

export const Route = createFileRoute("/sitemap.xml")({
	server: {
		handlers: {
			GET: () => {
				const urls = `  <url>\n    <loc>${SITE_URL}/</loc>\n  </url>`;

				return new Response(
					`<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`,
					{
						headers: {
							"Content-Type": "application/xml",
							"Cache-Control": "public, max-age=3600",
						},
					},
				);
			},
		},
	},
});
