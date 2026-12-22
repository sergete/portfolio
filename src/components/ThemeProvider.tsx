import { createContext, useContext, useEffect, useState } from "react";

export type ConsoleTheme =
  | "switch-dark"
  | "switch-light"
  | "snes-retro";

export const CONSOLE_THEMES: {
  id: ConsoleTheme;
  label: string;
  shortLabel: string;
  isRetro: boolean;
}[] = [
  { id: "switch-dark", label: "Switch Dark", shortLabel: "SW-D", isRetro: false },
  { id: "switch-light", label: "Switch Light", shortLabel: "SW-L", isRetro: false },
  { id: "snes-retro", label: "SNES Retro", shortLabel: "SNES", isRetro: true },
];

type ThemeProviderProps = {
  children: React.ReactNode;
  defaultTheme?: ConsoleTheme;
  storageKey?: string;
};

type ThemeProviderState = {
  theme: ConsoleTheme;
  setTheme: (theme: ConsoleTheme) => void;
  cycleTheme: () => void;
  isRetro: boolean;
  soundEnabled: boolean;
  toggleSound: () => void;
};

const ThemeProviderContext = createContext<ThemeProviderState>({
  theme: "switch-dark",
  setTheme: () => null,
  cycleTheme: () => null,
  isRetro: false,
  soundEnabled: false,
  toggleSound: () => null,
});

export function ThemeProvider({
  children,
  defaultTheme = "switch-dark",
  storageKey = "sergio-console-theme",
}: ThemeProviderProps) {
  const [theme, setThemeState] = useState<ConsoleTheme>(() => {
    const saved = localStorage.getItem(storageKey) as ConsoleTheme | null;
    if (saved && CONSOLE_THEMES.some((t) => t.id === saved)) {
      return saved;
    }
    return defaultTheme;
  });

  const [soundEnabled, setSoundEnabled] = useState<boolean>(true);

  useEffect(() => {
    const root = window.document.documentElement;
    root.setAttribute("data-console-theme", theme);
    if (theme === "switch-dark") {
      root.classList.add("dark");
    } else {
      root.classList.remove("dark");
    }
  }, [theme]);

  const setTheme = (next: ConsoleTheme) => {
    localStorage.setItem(storageKey, next);
    setThemeState(next);
  };

  const cycleTheme = () => {
    const idx = CONSOLE_THEMES.findIndex((t) => t.id === theme);
    const next = CONSOLE_THEMES[(idx + 1) % CONSOLE_THEMES.length].id;
    setTheme(next);
  };

  const toggleSound = () => setSoundEnabled((prev) => !prev);
  const isRetro = theme === "snes-retro";

  return (
    <ThemeProviderContext.Provider
      value={{
        theme,
        setTheme,
        cycleTheme,
        isRetro,
        soundEnabled,
        toggleSound,
      }}
    >
      {children}
    </ThemeProviderContext.Provider>
  );
}

export const useTheme = () => useContext(ThemeProviderContext);
