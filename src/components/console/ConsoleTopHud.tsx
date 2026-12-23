import { useEffect, useState } from "react";
import {
  Volume2,
  VolumeX,
  Maximize2,
  Minimize2,
  Wifi,
  BatteryCharging,
  Gamepad2,
} from "lucide-react";
import { CONSOLE_THEMES, useTheme } from "@/hooks/useTheme";
import { info } from "@/data/info";

interface ConsoleTopHudProps {
  tvMode: boolean;
  onGoHome: () => void;
  onCycleTheme: () => void;
  onToggleTvMode: () => void;
}

export function ConsoleTopHud({
  tvMode,
  onGoHome,
  onCycleTheme,
  onToggleTvMode,
}: ConsoleTopHudProps) {
  const { theme, soundEnabled, toggleSound } = useTheme();
  const [clock, setClock] = useState("");

  const currentThemeMeta =
    CONSOLE_THEMES.find((t) => t.id === theme) ?? CONSOLE_THEMES[0];

  useEffect(() => {
    const updateClock = () => {
      setClock(
        new Date().toLocaleTimeString([], {
          hour: "2-digit",
          minute: "2-digit",
        })
      );
    };
    updateClock();
    const interval = setInterval(updateClock, 30000);
    return () => clearInterval(interval);
  }, []);

  return (
    <header
      className="no-print shrink-0 px-3 sm:px-5 py-2.5 border-b flex items-center justify-between gap-2 z-20"
      style={{
        backgroundColor:
          "color-mix(in srgb, var(--console-screen) 92%, var(--console-card))",
      }}
    >
      <button
        type="button"
        onClick={onGoHome}
        className="flex items-center gap-2.5 group cursor-pointer text-left min-w-0"
      >
        <div className="w-9 h-9 rounded-full overflow-hidden border-2 border-[var(--console-accent)] bg-[var(--console-card)] shrink-0">
          <img
            src="/avatares/avatar_job2.webp"
            alt={info.name}
            className="w-full h-full object-cover object-top scale-110"
          />
        </div>
        <div className="leading-tight truncate">
          <p className="font-display font-bold text-xs sm:text-sm tracking-tight truncate group-hover:text-[var(--console-accent)] transition-colors">
            {info.name}
          </p>
          <p className="font-mono text-[10px] text-[var(--console-muted)] flex items-center gap-1.5">
            <span className="inline-block w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
            ONLINE · MADRID
          </p>
        </div>
      </button>

      <div className="flex items-center gap-1.5 sm:gap-2 shrink-0">
        <button
          type="button"
          onClick={onCycleTheme}
          title="Switch console skin (T)"
          className="flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg text-[11px] font-mono font-semibold border bg-[var(--console-card)] hover:border-[var(--console-accent)] active:scale-95 transition-all cursor-pointer"
        >
          <Gamepad2 className="w-3.5 h-3.5 text-[var(--console-accent)]" />
          <span className="hidden sm:inline">{currentThemeMeta.label}</span>
          <span className="sm:hidden">{currentThemeMeta.shortLabel}</span>
        </button>

        <button
          type="button"
          onClick={toggleSound}
          title={soundEnabled ? "Mute SFX" : "Enable retro SFX"}
          className="p-1.5 rounded-lg border bg-[var(--console-card)] hover:border-[var(--console-accent)] transition-colors cursor-pointer"
          aria-label="Toggle Sound Effects"
        >
          {soundEnabled ? (
            <Volume2 className="w-3.5 h-3.5 text-[var(--console-accent)]" />
          ) : (
            <VolumeX className="w-3.5 h-3.5 text-[var(--console-muted)]" />
          )}
        </button>

        <button
          type="button"
          onClick={onToggleTvMode}
          title={
            tvMode
              ? "Contract & attach controllers (F)"
              : "Expand screen & detach controllers (F)"
          }
          className="hidden md:flex p-1.5 rounded-lg border bg-[var(--console-card)] hover:border-[var(--console-accent)] transition-colors cursor-pointer"
          aria-label="Toggle Fullscreen Console Mode"
        >
          {tvMode ? (
            <Minimize2 className="w-3.5 h-3.5 text-[var(--console-accent)]" />
          ) : (
            <Maximize2 className="w-3.5 h-3.5 text-[var(--console-muted)]" />
          )}
        </button>

        <div className="hidden md:flex items-center gap-2 pl-2 ml-1 border-l font-mono text-[11px] text-[var(--console-muted)]">
          <span>{clock || "12:00"}</span>
          <Wifi className="w-3.5 h-3.5" />
          <BatteryCharging className="w-4 h-4 text-emerald-400" />
        </div>
      </div>
    </header>
  );
}
