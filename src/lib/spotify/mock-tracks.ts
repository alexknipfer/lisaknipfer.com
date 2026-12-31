import type { RecentlyPlayedTrack } from "#/lib/spotify/tracks";

/**
 * Mock listening history for local development (`SPOTIFY_MOCK=true`) and tests.
 * Cover art points at Spotify's public image CDN.
 */
export const MOCK_RECENTLY_PLAYED: RecentlyPlayedTrack[] = [
	{
		id: "0WbMK4wrZ1wFSty9F7FCgu",
		songName: "Good Luck, Babe!",
		artists: "Chappell Roan",
		albumName: "Good Luck, Babe!",
		albumImage:
			"https://i.scdn.co/image/ab67616d0000b27391b4bc7c88d91a42e0f3a8b7",
		songUrl: "https://open.spotify.com/track/0WbMK4wrZ1wFSty9F7FCgu",
		playedAt: "2026-12-31T14:02:00.000Z",
	},
	{
		id: "2OzhQlSqBEmt7hmkYxfT6m",
		songName: "Fortnight (feat. Post Malone)",
		artists: "Taylor Swift, Post Malone",
		albumName: "THE TORTURED POETS DEPARTMENT",
		albumImage:
			"https://i.scdn.co/image/ab67616d0000b2735076e4160d018e378f488c33",
		songUrl: "https://open.spotify.com/track/2OzhQlSqBEmt7hmkYxfT6m",
		playedAt: "2026-12-31T13:48:00.000Z",
	},
	{
		id: "6dOtVTDdiauQNBQEDOtlAB",
		songName: "BIRDS OF A FEATHER",
		artists: "Billie Eilish",
		albumName: "HIT ME HARD AND SOFT",
		albumImage:
			"https://i.scdn.co/image/ab67616d0000b27371d62ea7ea8a5be92d3c1f62",
		songUrl: "https://open.spotify.com/track/6dOtVTDdiauQNBQEDOtlAB",
		playedAt: "2026-12-31T13:31:00.000Z",
	},
	{
		id: "1vLqigPHwiFnXsfrLMehV1",
		songName: "Espresso",
		artists: "Sabrina Carpenter",
		albumName: "Please Please Please",
		albumImage:
			"https://i.scdn.co/image/ab67616d0000b273255ec9ddd8af81fd9aba2ced",
		songUrl: "https://open.spotify.com/track/1vLqigPHwiFnXsfrLMehV1",
		playedAt: "2026-12-31T13:12:00.000Z",
	},
	{
		id: "4IadxL6BUymXlh8RCJJu7T",
		songName: "Too Sweet",
		artists: "Hozier",
		albumName: "Unheard",
		albumImage:
			"https://i.scdn.co/image/ab67616d0000b273a863515e13cd344fe03c9d47",
		songUrl: "https://open.spotify.com/track/4IadxL6BUymXlh8RCJJu7T",
		playedAt: "2026-12-31T12:54:00.000Z",
	},
];
