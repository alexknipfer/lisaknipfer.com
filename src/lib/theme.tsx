import {
	createContext,
	useCallback,
	useContext,
	useEffect,
	useState,
} from "react";

export type Theme = "light" | "dark";

const STORAGE_KEY = "theme";
const SYSTEM_THEME_QUERY = "(prefers-color-scheme: dark)";

const THEME_COLORS: Record<Theme, string> = {
	light: "#fdf8fb",
	dark: "#120d1a",
};

export function resolveTheme(
	storedTheme: string | null,
	prefersDark: boolean,
): Theme {
	if (storedTheme === "light" || storedTheme === "dark") return storedTheme;
	return prefersDark ? "dark" : "light";
}

export const THEME_INIT_SCRIPT = `(function(){var t=null;try{t=localStorage.getItem('${STORAGE_KEY}')}catch(e){}var p=false;try{p=window.matchMedia('${SYSTEM_THEME_QUERY}').matches}catch(e){}var r=t==='light'||t==='dark'?t:(p?'dark':'light');var d=document.documentElement;d.classList.remove('light','dark');d.classList.add(r);d.style.colorScheme=r;var m=document.querySelector('meta[name="theme-color"]');if(m)m.setAttribute('content',r==='dark'?'${THEME_COLORS.dark}':'${THEME_COLORS.light}');})();`;

function readStoredTheme(): string | null {
	try {
		return window.localStorage.getItem(STORAGE_KEY);
	} catch {
		return null;
	}
}

function apply(theme: Theme) {
	const root = document.documentElement;
	root.classList.remove("light", "dark");
	root.classList.add(theme);
	root.style.colorScheme = theme;

	// iOS Safari tints its browser chrome from this; keep it in sync with the
	// selected theme.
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
	const [theme, setThemeState] = useState<Theme>("dark");

	useEffect(() => {
		const mediaQuery = window.matchMedia(SYSTEM_THEME_QUERY);

		const syncTheme = () => {
			const next = resolveTheme(readStoredTheme(), mediaQuery.matches);
			apply(next);
			setThemeState(next);
		};

		syncTheme();
		mediaQuery.addEventListener("change", syncTheme);
		return () => mediaQuery.removeEventListener("change", syncTheme);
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
