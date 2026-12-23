import { useEffect, useRef, useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { useTheme } from "@/hooks/useTheme";
import { playConsoleSound } from "@/lib/consoleAudio";
import { CARTRIDGES, type SectionId } from "@/components/console/cartridges";

interface ConsoleNavProps {
  activeSection: SectionId;
  tvMode: boolean;
  onSelect: (id: SectionId) => void;
}

export function ConsoleTopNav({
  activeSection,
  tvMode,
  onSelect,
}: ConsoleNavProps) {
  const { theme, isRetro, soundEnabled } = useTheme();
  const [overflow, setOverflow] = useState({ left: false, right: false });
  const navScrollRef = useRef<HTMLDivElement>(null);
  const activeCartridgeRef = useRef<HTMLButtonElement>(null);

  const updateOverflow = () => {
    const el = navScrollRef.current;
    if (!el) return;
    setOverflow({
      left: el.scrollLeft > 4,
      right: el.scrollLeft + el.clientWidth < el.scrollWidth - 4,
    });
  };

  useEffect(() => {
    activeCartridgeRef.current?.scrollIntoView({
      behavior: "smooth",
      inline: "center",
      block: "nearest",
    });
  }, [activeSection]);

  useEffect(() => {
    updateOverflow();
    const timer = setTimeout(updateOverflow, 350);
    window.addEventListener("resize", updateOverflow);
    return () => {
      clearTimeout(timer);
      window.removeEventListener("resize", updateOverflow);
    };
  }, [tvMode, theme]);

  const scrollNavBar = (deltaX: number) => {
    navScrollRef.current?.scrollBy({ left: deltaX, behavior: "smooth" });
    playConsoleSound("move", soundEnabled);
  };

  return (
    <div
      className="no-print hidden md:flex items-center border-b shrink-0 z-20 relative"
      style={{
        backgroundColor:
          "color-mix(in srgb, var(--console-screen) 96%, black)",
      }}
    >
      {overflow.left && (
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
        onScroll={updateOverflow}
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
              onClick={() => onSelect(cart.id)}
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

      {overflow.right && (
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
  );
}

interface ConsoleMobileDockProps {
  activeSection: SectionId;
  onSelect: (id: SectionId) => void;
}

export function ConsoleMobileDock({
  activeSection,
  onSelect,
}: ConsoleMobileDockProps) {
  return (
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
            onClick={() => onSelect(cart.id)}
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
  );
}
