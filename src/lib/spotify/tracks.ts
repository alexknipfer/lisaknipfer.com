import type { SpotifyRecentlyPlayedItem } from "#/types/spotify";

export interface RecentlyPlayedTrack {
	id: string;
	songName: string;
	artists: string;
	albumName: string;
	albumImage: string | undefined;
	songUrl: string;
	playedAt: string;
}

/**
 * Turns Spotify's recently-played payload into the compact list the UI needs.
 * Repeats of the same track are skipped so a song played on loop fills one slot.
 */
export function mapRecentlyPlayed(
	items: SpotifyRecentlyPlayedItem[],
	limit: number,
): RecentlyPlayedTrack[] {
	const seen = new Set<string>();
	const tracks: RecentlyPlayedTrack[] = [];

	for (const { track, played_at } of items) {
		if (!track?.id || !track.external_urls?.spotify || seen.has(track.id)) {
			continue;
		}

		seen.add(track.id);
		tracks.push({
			id: track.id,
			songName: track.name,
			artists:
				track.artists?.map((artist) => artist.name).join(", ") ||
				"Unknown artist",
			albumName: track.album?.name ?? "",
			albumImage: track.album?.images?.[0]?.url,
			songUrl: track.external_urls.spotify,
			playedAt: played_at,
		});

		if (tracks.length >= limit) break;
	}

	return tracks;
}
