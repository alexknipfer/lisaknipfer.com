import { createServerFn } from "@tanstack/react-start";

import { spotifyClientMiddleware } from "#/lib/middleware";
import type { RecentlyPlayedTrack } from "#/lib/spotify/tracks";

export const getRecentlyPlayed = createServerFn({ method: "GET" })
	.middleware([spotifyClientMiddleware])
	.handler(async ({ context }): Promise<RecentlyPlayedTrack[] | null> => {
		if (!context.spotifyClient) return null;

		try {
			return await context.spotifyClient.getRecentlyPlayed();
		} catch (error) {
			console.error("Unable to load recently played tracks: ", error);
			return null;
		}
	});
