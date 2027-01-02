import { queryOptions, useQuery } from "@tanstack/react-query";

import { getNowPlaying } from "#/lib/spotify/spotify.functions";

export const nowPlayingQueryOptions = queryOptions({
	queryKey: ["spotify", "now-playing"],
	queryFn: () => getNowPlaying(),
	// Fetch in the browser only so SSR doesn't wait on (or duplicate) Spotify.
	enabled: typeof window !== "undefined",
	staleTime: 30_000,
	refetchInterval: 60_000,
	retry: false,
});

export function useNowPlaying() {
	const { data, isPending } = useQuery(nowPlayingQueryOptions);

	return { nowPlaying: data ?? null, isLoading: isPending };
}
