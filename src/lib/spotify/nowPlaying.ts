import type {
	SpotifyCurrentlyPlayingResponse,
	SpotifyEpisode,
	SpotifyTrack,
} from "#/types/spotify";

export interface NowPlaying {
	id: string;
	songName: string;
	artists: string;
	albumImage: string | undefined;
	songUrl: string;
	isPlaying: boolean;
}

function isEpisode(
	item: SpotifyTrack | SpotifyEpisode,
): item is SpotifyEpisode {
	return "show" in item;
}

/**
 * Turns Spotify's currently-playing payload into the compact card the UI needs.
 * Returns null when nothing is playing, the item is an ad/unknown type, or the
 * item has no Spotify URL (such as a local file).
 */
export function mapNowPlaying(
	response: SpotifyCurrentlyPlayingResponse | null,
): NowPlaying | null {
	if (
		!response ||
		(response.currently_playing_type !== "track" &&
			response.currently_playing_type !== "episode")
	) {
		return null;
	}

	const { item } = response;
	if (!item?.id || !item.external_urls?.spotify) return null;

	let albumImage: string | undefined;
	let artists: string;

	if (isEpisode(item)) {
		albumImage = item.images?.[0]?.url ?? item.show?.images?.[0]?.url;
		artists = item.show?.name ?? "Unknown artist";
	} else {
		albumImage = item.album?.images?.[0]?.url;
		artists =
			item.artists
				?.map((artist) => artist.name)
				.filter(Boolean)
				.join(", ") || "Unknown artist";
	}

	return {
		id: item.id,
		songName: item.name,
		artists,
		albumImage,
		songUrl: item.external_urls.spotify,
		isPlaying: response.is_playing,
	};
}
