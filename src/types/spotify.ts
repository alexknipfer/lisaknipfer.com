export interface SpotifyTokenResponse {
	access_token: string;
	token_type: string;
	expires_in: number;
	refresh_token: string;
	scope: string;
}

export interface SpotifyRecentlyPlayedResponse {
	items: SpotifyRecentlyPlayedItem[];
	next: string | null;
	cursors: SpotifyCursors;
	limit: number;
	href: string;
}

export interface SpotifyRecentlyPlayedItem {
	track: SpotifyTrack | null;
	played_at: string;
	context: SpotifyContext | null;
}

export interface SpotifyCurrentlyPlayingResponse {
	currently_playing_type: string;
	is_playing: boolean;
	item: SpotifyTrack | SpotifyEpisode | null;
}

export interface SpotifyEpisode {
	external_urls?: SpotifyExternalUrls;
	id: string;
	images?: SpotifyImage[];
	name: string;
	show?: SpotifyShow;
}

export interface SpotifyShow {
	images?: SpotifyImage[];
	name: string;
}

export interface SpotifyCursors {
	after: string;
	before: string;
}

export interface SpotifyContext {
	external_urls: SpotifyExternalUrls;
	href: string;
	type: string;
	uri: string;
}

export interface SpotifyExternalUrls {
	spotify: string;
}

export interface SpotifyTrack {
	album?: SpotifyAlbum;
	artists?: SpotifyArtist[];
	duration_ms: number;
	explicit: boolean;
	external_urls?: SpotifyExternalUrls;
	href: string;
	id: string;
	name: string;
	preview_url: string | null;
	track_number: number;
	type: string;
	uri: string;
}

export interface SpotifyAlbum {
	album_type: string;
	artists: SpotifyArtist[];
	external_urls: SpotifyExternalUrls;
	href: string;
	id: string;
	images: SpotifyImage[];
	name: string;
	release_date: string;
	release_date_precision: string;
	total_tracks: number;
	type: string;
	uri: string;
}

export interface SpotifyArtist {
	external_urls: SpotifyExternalUrls;
	href: string;
	id: string;
	name: string;
	type: string;
	uri: string;
}

export interface SpotifyImage {
	height: number;
	url: string;
	width: number;
}
