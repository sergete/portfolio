import { createContext, useContext } from "react";

export type ConsoleTheme = "switch-dark" | "switch-light" | "snes-retro";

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

export type ThemeProviderState = {
  theme: ConsoleTheme;
  setTheme: (theme: ConsoleTheme) => void;
  cycleTheme: () => void;
  isRetro: boolean;
  soundEnabled: boolean;
  toggleSound: () => void;
};

export const ThemeProviderContext = createContext<ThemeProviderState>({
  theme: "switch-dark",
  setTheme: () => null,
  cycleTheme: () => null,
  isRetro: false,
  soundEnabled: true,
  toggleSound: () => null,
});

export const useTheme = () => useContext(ThemeProviderContext);
