import MusicIcon from "#/assets/icons/music.svg?react";
import SpotifyIcon from "#/assets/icons/spotify.svg?react";
import { NowPlayingWidget } from "#/components/RecentlyListening/NowPlayingWidget";
import { useRecentlyPlayed } from "#/components/RecentlyListening/useRecentlyPlayed";
import { SectionHeader } from "#/components/SectionHeader";
import { spotifyProfileUrl } from "#/lib/site";
import type { RecentlyPlayedTrack } from "#/lib/spotify/tracks";

export function RecentlyListening() {
	const { tracks, isLoading } = useRecentlyPlayed();

	return (
		<section
			id="listening"
			aria-labelledby="listening-title"
			className="border-t border-line-accented pt-12 sm:pt-16"
		>
			<SectionHeader
				id="listening-title"
				eyebrow="On repeat"
				title="Recently listening"
				description="What&apos;s spinning right now, plus the songs that have been keeping me company lately — pulled straight from Spotify."
				action={
					<a
						href={spotifyProfileUrl}
						target="_blank"
						rel="noopener noreferrer"
						className="link-animation inline-flex items-center gap-1.5 font-medium text-fg-highlighted"
					>
						<SpotifyIcon aria-hidden="true" className="size-4 text-[#1ed760]" />
						Follow on Spotify
					</a>
				}
			/>

			<div className="mt-6 rounded-2xl border border-line bg-surface-elevated/40 p-4 sm:p-5">
				<div className="flex items-center justify-between gap-3 border-b border-line pb-3">
					<span className="flex items-center gap-2 text-xs font-medium text-fg-muted">
						<SpotifyIcon className="size-4 text-[#1ed760]" aria-hidden="true" />
						Live from my Spotify
					</span>
					<span className="flex items-center gap-2 text-[0.68rem] tracking-wide text-fg-dimmed uppercase">
						<span className="live-dot size-1.5 rounded-full bg-[#1ed760]" />
						Updated often
					</span>
				</div>

				<div className="mt-4">
					<NowPlayingWidget />
				</div>

				<div className="mt-5 border-t border-line pt-4">
					<h3 className="mb-3 text-[0.68rem] font-medium tracking-[0.18em] text-fg-dimmed uppercase">
						Recently played
					</h3>

					{isLoading ? (
						<TrackSkeletons />
					) : tracks && tracks.length > 0 ? (
						<ul className="grid grid-cols-2 gap-x-4 gap-y-5 sm:grid-cols-3 lg:grid-cols-5">
							{tracks.map((track) => (
								<li key={track.id}>
									<TrackCard track={track} />
								</li>
							))}
						</ul>
					) : (
						<EmptyState />
					)}
				</div>
			</div>
		</section>
	);
}

function TrackCard({ track }: { track: RecentlyPlayedTrack }) {
	return (
		<a
			href={track.songUrl}
			target="_blank"
			rel="noopener noreferrer"
			className="group block"
		>
			<div className="relative aspect-square overflow-hidden rounded-xl bg-surface ring-1 ring-line">
				{track.albumImage ? (
					<img
						src={track.albumImage}
						alt={`Album cover for ${track.albumName || track.songName}`}
						width={300}
						height={300}
						loading="lazy"
						className="size-full object-cover transition-transform duration-500 group-hover:scale-105"
					/>
				) : (
					<span className="grid size-full place-items-center bg-linear-to-br from-primary/30 via-secondary/20 to-primary/10 text-primary">
						<MusicIcon aria-hidden="true" className="size-8" />
					</span>
				)}
				<span className="absolute inset-0 bg-linear-to-t from-black/60 via-black/0 to-black/0 opacity-0 transition-opacity duration-300 group-hover:opacity-100 group-focus-visible:opacity-100" />
				<span className="absolute right-2 bottom-2 grid size-8 translate-y-1 place-items-center rounded-full bg-black/60 text-white opacity-0 backdrop-blur-sm transition-all duration-300 group-hover:translate-y-0 group-hover:opacity-100 group-focus-visible:translate-y-0 group-focus-visible:opacity-100">
					<MusicIcon aria-hidden="true" className="size-4" />
				</span>
			</div>
			<p className="mt-2.5 truncate text-sm font-medium text-fg-highlighted">
				{track.songName}
			</p>
			<p className="mt-0.5 truncate text-xs text-fg-muted">{track.artists}</p>
		</a>
	);
}

function TrackSkeletons() {
	return (
		<div
			role="status"
			className="grid grid-cols-2 gap-x-4 gap-y-5 sm:grid-cols-3 lg:grid-cols-5"
		>
			<span className="sr-only">Loading recently played tracks</span>
			{["one", "two", "three", "four", "five"].map((key) => (
				<div key={key} className="animate-pulse">
					<div className="aspect-square rounded-xl bg-line/70" />
					<div className="mt-2.5 h-3 w-3/4 rounded-sm bg-line/70" />
					<div className="mt-1.5 h-3 w-1/2 rounded-sm bg-line/50" />
				</div>
			))}
		</div>
	);
}

function EmptyState() {
	return (
		<div className="flex flex-col items-center gap-3 px-4 py-8 text-center">
			<span className="grid size-12 place-items-center rounded-full bg-linear-to-br from-primary/20 to-secondary/20 text-primary">
				<SpotifyIcon aria-hidden="true" className="size-6" />
			</span>
			<p className="text-sm font-medium text-fg-highlighted">
				Nothing spinning right now
			</p>
			<p className="max-w-sm text-xs text-fg-muted">
				Check back after the next listening session — or follow along on Spotify
				to see what I&apos;m playing.
			</p>
		</div>
	);
}
