import { motion } from "framer-motion";
import { Volume2, VolumeX } from "lucide-react";
import { useTheme } from "@/hooks/useTheme";

interface LeftControllerProps {
  onCycleTheme: () => void;
  onScroll: (deltaY: number) => void;
  onNavigate: (delta: number) => void;
  onKonamiInput: (key: string) => void;
}

export function LeftController({
  onCycleTheme,
  onScroll,
  onNavigate,
  onKonamiInput,
}: LeftControllerProps) {
  const { isRetro, soundEnabled, toggleSound } = useTheme();

  return (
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
      <div className="w-full flex justify-end pr-2">
        <button
          type="button"
          onClick={onCycleTheme}
          title="Switch Console Skin (T)"
          className="w-6 h-2 rounded-full bg-black/70 hover:bg-black active:scale-90 transition-transform cursor-pointer"
          aria-label="Switch Console Theme"
        />
      </div>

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

      <div className="relative w-[84px] h-[84px] flex items-center justify-center">
        <button
          type="button"
          onClick={() => {
            onKonamiInput("arrowup");
            onScroll(-220);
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
            onKonamiInput("arrowdown");
            onScroll(220);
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
            onKonamiInput("arrowleft");
            onNavigate(-1);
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
            onKonamiInput("arrowright");
            onNavigate(1);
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
  );
}

interface RightControllerProps {
  onCycleTheme: () => void;
  onToggleTvMode: () => void;
  onNext: () => void;
  onBackHome: () => void;
  onGoHome: () => void;
  onKonamiInput: (key: string) => void;
}

export function RightController({
  onCycleTheme,
  onToggleTvMode,
  onNext,
  onBackHome,
  onGoHome,
  onKonamiInput,
}: RightControllerProps) {
  const { isRetro } = useTheme();

  return (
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
      <div className="w-full flex justify-start pl-2">
        <button
          type="button"
          onClick={onToggleTvMode}
          title="TV / Fullscreen Mode (F)"
          className="w-6 h-6 flex items-center justify-center text-black/80 font-black text-lg hover:scale-110 active:scale-90 transition-transform cursor-pointer"
          aria-label="Toggle TV Mode"
        >
          +
        </button>
      </div>

      <div className="relative w-[86px] h-[86px]">
        <button
          type="button"
          onClick={onCycleTheme}
          title="X: Switch Console Skin"
          aria-label="X Button - Switch Console Skin"
          className="absolute top-0 left-1/2 -translate-x-1/2 w-7 h-7 rounded-full text-[11px] font-bold text-white shadow-md active:scale-90 transition-transform cursor-pointer flex items-center justify-center"
          style={{
            backgroundColor: isRetro ? "var(--console-snes-blue)" : "#22232a",
          }}
        >
          X
        </button>
        <button
          type="button"
          onClick={onToggleTvMode}
          title="Y: Toggle TV Fullscreen Mode"
          aria-label="Y Button - Toggle TV Mode"
          className="absolute left-0 top-1/2 -translate-y-1/2 w-7 h-7 rounded-full text-[11px] font-bold text-white shadow-md active:scale-90 transition-transform cursor-pointer flex items-center justify-center"
          style={{
            backgroundColor: isRetro ? "var(--console-snes-green)" : "#22232a",
          }}
        >
          Y
        </button>
        <button
          type="button"
          onClick={() => {
            onKonamiInput("a");
            onNext();
          }}
          title="A: Next Section"
          aria-label="A Button - Next Section"
          className="absolute right-0 top-1/2 -translate-y-1/2 w-7 h-7 rounded-full text-[11px] font-bold text-white shadow-md active:scale-90 transition-transform cursor-pointer flex items-center justify-center"
          style={{
            backgroundColor: isRetro ? "var(--console-snes-red)" : "#22232a",
          }}
        >
          A
        </button>
        <button
          type="button"
          onClick={() => {
            onKonamiInput("b");
            onBackHome();
          }}
          title="B: Return Home"
          aria-label="B Button - Return Home"
          className="absolute bottom-0 left-1/2 -translate-x-1/2 w-7 h-7 rounded-full text-[11px] font-bold shadow-md active:scale-90 transition-transform cursor-pointer flex items-center justify-center"
          style={{
            backgroundColor: isRetro ? "var(--console-snes-yellow)" : "#22232a",
            color: isRetro ? "#18181b" : "#fff",
          }}
        >
          B
        </button>
      </div>

      {!isRetro ? (
        <div className="w-12 h-12 rounded-full bg-[#1c1d22] border-4 border-[#111216] shadow-inner flex items-center justify-center">
          <div className="w-7 h-7 rounded-full bg-[#2a2c34] border border-white/10" />
        </div>
      ) : (
        <div className="flex gap-1.5 -rotate-12 opacity-40">
          {[0, 1, 2, 3].map((slot) => (
            <div key={slot} className="w-1.5 h-8 rounded-full bg-black/70" />
          ))}
        </div>
      )}

      <button
        type="button"
        onClick={onGoHome}
        title="HOME Button"
        aria-label="Home Button"
        className="w-8 h-8 rounded-full bg-[#22232a] hover:bg-black border-2 border-white/25 text-white/80 flex items-center justify-center active:scale-90 transition-transform cursor-pointer shadow"
      >
        <span className="text-[10px] font-bold">⌂</span>
      </button>
    </motion.aside>
  );
}
