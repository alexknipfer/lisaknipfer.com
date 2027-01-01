import {
	mapRecentlyPlayed,
	type RecentlyPlayedTrack,
} from "#/lib/spotify/tracks";
import { SpotifyAuth } from "#/lib/spotify-auth.server";
import type { SpotifyRecentlyPlayedResponse } from "#/types/spotify";

const SPOTIFY_API = "https://api.spotify.com/v1";
const FETCH_LIMIT = 20;
const TRACK_COUNT = 5;

export type SpotifyApiClient = Awaited<
	ReturnType<typeof createSpotifyApiClient>
>;

export async function createSpotifyApiClient() {
	const { access_token } = await SpotifyAuth.getAccessToken();

	function spotifyFetch(path: string) {
		return fetch(`${SPOTIFY_API}/${path}`, {
			headers: { Authorization: `Bearer ${access_token}` },
		});
	}

	async function getRecentlyPlayed(): Promise<RecentlyPlayedTrack[]> {
		const response = await spotifyFetch(
			`me/player/recently-played?limit=${FETCH_LIMIT}`,
		);

		if (!response.ok) {
			console.error("RECENTLY PLAYED ERROR RESPONSE: ", await response.text());
			throw new Error("Unable to fetch recently played tracks.");
		}

		const { items } = (await response.json()) as SpotifyRecentlyPlayedResponse;

		return mapRecentlyPlayed(items, TRACK_COUNT);
	}

	return {
		getRecentlyPlayed,
	};
}
