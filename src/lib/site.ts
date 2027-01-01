export const SITE_URL = "https://lisaknipfer.com";

export const siteConfig = {
	name: "Lisa Knipfer",
	role: "Fulfillment Expert",
	location: "Cincinnati, Ohio",
	description:
		"Lisa Knipfer's little corner of the internet — what she's reading, what she's listening to, and the things she loves.",
	email: "hello@lisaknipfer.com",
} as const;

export const contactEmailUrl = `mailto:${siteConfig.email}?subject=Hello from lisaknipfer.com`;

interface NavItem {
	to: "/";
	hash?: string;
	name: string;
}

export const navItems: NavItem[] = [
	{ to: "/", name: "Home" },
	{ to: "/", hash: "listening", name: "Listening" },
	{ to: "/", hash: "reading", name: "Reading" },
];

// Placeholder profiles — swap the handles once Lisa's accounts are ready.
export const spotifyProfileUrl = "https://open.spotify.com/user/lisaknipfer";
export const instagramUrl = "https://instagram.com/lisaknipfer";
