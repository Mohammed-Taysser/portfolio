import React, {
	useCallback,
	useContext,
	useEffect,
	useMemo,
	useState,
} from 'react';

const defaultValue: ThemeContextType = {
	theme: 'light',
	setTheme: (theme: ThemeLabel) => console.log(theme),
	toggleTheme: () => console.log(),
};

const ThemeContext = React.createContext(defaultValue);

function ThemeProvider(props: { children: React.ReactNode }) {
	// index.html sets the class before the first paint, from the saved choice or the system.
	const [theme, setTheme] = useState<ThemeLabel>(() =>
		document.body.classList.contains('dark') ? 'dark' : 'light'
	);

	useEffect(() => {
		document.body.classList.toggle('dark', theme === 'dark');
	}, [theme]);

	const toggleTheme = useCallback(() => {
		const next = theme === 'light' ? 'dark' : 'light';
		setTheme(next);
		try {
			localStorage.setItem('theme', next);
		} catch {
			// Storage can be blocked by the browser.
		}
	}, [theme]);

	const value = useMemo(
		() => ({ theme, setTheme, toggleTheme }),
		[theme, toggleTheme]
	);

	return (
		<ThemeContext.Provider value={value}>
			{props.children}
		</ThemeContext.Provider>
	);
}

const UseThemeContext = () => {
	return useContext(ThemeContext);
};

export { ThemeProvider, UseThemeContext };
