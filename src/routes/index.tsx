import { createFileRoute } from "@tanstack/react-router";

import { CurrentlyReading } from "#/components/CurrentlyReading";
import { RecentlyListening } from "#/components/RecentlyListening";
import { seo } from "#/lib/seo";
import { siteConfig } from "#/lib/site";

export const Route = createFileRoute("/")({
	head: () => seo({ path: "/" }),
	component: Home,
});

const favoriteThings = ["iced coffee", "romantasy", "thrifting", "long walks"];

function Home() {
	return (
		<>
			<section className="relative flex flex-col items-center pt-10 pb-14 text-center sm:pt-16 sm:pb-20">
				<div className="relative mb-6">
					<div
						aria-hidden="true"
						className="absolute -inset-6 rounded-full bg-linear-to-r from-primary/30 via-secondary/25 to-primary/30 blur-2xl"
					/>
					<img
						src="/static/images/avatar.jpg"
						width={88}
						height={88}
						alt=""
						fetchPriority="high"
						className="relative size-22 rounded-full object-cover ring-2 ring-primary/40 ring-offset-4 ring-offset-surface"
					/>
				</div>

				<p className="inline-flex items-center gap-2 rounded-full border border-line bg-surface-elevated/60 px-3 py-1 text-[0.68rem] font-medium tracking-[0.18em] text-fg-muted uppercase">
					<span className="size-1.5 rounded-full bg-primary" />
					Welcome to my corner of the internet
				</p>

				<h1 className="mt-6 font-title text-5xl leading-[1.05] font-semibold text-fg-highlighted sm:text-6xl lg:text-7xl">
					Lisa{" "}
					<span className="bg-linear-to-r from-primary via-secondary to-primary bg-clip-text text-transparent italic">
						Knipfer
					</span>
				</h1>

				<p className="mt-4 text-base text-fg sm:text-lg">
					{siteConfig.role} · book lover · playlist curator
				</p>

				<p className="mt-5 max-w-xl text-balance text-fg-muted">
					I&apos;m a Cincinnati girl who loves a good story — usually with a
					book in one hand and an iced coffee in the other. This is where I keep
					the things I&apos;m loving lately.
				</p>

				<ul className="mt-7 flex flex-wrap justify-center gap-2">
					{favoriteThings.map((thing) => (
						<li
							key={thing}
							className="rounded-full border border-line bg-surface-elevated/40 px-3 py-1 text-xs text-fg-muted"
						>
							<span aria-hidden="true" className="mr-1 text-primary">
								✦
							</span>
							{thing}
						</li>
					))}
				</ul>

				<div className="mt-9 flex flex-wrap justify-center gap-3">
					<a
						href="#listening"
						className="inline-flex items-center gap-2 rounded-full bg-linear-to-r from-primary to-secondary px-5 py-2.5 text-sm font-medium text-on-primary shadow-lg shadow-primary/20 transition hover:brightness-105 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
					>
						What I&apos;m listening to
						<span aria-hidden="true">↓</span>
					</a>
					<a
						href="#reading"
						className="inline-flex items-center gap-2 rounded-full border border-line bg-surface-elevated/50 px-5 py-2.5 text-sm font-medium text-fg-highlighted transition hover:border-primary/40 hover:bg-surface-elevated focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
					>
						What I&apos;m reading
					</a>
				</div>
			</section>

			<div
				aria-hidden="true"
				className="flex items-center gap-4 pb-14 text-primary/80 sm:pb-20"
			>
				<span className="h-px flex-1 bg-linear-to-r from-transparent to-line" />
				<span className="text-xs">✦</span>
				<span className="h-px flex-1 bg-linear-to-l from-transparent to-line" />
			</div>

			<RecentlyListening />
			<CurrentlyReading />
		</>
	);
}
