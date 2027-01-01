import { runInNewContext } from "node:vm";
import { describe, expect, it } from "vitest";

import { resolveTheme, THEME_INIT_SCRIPT } from "#/lib/theme";

function runThemeInitScript({
	storedTheme,
	prefersDark,
}: {
	storedTheme: string | null;
	prefersDark: boolean;
}) {
	const classes = new Set<string>();
	const root = {
		classList: {
			add: (name: string) => classes.add(name),
			remove: (...names: string[]) => {
				for (const name of names) classes.delete(name);
			},
		},
		style: { colorScheme: "" },
	};
	let themeColor = "";

	runInNewContext(THEME_INIT_SCRIPT, {
		localStorage: { getItem: () => storedTheme },
		window: { matchMedia: () => ({ matches: prefersDark }) },
		document: {
			documentElement: root,
			querySelector: () => ({
				setAttribute: (name: string, value: string) => {
					if (name === "content") themeColor = value;
				},
			}),
		},
	});

	return {
		theme: classes.has("dark") ? "dark" : classes.has("light") ? "light" : null,
		colorScheme: root.style.colorScheme,
		themeColor,
	};
}

describe("resolveTheme", () => {
	it("uses the dark system preference when nothing is stored", () => {
		expect(resolveTheme(null, true)).toBe("dark");
	});

	it("uses the light system preference when nothing is stored", () => {
		expect(resolveTheme(null, false)).toBe("light");
	});

	it("keeps a stored manual override regardless of the system preference", () => {
		expect(resolveTheme("light", true)).toBe("light");
		expect(resolveTheme("dark", false)).toBe("dark");
	});

	it("ignores invalid stored values", () => {
		expect(resolveTheme("sepia", false)).toBe("light");
		expect(resolveTheme("sepia", true)).toBe("dark");
	});
});

describe("THEME_INIT_SCRIPT", () => {
	it("applies the system theme before hydration", () => {
		expect(
			runThemeInitScript({ storedTheme: null, prefersDark: true }),
		).toEqual({
			theme: "dark",
			colorScheme: "dark",
			themeColor: "#120d1a",
		});
		expect(
			runThemeInitScript({ storedTheme: null, prefersDark: false }),
		).toEqual({
			theme: "light",
			colorScheme: "light",
			themeColor: "#fdf8fb",
		});
	});

	it("applies a stored manual override over the system theme", () => {
		expect(
			runThemeInitScript({ storedTheme: "light", prefersDark: true }),
		).toEqual({
			theme: "light",
			colorScheme: "light",
			themeColor: "#fdf8fb",
		});
		expect(
			runThemeInitScript({ storedTheme: "dark", prefersDark: false }),
		).toEqual({
			theme: "dark",
			colorScheme: "dark",
			themeColor: "#120d1a",
		});
	});
});
