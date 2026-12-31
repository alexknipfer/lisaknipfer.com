import { TanStackDevtools } from "@tanstack/react-devtools";
import type { QueryClient } from "@tanstack/react-query";
import { ReactQueryDevtoolsPanel } from "@tanstack/react-query-devtools";
import {
	createRootRouteWithContext,
	HeadContent,
	Link,
	Scripts,
} from "@tanstack/react-router";
import { TanStackRouterDevtoolsPanel } from "@tanstack/react-router-devtools";
import { Analytics } from "@vercel/analytics/react";

import { Footer } from "#/components/Footer";
import { Nav } from "#/components/Nav";
import { THEME_INIT_SCRIPT, ThemeProvider } from "#/lib/theme";
import appCss from "../styles.css?url";

export const Route = createRootRouteWithContext<{
	queryClient: QueryClient;
}>()({
	head: () => ({
		meta: [
			{ charSet: "utf-8" },
			{
				name: "viewport",
				content:
					"minimum-scale=1, initial-scale=1, width=device-width, shrink-to-fit=no, viewport-fit=cover",
			},
			{ name: "theme-color", content: "#120d1a" },
		],
		links: [
			{ rel: "stylesheet", href: appCss },
			{ rel: "icon", type: "image/svg+xml", href: "/favicon.svg" },
			{ rel: "manifest", href: "/site.webmanifest" },
		],
	}),
	shellComponent: RootDocument,
	notFoundComponent: NotFound,
});

function NotFound() {
	return (
		<div className="flex flex-col items-center py-24 text-center sm:py-32">
			<p className="text-[0.68rem] font-medium tracking-[0.22em] text-primary uppercase">
				✦ Lost in the stacks ✦
			</p>
			<h1 className="mt-4 font-title text-6xl font-semibold text-fg-highlighted">
				404
			</h1>
			<p className="mt-4 max-w-sm text-balance text-fg-muted">
				This page seems to have wandered off. Let&apos;s get you back to
				something good.
			</p>
			<Link
				to="/"
				className="mt-8 inline-flex items-center gap-2 rounded-full bg-linear-to-r from-primary to-secondary px-5 py-2.5 text-sm font-medium text-on-primary shadow-lg shadow-primary/20 transition hover:brightness-105"
			>
				Back home
			</Link>
		</div>
	);
}

function RootDocument({ children }: { children: React.ReactNode }) {
	return (
		<html lang="en" suppressHydrationWarning>
			<head>
				{/* biome-ignore lint/security/noDangerouslySetInnerHtml: static theme bootstrap script, avoids flash of incorrect theme */}
				<script dangerouslySetInnerHTML={{ __html: THEME_INIT_SCRIPT }} />
				<HeadContent />
			</head>
			<body className="min-h-screen bg-surface font-sans text-fg antialiased">
				<ThemeProvider>
					<div
						aria-hidden="true"
						className="pointer-events-none fixed inset-0 -z-10 overflow-hidden"
					>
						<div className="absolute -top-40 left-1/2 size-[34rem] -translate-x-1/2 rounded-full bg-primary/15 blur-[120px]" />
						<div className="absolute top-1/3 -right-48 size-[26rem] rounded-full bg-secondary/10 blur-[110px]" />
						<div className="absolute -bottom-24 -left-40 size-[26rem] rounded-full bg-primary/10 blur-[110px]" />
					</div>
					<Nav />
					<div className="relative mx-auto flex min-h-screen w-full max-w-4xl flex-col border-line px-4 pt-14 sm:border-x sm:px-6 lg:px-8">
						<main className="flex-1 pb-16 sm:pb-24">{children}</main>
						<Footer />
					</div>
				</ThemeProvider>
				<Analytics />
				<TanStackDevtools
					config={{ position: "bottom-right" }}
					plugins={[
						{
							name: "Tanstack Router",
							render: <TanStackRouterDevtoolsPanel />,
						},
						{
							name: "Tanstack Query",
							render: <ReactQueryDevtoolsPanel />,
						},
					]}
				/>
				<Scripts />
			</body>
		</html>
	);
}
