import { execFile } from "node:child_process";
import { randomBytes } from "node:crypto";
import { createServer } from "node:http";

/**
 * One-time helper: authorizes the Spotify account and prints a fresh refresh
 * token for SPOTIFY_REFRESH_TOKEN.
 *
 *   1. Add the redirect URI below to your Spotify app (Dashboard → Settings).
 *   2. Run `pnpm spotify:auth` and approve access in the browser.
 *   3. Copy the printed token into .env and the Vercel project env vars.
 */
const REDIRECT_URI =
	process.env.SPOTIFY_REDIRECT_URI ?? "http://127.0.0.1:8888/callback";
const SCOPES = [
	"user-read-recently-played",
	"user-read-currently-playing",
];

for (const file of [".env", ".env.local"]) {
	try {
		process.loadEnvFile(file);
	} catch {
		// Optional file.
	}
}

const clientId = process.env.SPOTIFY_CLIENT_ID;
const clientSecret = process.env.SPOTIFY_CLIENT_SECRET;

if (!clientId || !clientSecret) {
	console.error(
		"Missing SPOTIFY_CLIENT_ID or SPOTIFY_CLIENT_SECRET. Add them to .env first.",
	);
	process.exit(1);
}

const state = randomBytes(16).toString("hex");
const authorizeUrl = new URL("https://accounts.spotify.com/authorize");
authorizeUrl.search = new URLSearchParams({
	response_type: "code",
	client_id: clientId,
	scope: SCOPES.join(" "),
	redirect_uri: REDIRECT_URI,
	state,
	show_dialog: "true",
}).toString();

const port = Number(new URL(REDIRECT_URI).port || 8888);

const server = createServer(async (request, response) => {
	const url = new URL(request.url ?? "/", REDIRECT_URI);

	if (url.pathname !== "/callback") {
		response.writeHead(404).end("Not found");
		return;
	}

	const error = url.searchParams.get("error");
	if (error) {
		response.writeHead(400, { "Content-Type": "text/plain" });
		response.end(`Spotify authorization failed: ${error}`);
		server.close();
		return;
	}

	if (url.searchParams.get("state") !== state) {
		response.writeHead(400, { "Content-Type": "text/plain" });
		response.end("State mismatch. Run the script again.");
		server.close();
		return;
	}

	const code = url.searchParams.get("code");
	if (!code) {
		response.writeHead(400, { "Content-Type": "text/plain" });
		response.end("Spotify did not return a code.");
		server.close();
		return;
	}

	try {
		const tokenResponse = await fetch(
			"https://accounts.spotify.com/api/token",
			{
				method: "POST",
				headers: {
					Authorization: `Basic ${Buffer.from(`${clientId}:${clientSecret}`).toString("base64")}`,
					"Content-Type": "application/x-www-form-urlencoded",
				},
				body: new URLSearchParams({
					grant_type: "authorization_code",
					code,
					redirect_uri: REDIRECT_URI,
				}),
			},
		);

		const data = await tokenResponse.json();

		if (!tokenResponse.ok || !data.refresh_token) {
			throw new Error(JSON.stringify(data));
		}

		response.writeHead(200, { "Content-Type": "text/plain" });
		response.end("Spotify connected. You can close this tab.");

		console.log("\nAdd this to .env (and your Vercel project):\n");
		console.log(`SPOTIFY_REFRESH_TOKEN=${data.refresh_token}\n`);
	} catch (tokenError) {
		response.writeHead(500, { "Content-Type": "text/plain" });
		response.end("Token exchange failed. Check the terminal.");
		console.error("Token exchange failed:", tokenError);
	} finally {
		server.close();
	}
});

server.listen(port, "127.0.0.1", () => {
	console.log(`Redirect URI in use: ${REDIRECT_URI}`);
	console.log(
		"Make sure that exact URI is listed in your Spotify app settings.\n",
	);
	console.log("Open this URL to authorize:\n");
	console.log(authorizeUrl.toString(), "\n");

	if (process.platform === "darwin") {
		execFile("open", [authorizeUrl.toString()]);
	}
});
