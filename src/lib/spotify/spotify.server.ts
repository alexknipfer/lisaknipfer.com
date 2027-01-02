import { mapNowPlaying, type NowPlaying } from "#/lib/spotify/nowPlaying";
import {
	mapRecentlyPlayed,
	type RecentlyPlayedTrack,
} from "#/lib/spotify/tracks";
import { SpotifyAuth } from "#/lib/spotify-auth.server";
import type {
	SpotifyCurrentlyPlayingResponse,
	SpotifyRecentlyPlayedResponse,
} from "#/types/spotify";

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

	async function getNowPlaying(): Promise<NowPlaying | null> {
		const response = await spotifyFetch(
			"me/player/currently-playing?additional_types=track,episode",
		);

		if (response.status === 204) return null;

		if (!response.ok) {
			console.error(
				"CURRENTLY PLAYING ERROR RESPONSE: ",
				await response.text(),
			);
			throw new Error("Unable to fetch the currently playing item.");
		}

		const data = (await response.json()) as SpotifyCurrentlyPlayingResponse;

		return mapNowPlaying(data);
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
		getNowPlaying,
		getRecentlyPlayed,
	};
}
