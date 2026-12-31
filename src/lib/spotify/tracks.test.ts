import { describe, expect, it } from "vitest";

import { mapRecentlyPlayed } from "#/lib/spotify/tracks";
import type { SpotifyRecentlyPlayedItem } from "#/types/spotify";

function makeItem(id: string, name: string, playedAt: string) {
	return {
		played_at: playedAt,
		context: null,
		track: {
			id,
			name,
			artists: [{ name: "Test Artist" }],
			album: {
				name: `${name} album`,
				images: [
					{ url: `https://images.example.com/${id}`, width: 300, height: 300 },
				],
			},
			external_urls: { spotify: `https://open.spotify.com/track/${id}` },
		},
	} as unknown as SpotifyRecentlyPlayedItem;
}

describe("mapRecentlyPlayed", () => {
	it("maps Spotify tracks to the compact shape", () => {
		const [track] = mapRecentlyPlayed(
			[makeItem("one", "First Song", "2026-12-31T12:00:00.000Z")],
			5,
		);

		expect(track).toEqual({
			id: "one",
			songName: "First Song",
			artists: "Test Artist",
			albumName: "First Song album",
			albumImage: "https://images.example.com/one",
			songUrl: "https://open.spotify.com/track/one",
			playedAt: "2026-12-31T12:00:00.000Z",
		});
	});

	it("skips repeated tracks while keeping play order", () => {
		const tracks = mapRecentlyPlayed(
			[
				makeItem("one", "First Song", "2026-12-31T12:00:00.000Z"),
				makeItem("one", "First Song", "2026-12-31T11:55:00.000Z"),
				makeItem("two", "Second Song", "2026-12-31T11:50:00.000Z"),
			],
			5,
		);

		expect(tracks.map((track) => track.id)).toEqual(["one", "two"]);
	});

	it("stops at the requested limit", () => {
		const items = Array.from({ length: 10 }, (_, index) =>
			makeItem(`${index}`, `Song ${index}`, "2026-12-31T12:00:00.000Z"),
		);

		expect(mapRecentlyPlayed(items, 3)).toHaveLength(3);
	});

	it("returns an empty list when Spotify has no history", () => {
		expect(mapRecentlyPlayed([], 5)).toEqual([]);
	});

	it("keeps podcast episodes and skips local files without a Spotify URL", () => {
		const podcast = {
			played_at: "2026-12-31T12:00:00.000Z",
			context: null,
			track: {
				id: "episode",
				name: "An episode",
				show: { name: "A show" },
				external_urls: { spotify: "https://open.spotify.com/episode/episode" },
			},
		} as unknown as SpotifyRecentlyPlayedItem;
		const localFile = {
			played_at: "2026-12-31T11:55:00.000Z",
			context: null,
			track: {
				id: "local",
				name: "A local file",
				external_urls: {},
			},
		} as unknown as SpotifyRecentlyPlayedItem;

		const tracks = mapRecentlyPlayed([podcast, localFile], 5);

		expect(tracks).toHaveLength(1);
		expect(tracks[0]).toMatchObject({
			id: "episode",
			artists: "Unknown artist",
			albumName: "",
		});
	});
});
