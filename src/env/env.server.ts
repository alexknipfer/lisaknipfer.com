import { createEnv } from "@t3-oss/env-core";
import { z } from "zod";

// `pnpm dev` gets these from Vite, but a local `pnpm start` does not. Loading
// the files here keeps both paths consistent; on Vercel they don't exist and
// platform env vars are already set. No-op when the files are missing.
for (const file of [".env", ".env.local"]) {
	try {
		process.loadEnvFile(file);
	} catch {}
}

export const env = createEnv({
	server: {
		SPOTIFY_CLIENT_ID: z.string().min(1).optional(),
		SPOTIFY_CLIENT_SECRET: z.string().min(1).optional(),
		SPOTIFY_REFRESH_TOKEN: z.string().min(1).optional(),
		// Render sample tracks instead of calling Spotify (handy for local design work).
		SPOTIFY_MOCK: z.stringbool().optional().default(false),
	},
	runtimeEnv: process.env,
	emptyStringAsUndefined: true,
});
