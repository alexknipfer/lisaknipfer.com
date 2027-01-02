import { describe, expect, it } from "vitest";

import { mapNowPlaying } from "#/lib/spotify/nowPlaying";
import type { SpotifyCurrentlyPlayingResponse } from "#/types/spotify";

function makeTrackResponse(
	overrides: Partial<SpotifyCurrentlyPlayingResponse> = {},
): SpotifyCurrentlyPlayingResponse {
	return {
		currently_playing_type: "track",
		is_playing: true,
		item: {
			id: "track-one",
			name: "First Song",
			artists: [{ name: "Test Artist" }, { name: "Guest Artist" }],
			album: {
				name: "First Song album",
				images: [
					{
						url: "https://images.example.com/track-one",
						width: 300,
						height: 300,
					},
				],
			},
			external_urls: {
				spotify: "https://open.spotify.com/track/track-one",
			},
		},
		...overrides,
	} as unknown as SpotifyCurrentlyPlayingResponse;
}

describe("mapNowPlaying", () => {
	it("maps the currently playing track", () => {
		expect(mapNowPlaying(makeTrackResponse())).toEqual({
			id: "track-one",
			songName: "First Song",
			artists: "Test Artist, Guest Artist",
			albumImage: "https://images.example.com/track-one",
			songUrl: "https://open.spotify.com/track/track-one",
			isPlaying: true,
		});
	});

	it("keeps a paused track with isPlaying false", () => {
		expect(
			mapNowPlaying(makeTrackResponse({ is_playing: false })),
		).toMatchObject({
			id: "track-one",
			isPlaying: false,
		});
	});

	it("maps podcast episodes using the show name and artwork", () => {
		const response = {
			currently_playing_type: "episode",
			is_playing: true,
			item: {
				id: "episode-one",
				name: "An episode",
				images: [],
				show: {
					name: "A show",
					images: [
						{ url: "https://images.example.com/show", width: 640, height: 640 },
					],
				},
				external_urls: {
					spotify: "https://open.spotify.com/episode/episode-one",
				},
			},
		} as unknown as SpotifyCurrentlyPlayingResponse;

		expect(mapNowPlaying(response)).toEqual({
			id: "episode-one",
			songName: "An episode",
			artists: "A show",
			albumImage: "https://images.example.com/show",
			songUrl: "https://open.spotify.com/episode/episode-one",
			isPlaying: true,
		});
	});

	it("returns null when Spotify reports no active playback", () => {
		expect(mapNowPlaying(null)).toBeNull();
		expect(
			mapNowPlaying({
				currently_playing_type: "unknown",
				is_playing: false,
				item: null,
			}),
		).toBeNull();
	});

	it("returns null for ads, local files, and malformed items", () => {
		expect(
			mapNowPlaying(makeTrackResponse({ currently_playing_type: "ad" })),
		).toBeNull();

		const localFile = makeTrackResponse({
			item: {
				...makeTrackResponse().item,
				external_urls: {},
			} as SpotifyCurrentlyPlayingResponse["item"],
		});
		expect(mapNowPlaying(localFile)).toBeNull();
	});
});
