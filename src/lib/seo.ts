import { SITE_URL, siteConfig } from "#/lib/site";

interface SeoOptions {
	path: string;
	title?: string;
	description?: string;
	image?: string;
	type?: string;
}

export function seo({
	path,
	title = `${siteConfig.name} — ${siteConfig.role} & book lover`,
	description = siteConfig.description,
	image,
	type = "website",
}: SeoOptions) {
	const url = `${SITE_URL}${path}`;

	const imageMeta = image
		? [
				{ property: "og:image", content: image },
				{ name: "twitter:image", content: image },
			]
		: [];

	return {
		meta: [
			{ title },
			{ name: "description", content: description },
			{ property: "og:title", content: title },
			{ property: "og:url", content: url },
			{ property: "og:type", content: type },
			{ property: "og:site_name", content: siteConfig.name },
			{ property: "og:description", content: description },
			{ name: "twitter:card", content: "summary_large_image" },
			{ name: "twitter:title", content: title },
			{ name: "twitter:description", content: description },
			...imageMeta,
		],
		links: [{ rel: "canonical", href: url }],
	};
}
