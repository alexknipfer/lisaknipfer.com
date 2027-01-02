import clsx from "clsx";

import MusicIcon from "#/assets/icons/music.svg?react";
import SpotifyIcon from "#/assets/icons/spotify.svg?react";
import { useNowPlaying } from "#/components/RecentlyListening/useNowPlaying";

export function NowPlayingWidget() {
	const { nowPlaying, isLoading } = useNowPlaying();

	if (isLoading) return <NowPlayingSkeleton />;
	if (!nowPlaying) return <NowPlayingEmptyState />;

	return (
		<a
			href={nowPlaying.songUrl}
			target="_blank"
			rel="noopener noreferrer"
			className="group flex items-center gap-3 rounded-xl border border-line bg-linear-to-r from-primary/10 via-surface to-secondary/10 p-3 transition hover:border-primary/40 hover:from-primary/15 hover:to-secondary/15 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary sm:gap-4 sm:p-4"
		>
			<div className="relative size-16 shrink-0 overflow-hidden rounded-lg bg-surface ring-1 ring-line sm:size-20">
				{nowPlaying.albumImage ? (
					<img
						src={nowPlaying.albumImage}
						alt={`Cover art for ${nowPlaying.songName}`}
						width={160}
						height={160}
						loading="lazy"
						className="size-full object-cover transition-transform duration-500 group-hover:scale-105"
					/>
				) : (
					<span className="grid size-full place-items-center bg-linear-to-br from-primary/30 via-secondary/20 to-primary/10 text-primary">
						<MusicIcon aria-hidden="true" className="size-7" />
					</span>
				)}
			</div>

			<div className="min-w-0 flex-1">
				<span className="flex items-center gap-2 text-[0.68rem] font-medium tracking-[0.16em] text-fg-muted uppercase">
					<span
						className={clsx(
							"size-1.5 shrink-0 rounded-full",
							nowPlaying.isPlaying ? "live-dot bg-[#1ed760]" : "bg-fg-dimmed",
						)}
					/>
					{nowPlaying.isPlaying ? "Now playing" : "Paused"}
				</span>
				<p className="mt-1.5 truncate text-sm font-medium text-fg-highlighted sm:text-base">
					{nowPlaying.songName}
				</p>
				<p className="mt-0.5 truncate text-xs text-fg-muted sm:text-sm">
					{nowPlaying.artists}
				</p>
			</div>

			<SpotifyIcon
				aria-hidden="true"
				className="size-5 shrink-0 text-[#1ed760] opacity-70 transition group-hover:opacity-100"
			/>
		</a>
	);
}

function NowPlayingSkeleton() {
	return (
		<div
			role="status"
			className="flex items-center gap-3 rounded-xl border border-line bg-surface/40 p-3 sm:gap-4 sm:p-4"
		>
			<span className="sr-only">Loading now playing track</span>
			<div className="size-16 shrink-0 animate-pulse rounded-lg bg-line/70 sm:size-20" />
			<div className="flex-1 animate-pulse">
				<div className="h-2.5 w-20 rounded-sm bg-line/60" />
				<div className="mt-2 h-4 w-2/3 rounded-sm bg-line/70" />
				<div className="mt-2 h-3 w-1/2 rounded-sm bg-line/50" />
			</div>
		</div>
	);
}

function NowPlayingEmptyState() {
	return (
		<div className="flex items-center gap-3 rounded-xl border border-dashed border-line bg-surface/40 p-3 sm:gap-4 sm:p-4">
			<span className="grid size-10 shrink-0 place-items-center rounded-full bg-linear-to-br from-primary/20 to-secondary/20 text-primary">
				<SpotifyIcon aria-hidden="true" className="size-5" />
			</span>
			<div>
				<p className="text-sm font-medium text-fg-highlighted">
					Not playing anything right now
				</p>
				<p className="text-xs text-fg-muted">
					Check back in a bit — or follow along on Spotify.
				</p>
			</div>
		</div>
	);
}
