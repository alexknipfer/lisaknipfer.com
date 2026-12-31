import tailwindcss from "@tailwindcss/vite";
import { devtools } from "@tanstack/devtools-vite";
import { tanstackStart } from "@tanstack/react-start/plugin/vite";
import viteReact from "@vitejs/plugin-react";
import { nitro } from "nitro/vite";
import { defineConfig, loadEnv } from "vite";
import svgr from "vite-plugin-svgr";

const config = defineConfig(({ mode }) => {
	// Vite only exposes VITE_-prefixed vars to import.meta.env. Server code reads
	// process.env, so mirror the loaded .env files into it for dev and build.
	const loadedEnv = loadEnv(mode, process.cwd(), "");
	for (const [key, value] of Object.entries(loadedEnv)) {
		if (process.env[key] === undefined) process.env[key] = value;
	}

	return {
		resolve: { tsconfigPaths: true },
		server: { host: "127.0.0.1", port: 3000 },
		preview: { host: "127.0.0.1" },
		plugins: [
			devtools(),
			nitro(),
			tailwindcss(),
			svgr(),
			tanstackStart(),
			viteReact(),
		],
	};
});

export default config;
