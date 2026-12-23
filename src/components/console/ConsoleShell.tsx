import { useEffect, useRef, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Sparkles } from "lucide-react";
import { useTheme } from "@/hooks/useTheme";
import { playConsoleSound } from "@/lib/consoleAudio";
import { useKonamiCode } from "@/hooks/useKonamiCode";
import { CARTRIDGES, type SectionId } from "@/components/console/cartridges";
import { ConsoleTopHud } from "@/components/console/ConsoleTopHud";
import {
  ConsoleTopNav,
  ConsoleMobileDock,
} from "@/components/console/ConsoleNav";
import { ConsoleFooter } from "@/components/console/ConsoleFooter";
import {
  LeftController,
  RightController,
} from "@/components/console/ConsoleControllers";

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
  const { cycleTheme, isRetro, soundEnabled } = useTheme();
  const [achievementOpen, setAchievementOpen] = useState(false);
  const screenScrollRef = useRef<HTMLDivElement>(null);

  const currentIndex = CARTRIDGES.findIndex((c) => c.id === activeSection);

  const { pushInput } = useKonamiCode(() => {
    setAchievementOpen(true);
    playConsoleSound("achievement", true);
    setTimeout(() => setAchievementOpen(false), 6000);
  });

  useEffect(() => {
    screenScrollRef.current?.scrollTo({ top: 0, behavior: "smooth" });
  }, [activeSection]);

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

  const handleBackHome = () => {
    onSelectSection("home");
    playConsoleSound("back", soundEnabled);
  };

  const handleCycleTheme = () => {
    cycleTheme();
    playConsoleSound("theme", soundEnabled);
  };

  const handleToggleTvMode = () => {
    playConsoleSound(tvMode ? "attach" : "detach", soundEnabled);
    onToggleTvMode();
  };

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (
        e.target instanceof HTMLInputElement ||
        e.target instanceof HTMLTextAreaElement
      ) {
        return;
      }
      if (e.key === "ArrowRight") navigateStep(1);
      else if (e.key === "ArrowLeft") navigateStep(-1);
      else if (e.key === "Escape" || e.key === "Home") handleBackHome();
      else if (e.key.toLowerCase() === "t") handleCycleTheme();
      else if (e.key.toLowerCase() === "f") handleToggleTvMode();
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  });

  return (
    <div className="min-h-[100svh] w-full flex items-center justify-center md:p-3 lg:p-5 transition-colors duration-300 select-none overflow-x-hidden">
      <motion.div
        layout
        transition={{ type: "spring", stiffness: 240, damping: 28 }}
        className={`w-full flex items-stretch justify-center ${
          tvMode
            ? "max-w-[98vw] md:max-w-[96vw] h-[100svh] md:h-[95svh]"
            : "max-w-[1360px] h-[100svh] md:h-[90svh] md:max-h-[860px]"
        }`}
      >
        <AnimatePresence initial={false}>
          {!tvMode && (
            <LeftController
              onCycleTheme={handleCycleTheme}
              onScroll={scrollScreen}
              onNavigate={navigateStep}
              onKonamiInput={pushInput}
            />
          )}
        </AnimatePresence>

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
          {isRetro && (
            <div className="pointer-events-none absolute inset-0 z-30 retro-scanlines opacity-70" />
          )}

          <ConsoleTopHud
            tvMode={tvMode}
            onGoHome={() => handleSelectCartridge("home")}
            onCycleTheme={handleCycleTheme}
            onToggleTvMode={handleToggleTvMode}
          />

          <ConsoleTopNav
            activeSection={activeSection}
            tvMode={tvMode}
            onSelect={handleSelectCartridge}
          />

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

          <ConsoleFooter currentIndex={currentIndex} tvMode={tvMode} />
          <ConsoleMobileDock
            activeSection={activeSection}
            onSelect={handleSelectCartridge}
          />
        </motion.div>

        <AnimatePresence initial={false}>
          {!tvMode && (
            <RightController
              onCycleTheme={handleCycleTheme}
              onToggleTvMode={handleToggleTvMode}
              onNext={() => navigateStep(1)}
              onBackHome={handleBackHome}
              onGoHome={() => handleSelectCartridge("home")}
              onKonamiInput={pushInput}
            />
          )}
        </AnimatePresence>
      </motion.div>
    </div>
  );
}
