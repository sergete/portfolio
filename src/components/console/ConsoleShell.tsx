import { useEffect, useRef, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  User,
  Briefcase,
  Cpu,
  GraduationCap,
  Globe,
  Send,
  Volume2,
  VolumeX,
  Maximize2,
  Minimize2,
  Wifi,
  BatteryCharging,
  Sparkles,
  Gamepad2,
  ChevronLeft,
  ChevronRight,
} from "lucide-react";
import { useTheme, CONSOLE_THEMES } from "@/components/ThemeProvider";
import { playConsoleSound } from "@/lib/consoleAudio";
import { useKonamiCode } from "@/hooks/useKonamiCode";
import { info } from "@/data/info";

export type SectionId =
  | "home"
  | "experience"
  | "skills"
  | "academy"
  | "languages"
  | "contact";

export const CARTRIDGES: {
  id: SectionId;
  label: string;
  shortLabel: string;
  code: string;
  accentColor: string;
  icon: typeof User;
}[] = [
  {
    id: "home",
    label: "Profile",
    shortLabel: "Home",
    code: "01",
    accentColor: "#0AB9E6",
    icon: User,
  },
  {
    id: "experience",
    label: "Experience",
    shortLabel: "Exp",
    code: "02",
    accentColor: "#FF3C28",
    icon: Briefcase,
  },
  {
    id: "skills",
    label: "Tech Stack",
    shortLabel: "Skills",
    code: "03",
    accentColor: "#22C55E",
    icon: Cpu,
  },
  {
    id: "academy",
    label: "Edu & Certs",
    shortLabel: "Edu",
    code: "04",
    accentColor: "#EAB308",
    icon: GraduationCap,
  },
  {
    id: "languages",
    label: "Languages",
    shortLabel: "Lang",
    code: "05",
    accentColor: "#A855F7",
    icon: Globe,
  },
  {
    id: "contact",
    label: "Contact",
    shortLabel: "Co-Op",
    code: "06",
    accentColor: "#00E5D4",
    icon: Send,
  },
];

interface ConsoleShellProps {
  activeSection: SectionId;
  onSelectSection: (id: SectionId) => void;
  tvMode: boolean;
  onToggleTvMode: () => void;
  children: React.ReactNode;
}

