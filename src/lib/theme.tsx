import {
	createContext,
	useCallback,
	useContext,
	useEffect,
	useState,
} from "react";

export type Theme = "light" | "dark";

const STORAGE_KEY = "theme";
const DEFAULT_THEME: Theme = "dark";

export const THEME_INIT_SCRIPT = `(function(){try{var t=localStorage.getItem('${STORAGE_KEY}');var d=document.documentElement;var r=t==='light'?'light':'${DEFAULT_THEME}';d.classList.remove('light','dark');d.classList.add(r);d.style.colorScheme=r;}catch(e){}})();`;

function readStoredTheme(): Theme {
	try {
		const stored = window.localStorage.getItem(STORAGE_KEY);
		if (stored === "light" || stored === "dark") return stored;
	} catch {}
	return DEFAULT_THEME;
}

const THEME_COLORS: Record<Theme, string> = {
	light: "#fdf8fb",
	dark: "#120d1a",
};

function apply(theme: Theme) {
	const root = document.documentElement;
	root.classList.remove("light", "dark");
	root.classList.add(theme);
	root.style.colorScheme = theme;

	// iOS Safari tints its browser chrome from this; keep it in sync with the
	// selected theme instead of leaving the dark default in place.
	document
		.querySelector('meta[name="theme-color"]')
		?.setAttribute("content", THEME_COLORS[theme]);
}

interface ThemeContextValue {
	theme: Theme;
	setTheme: (theme: Theme) => void;
}

const ThemeContext = createContext<ThemeContextValue | null>(null);

export function ThemeProvider({ children }: { children: React.ReactNode }) {
	const [theme, setThemeState] = useState<Theme>(DEFAULT_THEME);

	useEffect(() => {
		const initial = readStoredTheme();
		apply(initial);
		setThemeState(initial);
	}, []);

	const setTheme = useCallback((next: Theme) => {
		try {
			window.localStorage.setItem(STORAGE_KEY, next);
		} catch {}
		apply(next);
		setThemeState(next);
	}, []);

	return (
		<ThemeContext.Provider value={{ theme, setTheme }}>
			{children}
		</ThemeContext.Provider>
	);
}

export function useTheme() {
	const context = useContext(ThemeContext);
	if (!context) throw new Error("useTheme must be used within ThemeProvider");
	return context;
}
