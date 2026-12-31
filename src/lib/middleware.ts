import { createMiddleware } from "@tanstack/react-start";

import { createSpotifyApiClient } from "#/lib/spotify/spotify.server";

export const spotifyClientMiddleware = createMiddleware({
	type: "function",
}).server(async ({ next }) => {
	let spotifyClient: Awaited<ReturnType<typeof createSpotifyApiClient>> | null =
		null;

	try {
		spotifyClient = await createSpotifyApiClient();
	} catch (error) {
		// The site should still render if Spotify is down or not configured.
		console.error("Spotify client unavailable: ", error);
	}

	return next({ context: { spotifyClient } });
});