export function ConsoleShell({
  activeSection,
  onSelectSection,
  tvMode,
  onToggleTvMode,
  children,
}: ConsoleShellProps) {
  const { theme, cycleTheme, isRetro, soundEnabled, toggleSound } = useTheme();
  const [clock, setClock] = useState("");
  const [achievementOpen, setAchievementOpen] = useState(false);
  const [navOverflow, setNavOverflow] = useState({ left: false, right: false });

  const screenScrollRef = useRef<HTMLDivElement>(null);
  const navScrollRef = useRef<HTMLDivElement>(null);
  const activeCartridgeRef = useRef<HTMLButtonElement>(null);

  const currentIndex = CARTRIDGES.findIndex((c) => c.id === activeSection);
  const currentThemeMeta =
    CONSOLE_THEMES.find((t) => t.id === theme) ?? CONSOLE_THEMES[0];

  const { pushInput } = useKonamiCode(() => {
    setAchievementOpen(true);
    playConsoleSound("achievement", true);
    setTimeout(() => setAchievementOpen(false), 6000);
  });

  // Live clock for console top HUD
  useEffect(() => {
    const updateClock = () => {
      const now = new Date();
      setClock(
        now.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" })
      );
    };
    updateClock();
    const interval = setInterval(updateClock, 30000);
    return () => clearInterval(interval);
  }, []);

  // Scroll console screen to top when switching cartridge
  useEffect(() => {
    if (screenScrollRef.current) {
      screenScrollRef.current.scrollTo({ top: 0, behavior: "smooth" });
    }
    if (activeCartridgeRef.current) {
      activeCartridgeRef.current.scrollIntoView({
        behavior: "smooth",
        inline: "center",
        block: "nearest",
      });
    }
  }, [activeSection]);

  // Track horizontal overflow on the top cartridge navigation bar
  const updateNavOverflow = () => {
    const el = navScrollRef.current;
    if (!el) return;
    setNavOverflow({
      left: el.scrollLeft > 4,
      right: el.scrollLeft + el.clientWidth < el.scrollWidth - 4,
    });
  };

  useEffect(() => {
    updateNavOverflow();
    const timer = setTimeout(updateNavOverflow, 350);
    window.addEventListener("resize", updateNavOverflow);
    return () => {
      clearTimeout(timer);
      window.removeEventListener("resize", updateNavOverflow);
    };
  }, [tvMode, theme]);

  const scrollNavBar = (deltaX: number) => {
    navScrollRef.current?.scrollBy({ left: deltaX, behavior: "smooth" });
    playConsoleSound("move", soundEnabled);
  };

  const navigateStep = (delta: number) => {
    const nextIdx =
      (currentIndex + delta + CARTRIDGES.length) % CARTRIDGES.length;
    onSelectSection(CARTRIDGES[nextIdx].id);
    playConsoleSound("move", soundEnabled);
  };

  const scrollScreen = (deltaY: number) => {
    screenScrollRef.current?.scrollBy({ top: deltaY, behavior: "smooth" });
    playConsoleSound("move", soundEnabled);
  };

  const handleSelectCartridge = (id: SectionId) => {
    if (id !== activeSection) {
      onSelectSection(id);
      playConsoleSound("select", soundEnabled);
    }
  };

  const handleCycleTheme = () => {
    cycleTheme();
    playConsoleSound("theme", soundEnabled);
  };

  const handleToggleTvMode = () => {
    playConsoleSound(tvMode ? "attach" : "detach", soundEnabled);
    onToggleTvMode();
  };

  // Global keyboard shortcuts (ArrowLeft / ArrowRight / Escape / T / F)
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (
        e.target instanceof HTMLInputElement ||
        e.target instanceof HTMLTextAreaElement
      ) {
        return;
      }
      if (e.key === "ArrowRight") {
        navigateStep(1);
      } else if (e.key === "ArrowLeft") {
        navigateStep(-1);
      } else if (e.key === "Escape" || e.key === "Home") {
        onSelectSection("home");
        playConsoleSound("back", soundEnabled);
      } else if (e.key.toLowerCase() === "t") {
        handleCycleTheme();
      } else if (e.key.toLowerCase() === "f") {
        handleToggleTvMode();
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  });

  // Helper styles for circular PAD button badges in footer
  const padButtonStyle = (btn: "dpad" | "X" | "Y" | "B") => {
    if (isRetro) {
      switch (btn) {
        case "X":
          return { backgroundColor: "var(--console-snes-blue)", color: "#fff" };
        case "Y":
          return {
            backgroundColor: "var(--console-snes-green)",
            color: "#fff",
          };
        case "B":
          return {
            backgroundColor: "var(--console-snes-yellow)",
            color: "#18181b",
          };
        case "dpad":
          return { backgroundColor: "#22232a", color: "#fff" };
      }
    }
    // Switch theme: Left Joy-Con (Neon Blue ring) vs Right Joy-Con (Neon Red ring)
    return {
      backgroundColor: "#1e1f26",
      color: "#ffffff",
      boxShadow:
        btn === "dpad"
          ? "0 0 0 1.5px var(--console-blue)"
          : "0 0 0 1.5px var(--console-red)",
    };
  };

  return (
    <div className="min-h-[100svh] w-full flex items-center justify-center md:p-3 lg:p-5 transition-colors duration-300 select-none overflow-x-hidden">
      {/* Main Console Hardware Wrapper */}
      <motion.div
        layout
        transition={{ type: "spring", stiffness: 240, damping: 28 }}
        className={`w-full flex items-stretch justify-center ${
          tvMode
            ? "max-w-[98vw] md:max-w-[96vw] h-[100svh] md:h-[95svh]"
            : "max-w-[1360px] h-[100svh] md:h-[90svh] md:max-h-[860px]"
        }`}
      >
        {/* LEFT CONTROLLER (Detaches left with Joy-Con slide-off animation in TV mode) */}
        <AnimatePresence initial={false}>
          {!tvMode && (
            <motion.aside
              key="left-controller"
              aria-label="Left Console Controller"
              initial={{
                x: -160,
                y: -26,
                opacity: 0,
                width: 0,
                paddingLeft: 0,
                paddingRight: 0,
              }}
              animate={{
                x: 0,
                y: 0,
                opacity: 1,
                width: 112,
                paddingLeft: 12,
                paddingRight: 12,
              }}
              exit={{
                x: -180,
                y: -26,
                opacity: 0,
                width: 0,
                paddingLeft: 0,
                paddingRight: 0,
              }}
              transition={{ type: "spring", stiffness: 280, damping: 26 }}
              className={`no-print hidden lg:flex flex-col items-center justify-between shrink-0 py-8 relative overflow-hidden ${
                isRetro
                  ? "rounded-l-[2.25rem] border-y-2 border-l-2 shadow-[-8px_12px_28px_rgba(0,0,0,0.45)]"
                  : "rounded-l-[3.25rem] shadow-[-10px_14px_30px_rgba(0,0,0,0.45)]"
              }`}
              style={{
                backgroundColor: isRetro
                  ? "var(--console-shell)"
                  : "var(--console-blue)",
                borderColor: isRetro ? "rgba(0,0,0,0.18)" : "transparent",
              }}
            >
            {/* Minus Button */}
            <div className="w-full flex justify-end pr-2">
              <button
                type="button"
                onClick={handleCycleTheme}
                title="Switch Console Skin (T)"
                className="w-6 h-2 rounded-full bg-black/70 hover:bg-black active:scale-90 transition-transform cursor-pointer"
                aria-label="Switch Console Theme"
              />
            </div>

            {/* Analog Stick (Switch) or Power LED (Retro) */}
            {!isRetro ? (
              <div className="w-12 h-12 rounded-full bg-[#1c1d22] border-4 border-[#111216] shadow-inner flex items-center justify-center">
                <div className="w-7 h-7 rounded-full bg-[#2a2c34] border border-white/10" />
              </div>
            ) : (
              <div className="flex flex-col items-center gap-1.5">
                <span className="w-2.5 h-2.5 rounded-full bg-red-600 shadow-[0_0_8px_#dc2626]" />
                <span className="font-pixel text-[9px] tracking-widest text-black/60 uppercase">
                  PWR
                </span>
              </div>
            )}

            {/* Functional D-Pad */}
            <div className="relative w-[84px] h-[84px] flex items-center justify-center">
              <button
                type="button"
                onClick={() => {
                  pushInput("arrowup");
                  scrollScreen(-220);
                }}
                aria-label="Scroll Up"
                title="Scroll Up"
                className={`absolute top-0 left-1/2 -translate-x-1/2 w-7 h-7 flex items-center justify-center text-[10px] font-bold text-white/90 bg-[#22232a] hover:bg-[#14151a] active:scale-95 shadow cursor-pointer ${
                  isRetro ? "rounded-t-md" : "rounded-full"
                }`}
              >
                ▲
              </button>
              <button
                type="button"
                onClick={() => {
                  pushInput("arrowdown");
                  scrollScreen(220);
                }}
                aria-label="Scroll Down"
                title="Scroll Down"
                className={`absolute bottom-0 left-1/2 -translate-x-1/2 w-7 h-7 flex items-center justify-center text-[10px] font-bold text-white/90 bg-[#22232a] hover:bg-[#14151a] active:scale-95 shadow cursor-pointer ${
                  isRetro ? "rounded-b-md" : "rounded-full"
                }`}
              >
                ▼
              </button>
              <button
                type="button"
                onClick={() => {
                  pushInput("arrowleft");
                  navigateStep(-1);
                }}
                aria-label="Previous Section"
                title="Previous Section (←)"
                className={`absolute left-0 top-1/2 -translate-y-1/2 w-7 h-7 flex items-center justify-center text-[10px] font-bold text-white/90 bg-[#22232a] hover:bg-[#14151a] active:scale-95 shadow cursor-pointer ${
                  isRetro ? "rounded-l-md" : "rounded-full"
                }`}
              >
                ◀
              </button>
              <button
                type="button"
                onClick={() => {
                  pushInput("arrowright");
                  navigateStep(1);
                }}
                aria-label="Next Section"
                title="Next Section (→)"
                className={`absolute right-0 top-1/2 -translate-y-1/2 w-7 h-7 flex items-center justify-center text-[10px] font-bold text-white/90 bg-[#22232a] hover:bg-[#14151a] active:scale-95 shadow cursor-pointer ${
                  isRetro ? "rounded-r-md" : "rounded-full"
                }`}
              >
                ▶
              </button>
              {isRetro && (
                <div className="w-7 h-7 bg-[#22232a] flex items-center justify-center">
                  <div className="w-3.5 h-3.5 rounded-full bg-black/30" />
                </div>
              )}
            </div>

            {/* Capture / Mute Button */}
            <button
              type="button"
              onClick={toggleSound}
              title={soundEnabled ? "Mute Console SFX" : "Enable Retro SFX"}
              className="w-7 h-7 rounded-md bg-[#22232a] hover:bg-black text-white/80 flex items-center justify-center active:scale-90 transition-transform cursor-pointer shadow"
              aria-label="Toggle Console Sound"
            >
              {soundEnabled ? (
                <Volume2 className="w-3.5 h-3.5" />
              ) : (
                <VolumeX className="w-3.5 h-3.5 opacity-60" />
              )}
            </button>
          </motion.aside>
          )}
        </AnimatePresence>

        {/* CENTER CONSOLE SCREEN BEZEL */}
        <motion.div
          layout
          transition={{ type: "spring", stiffness: 260, damping: 28 }}
          className={`console-screen-container flex-1 flex flex-col min-w-0 relative overflow-hidden ${
            tvMode
              ? "md:rounded-2xl md:border-4 shadow-2xl"
              : "md:rounded-2xl lg:rounded-none md:border-[10px] lg:border-y-[14px] lg:border-x-[12px] shadow-2xl"
          }`}
          style={{
            backgroundColor: "var(--console-screen)",
            borderColor: "var(--console-bezel)",
          }}
        >
          {/* Optional subtle scanlines for Retro theme */}
          {isRetro && (
            <div className="pointer-events-none absolute inset-0 z-30 retro-scanlines opacity-70" />
          )}

          {/* TOP HUD BAR */}
          <header
            className="no-print shrink-0 px-3 sm:px-5 py-2.5 border-b flex items-center justify-between gap-2 z-20"
            style={{
              backgroundColor:
                "color-mix(in srgb, var(--console-screen) 92%, var(--console-card))",
            }}
          >
            {/* Left: Player Profile Pill (object-top so head is cleanly framed) */}
            <button
              type="button"
              onClick={() => handleSelectCartridge("home")}
              className="flex items-center gap-2.5 group cursor-pointer text-left min-w-0"
            >
              <div className="w-9 h-9 rounded-full overflow-hidden border-2 border-[var(--console-accent)] bg-[var(--console-card)] shrink-0">
                <img
                  src="/avatares/avatar_job2.png"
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

            {/* Right: Console Skin Switcher + Audio + TV Mode + Status */}
            <div className="flex items-center gap-1.5 sm:gap-2 shrink-0">
              <button
                type="button"
                onClick={handleCycleTheme}
                title="Cambiar estilo de consola (Tecla T)"
                className="flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg text-[11px] font-mono font-semibold border bg-[var(--console-card)] hover:border-[var(--console-accent)] active:scale-95 transition-all cursor-pointer"
              >
                <Gamepad2 className="w-3.5 h-3.5 text-[var(--console-accent)]" />
                <span className="hidden sm:inline">{currentThemeMeta.label}</span>
                <span className="sm:hidden">{currentThemeMeta.shortLabel}</span>
              </button>

              <button
                type="button"
                onClick={toggleSound}
                title={soundEnabled ? "Silenciar SFX" : "Activar SFX retro"}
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
                onClick={handleToggleTvMode}
                title={
                  tvMode
                    ? "Contraer y acoplar mandos (F)"
                    : "Expandir pantalla y desmontar mandos (F)"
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

          {/* SWITCH HOME CARTRIDGE BAR with lateral scroll buttons + touch swipe */}
          <div
            className="no-print hidden md:flex items-center border-b shrink-0 z-20 relative"
            style={{
              backgroundColor:
                "color-mix(in srgb, var(--console-screen) 96%, black)",
            }}
          >
            {navOverflow.left && (
              <button
                type="button"
                onClick={() => scrollNavBar(-220)}
                aria-label="Scroll menu left"
                className="shrink-0 h-full px-2.5 py-2.5 text-white hover:brightness-110 active:scale-95 transition-all cursor-pointer flex items-center justify-center shadow-sm"
                style={{ backgroundColor: "var(--console-blue)" }}
              >
                <ChevronLeft className="w-4 h-4 stroke-[2.5]" />
              </button>
            )}

            <nav
              ref={navScrollRef}
              onScroll={updateNavOverflow}
              aria-label="Cartridge Navigation"
              className="flex-1 flex items-center gap-2 px-3 py-2.5 overflow-x-auto no-scrollbar touch-pan-x scroll-smooth"
            >
              {CARTRIDGES.map((cart) => {
                const Icon = cart.icon;
                const isActive = cart.id === activeSection;
                return (
                  <button
                    key={cart.id}
                    ref={isActive ? activeCartridgeRef : null}
                    type="button"
                    onClick={() => handleSelectCartridge(cart.id)}
                    className={`relative flex items-center gap-2 px-3.5 py-2 text-xs font-display font-semibold transition-all cursor-pointer shrink-0 ${
                      isRetro ? "rounded-sm" : "rounded-xl"
                    } ${
                      isActive
                        ? "bg-[var(--console-card)] text-[var(--console-ink)] switch-focus-ring"
                        : "bg-[var(--console-card)]/50 text-[var(--console-muted)] hover:text-[var(--console-ink)] hover:bg-[var(--console-card)] border border-transparent"
                    }`}
                  >
                    <span
                      className="w-2 h-2 rounded-full shrink-0"
                      style={{
                        backgroundColor: isRetro
                          ? "var(--console-accent)"
                          : cart.accentColor,
                      }}
                    />
                    <Icon className="w-3.5 h-3.5 shrink-0" />
                    <span>{cart.label}</span>
                    <span className="font-mono text-[10px] opacity-55">
                      {cart.code}
                    </span>
                  </button>
                );
              })}
            </nav>

            {navOverflow.right && (
              <button
                type="button"
                onClick={() => scrollNavBar(220)}
                aria-label="Scroll menu right"
                className="shrink-0 h-full px-2.5 py-2.5 text-white hover:brightness-110 active:scale-95 transition-all cursor-pointer flex items-center justify-center shadow-sm"
                style={{ backgroundColor: "var(--console-red)" }}
              >
                <ChevronRight className="w-4 h-4 stroke-[2.5]" />
              </button>
            )}
          </div>

          {/* KONAMI ACHIEVEMENT TOAST */}
          <AnimatePresence>
            {achievementOpen && (
              <motion.div
                initial={{ opacity: 0, y: -30, scale: 0.95 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: -20, scale: 0.95 }}
                className="no-print absolute top-16 left-1/2 -translate-x-1/2 z-40 px-4 py-2.5 rounded-xl border-2 border-[var(--console-accent)] bg-[var(--console-card)] shadow-2xl flex items-center gap-3 max-w-[90%]"
              >
                <Sparkles className="w-5 h-5 text-[var(--console-accent)] shrink-0 animate-spin" />
                <div className="leading-tight">
                  <p className="font-pixel text-[10px] uppercase text-[var(--console-accent)]">
                    Achievement Unlocked!
                  </p>
                  <p className="text-xs font-medium">
                    Game Dev Origins · Konami Code Master
                  </p>
                </div>
              </motion.div>
            )}
          </AnimatePresence>

          {/* SCROLLABLE SCREEN CONTENT */}
          <main
            ref={screenScrollRef}
            className={`flex-1 console-scroll px-4 sm:px-6 lg:px-8 py-5 sm:py-6 select-text relative z-10 ${
              tvMode && activeSection === "experience"
                ? "overflow-hidden flex flex-col"
                : "overflow-y-auto"
            }`}
          >
            <AnimatePresence mode="wait">
              <motion.div
                key={activeSection}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.2 }}
                className={`mx-auto w-full ${
                  tvMode ? "max-w-5xl" : "max-w-4xl"
                } ${
                  tvMode && activeSection === "experience"
                    ? "flex-1 flex flex-col min-h-0"
                    : ""
                }`}
              >
                {children}
              </motion.div>
            </AnimatePresence>
          </main>

          {/* DESKTOP FOOTER LEGEND: Clear PAD vs KEY differentiation, Keyboard-only in TV Mode */}
          <footer className="no-print hidden md:flex items-center justify-between gap-3 px-5 py-2 border-t text-[11px] font-mono text-[var(--console-muted)] shrink-0 z-20 bg-[var(--console-screen)]">
            <div className="flex items-center gap-1.5 shrink-0">
              <span className="font-semibold text-[var(--console-ink)]">
                SLOT {CARTRIDGES[currentIndex]?.code}/0{CARTRIDGES.length}
              </span>
              <span>·</span>
              <span>{CARTRIDGES[currentIndex]?.label.toUpperCase()}</span>
            </div>

            {tvMode ? (
              /* TV / Extended Mode: Keyboard shortcuts ONLY */
              <div className="flex items-center gap-4">
                <span className="text-[10px] uppercase tracking-wider opacity-60">
                  Keyboard:
                </span>
                <span className="flex items-center gap-1.5">
                  <kbd className="px-1.5 py-0.5 rounded border border-b-2 bg-[var(--console-surface)] text-[var(--console-ink)] text-[10px]">
                    ← →
                  </kbd>
                  Navigate
                </span>
                <span className="flex items-center gap-1.5">
                  <kbd className="px-1.5 py-0.5 rounded border border-b-2 bg-[var(--console-surface)] text-[var(--console-ink)] text-[10px]">
                    T
                  </kbd>
                  Skin
                </span>
                <span className="flex items-center gap-1.5">
                  <kbd className="px-1.5 py-0.5 rounded border border-b-2 bg-[var(--console-surface)] text-[var(--console-ink)] text-[10px]">
                    F
                  </kbd>
                  Exit TV
                </span>
                <span className="flex items-center gap-1.5">
                  <kbd className="px-1.5 py-0.5 rounded border border-b-2 bg-[var(--console-surface)] text-[var(--console-ink)] text-[10px]">
                    Esc
                  </kbd>
                  Home
                </span>
              </div>
            ) : (
              /* Console Mode: Distinct colored circular PAD buttons + rectangular Keyboard keycaps */
              <div className="flex items-center gap-3.5">
                <span className="flex items-center gap-1.5">
                  <span
                    className="hidden lg:inline-flex items-center justify-center px-1.5 h-5 rounded-full text-[9px] font-bold"
                    style={padButtonStyle("dpad")}
                    title="Console D-Pad"
                  >
                    ◀▶
                  </span>
                  <kbd className="px-1.5 py-0.5 rounded border border-b-2 bg-[var(--console-surface)] text-[var(--console-ink)] text-[10px]">
                    ← →
                  </kbd>
                  <span>Nav</span>
                </span>

                <span className="flex items-center gap-1.5">
                  <span
                    className="hidden lg:inline-flex items-center justify-center w-5 h-5 rounded-full text-[10px] font-bold"
                    style={padButtonStyle("X")}
                    title="PAD Button X"
                  >
                    X
                  </span>
                  <kbd className="px-1.5 py-0.5 rounded border border-b-2 bg-[var(--console-surface)] text-[var(--console-ink)] text-[10px]">
                    T
                  </kbd>
                  <span>Skin</span>
                </span>

                <span className="flex items-center gap-1.5">
                  <span
                    className="hidden lg:inline-flex items-center justify-center w-5 h-5 rounded-full text-[10px] font-bold"
                    style={padButtonStyle("Y")}
                    title="PAD Button Y"
                  >
                    Y
                  </span>
                  <kbd className="px-1.5 py-0.5 rounded border border-b-2 bg-[var(--console-surface)] text-[var(--console-ink)] text-[10px]">
                    F
                  </kbd>
                  <span>TV</span>
                </span>

                <span className="flex items-center gap-1.5">
                  <span
                    className="hidden lg:inline-flex items-center justify-center w-5 h-5 rounded-full text-[10px] font-bold"
                    style={padButtonStyle("B")}
                    title="PAD Button B"
                  >
                    B
                  </span>
                  <kbd className="px-1.5 py-0.5 rounded border border-b-2 bg-[var(--console-surface)] text-[var(--console-ink)] text-[10px]">
                    Esc
                  </kbd>
                  <span>Home</span>
                </span>
              </div>
            )}
          </footer>

          {/* MOBILE BOTTOM TOUCH DOCK (< 768px) */}
          <nav
            aria-label="Mobile Console Navigation"
            className="no-print md:hidden shrink-0 border-t px-1.5 py-1.5 grid grid-cols-6 gap-1 z-20"
            style={{
              backgroundColor:
                "color-mix(in srgb, var(--console-screen) 94%, var(--console-card))",
            }}
          >
            {CARTRIDGES.map((cart) => {
              const Icon = cart.icon;
              const isActive = cart.id === activeSection;
              return (
                <button
                  key={cart.id}
                  type="button"
                  onClick={() => handleSelectCartridge(cart.id)}
                  className={`flex flex-col items-center justify-center py-1.5 px-1 rounded-lg transition-all cursor-pointer ${
                    isActive
                      ? "bg-[var(--console-card)] text-[var(--console-accent)] ring-1 ring-[var(--console-accent)]"
                      : "text-[var(--console-muted)] active:scale-95"
                  }`}
                >
                  <Icon className="w-4 h-4 mb-0.5" />
                  <span className="text-[10px] font-display font-medium leading-none truncate max-w-full">
                    {cart.shortLabel}
                  </span>
                </button>
              );
            })}
          </nav>
        </motion.div>

        {/* RIGHT CONTROLLER (Detaches right with Joy-Con slide-off animation in TV mode) */}
        <AnimatePresence initial={false}>
          {!tvMode && (
            <motion.aside
              key="right-controller"
              aria-label="Right Console Controller"
              initial={{
                x: 160,
                y: -26,
                opacity: 0,
                width: 0,
                paddingLeft: 0,
                paddingRight: 0,
              }}
              animate={{
                x: 0,
                y: 0,
                opacity: 1,
                width: 112,
                paddingLeft: 12,
                paddingRight: 12,
              }}
              exit={{
                x: 180,
                y: -26,
                opacity: 0,
                width: 0,
                paddingLeft: 0,
                paddingRight: 0,
              }}
              transition={{ type: "spring", stiffness: 280, damping: 26 }}
              className={`no-print hidden lg:flex flex-col items-center justify-between shrink-0 py-8 relative overflow-hidden ${
                isRetro
                  ? "rounded-r-[2.25rem] border-y-2 border-r-2 shadow-[8px_12px_28px_rgba(0,0,0,0.45)]"
                  : "rounded-r-[3.25rem] shadow-[10px_14px_30px_rgba(0,0,0,0.45)]"
              }`}
              style={{
                backgroundColor: isRetro
                  ? "var(--console-shell)"
                  : "var(--console-red)",
                borderColor: isRetro ? "rgba(0,0,0,0.18)" : "transparent",
              }}
            >
            {/* Plus Button */}
            <div className="w-full flex justify-start pl-2">
              <button
                type="button"
                onClick={handleToggleTvMode}
                title="TV / Fullscreen Mode (F)"
                className="w-6 h-6 flex items-center justify-center text-black/80 font-black text-lg hover:scale-110 active:scale-90 transition-transform cursor-pointer"
                aria-label="Toggle TV Mode"
              >
                +
              </button>
            </div>

            {/* Functional ABXY Action Buttons */}
            <div className="relative w-[86px] h-[86px]">
              <button
                type="button"
                onClick={handleCycleTheme}
                title="X: Switch Console Skin"
                aria-label="X Button - Switch Console Skin"
                className="absolute top-0 left-1/2 -translate-x-1/2 w-7 h-7 rounded-full text-[11px] font-bold text-white shadow-md active:scale-90 transition-transform cursor-pointer flex items-center justify-center"
                style={{
                  backgroundColor: isRetro
                    ? "var(--console-snes-blue)"
                    : "#22232a",
                }}
              >
                X
              </button>
              <button
                type="button"
                onClick={handleToggleTvMode}
                title="Y: Toggle TV Fullscreen Mode"
                aria-label="Y Button - Toggle TV Mode"
                className="absolute left-0 top-1/2 -translate-y-1/2 w-7 h-7 rounded-full text-[11px] font-bold text-white shadow-md active:scale-90 transition-transform cursor-pointer flex items-center justify-center"
                style={{
                  backgroundColor: isRetro
                    ? "var(--console-snes-green)"
                    : "#22232a",
                }}
              >
                Y
              </button>
              <button
                type="button"
                onClick={() => {
                  pushInput("a");
                  navigateStep(1);
                }}
                title="A: Next Section"
                aria-label="A Button - Next Section"
                className="absolute right-0 top-1/2 -translate-y-1/2 w-7 h-7 rounded-full text-[11px] font-bold text-white shadow-md active:scale-90 transition-transform cursor-pointer flex items-center justify-center"
                style={{
                  backgroundColor: isRetro
                    ? "var(--console-snes-red)"
                    : "#22232a",
                }}
              >
                A
              </button>
              <button
                type="button"
                onClick={() => {
                  pushInput("b");
                  onSelectSection("home");
                  playConsoleSound("back", soundEnabled);
                }}
                title="B: Return Home"
                aria-label="B Button - Return Home"
                className="absolute bottom-0 left-1/2 -translate-x-1/2 w-7 h-7 rounded-full text-[11px] font-bold shadow-md active:scale-90 transition-transform cursor-pointer flex items-center justify-center"
                style={{
                  backgroundColor: isRetro
                    ? "var(--console-snes-yellow)"
                    : "#22232a",
                  color: isRetro ? "#18181b" : "#fff",
                }}
              >
                B
              </button>
            </div>

            {/* Right Analog Stick (Switch) or Speaker Grille (Retro) */}
            {!isRetro ? (
              <div className="w-12 h-12 rounded-full bg-[#1c1d22] border-4 border-[#111216] shadow-inner flex items-center justify-center">
                <div className="w-7 h-7 rounded-full bg-[#2a2c34] border border-white/10" />
              </div>
            ) : (
              <div className="flex gap-1.5 -rotate-12 opacity-40">
                {[0, 1, 2, 3].map((slot) => (
                  <div
                    key={slot}
                    className="w-1.5 h-8 rounded-full bg-black/70"
                  />
                ))}
              </div>
            )}

            {/* Home Button */}
            <button
              type="button"
              onClick={() => handleSelectCartridge("home")}
              title="HOME Button"
              aria-label="Home Button"
              className="w-8 h-8 rounded-full bg-[#22232a] hover:bg-black border-2 border-white/25 text-white/80 flex items-center justify-center active:scale-90 transition-transform cursor-pointer shadow"
            >
              <span className="text-[10px] font-bold">⌂</span>
            </button>
          </motion.aside>
          )}
        </AnimatePresence>
      </motion.div>
    </div>
  );
}
