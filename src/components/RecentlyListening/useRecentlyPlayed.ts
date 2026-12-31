import { queryOptions, useQuery } from "@tanstack/react-query";

import { getRecentlyPlayed } from "#/lib/spotify/spotify.functions";

export const recentlyPlayedQueryOptions = queryOptions({
	queryKey: ["spotify", "recently-played"],
	queryFn: () => getRecentlyPlayed(),
	// Fetch in the browser only so SSR doesn't wait on (or duplicate) Spotify.
	enabled: typeof window !== "undefined",
	staleTime: 60_000,
	refetchInterval: 120_000,
	retry: false,
});

export function useRecentlyPlayed() {
	const { data, isPending } = useQuery(recentlyPlayedQueryOptions);

	return { tracks: data ?? null, isLoading: isPending };
}
