import { useTheme } from "@/hooks/useTheme";
import { CARTRIDGES } from "@/components/console/cartridges";

interface ConsoleFooterProps {
  currentIndex: number;
  tvMode: boolean;
}

export function ConsoleFooter({ currentIndex, tvMode }: ConsoleFooterProps) {
  const { isRetro } = useTheme();
  const current = CARTRIDGES[currentIndex];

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
    <footer className="no-print hidden md:flex items-center justify-between gap-3 px-5 py-2 border-t text-[11px] font-mono text-[var(--console-muted)] shrink-0 z-20 bg-[var(--console-screen)]">
      <div className="flex items-center gap-1.5 shrink-0">
        <span className="font-semibold text-[var(--console-ink)]">
          SLOT {current?.code}/0{CARTRIDGES.length}
        </span>
        <span>·</span>
        <span>{current?.label.toUpperCase()}</span>
      </div>

      {tvMode ? (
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
  );
}
