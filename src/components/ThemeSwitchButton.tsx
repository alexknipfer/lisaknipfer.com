import { useHydrated } from "@tanstack/react-router";

import MoonIcon from "#/assets/icons/moon.svg?react";
import SunIcon from "#/assets/icons/sun.svg?react";
import { useTheme } from "#/lib/theme";

export function ThemeSwitchButton() {
	const { setTheme, theme } = useTheme();
	const isHydrated = useHydrated();

	const isDarkTheme = theme === "dark";
	const Icon = isDarkTheme ? SunIcon : MoonIcon;

	return (
		<button
			type="button"
			aria-label={isDarkTheme ? "Switch to light mode" : "Switch to dark mode"}
			onClick={() => setTheme(isDarkTheme ? "light" : "dark")}
			className="rounded-full p-1.5 text-fg transition-colors hover:bg-surface-elevated hover:text-fg-highlighted focus-visible:bg-surface-elevated focus-visible:outline-hidden"
		>
			{isHydrated ? (
				<Icon className="size-4" />
			) : (
				<span className="block size-4" />
			)}
		</button>
	);
}
