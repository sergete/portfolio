import { useEffect, useState } from "react";
import {
  CONSOLE_THEMES,
  ThemeProviderContext,
  type ConsoleTheme,
} from "@/hooks/useTheme";

type ThemeProviderProps = {
  children: React.ReactNode;
  defaultTheme?: ConsoleTheme;
  storageKey?: string;
};

function readSavedTheme(storageKey: string, fallback: ConsoleTheme): ConsoleTheme {
  try {
    const saved = localStorage.getItem(storageKey) as ConsoleTheme | null;
    if (saved && CONSOLE_THEMES.some((t) => t.id === saved)) {
      return saved;
    }
  } catch {
    // Ignore storage access errors in restricted/private contexts
  }
  return fallback;
}

export function ThemeProvider({
  children,
  defaultTheme = "switch-dark",
  storageKey = "sergio-console-theme",
}: ThemeProviderProps) {
  const [theme, setThemeState] = useState<ConsoleTheme>(() =>
    readSavedTheme(storageKey, defaultTheme)
  );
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
    try {
      localStorage.setItem(storageKey, next);
    } catch {
      // Ignore storage write errors
    }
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
