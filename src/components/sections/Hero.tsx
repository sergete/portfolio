import { useState } from "react";
import { motion } from "framer-motion";
import { Cloud, Gamepad2, RefreshCw, Terminal } from "lucide-react";
import { info } from "@/data/info";
import { useTheme } from "@/components/ThemeProvider";
import { playConsoleSound } from "@/lib/consoleAudio";

export function Hero() {
  const [isFlipped, setIsFlipped] = useState(false);
  const { isRetro, soundEnabled } = useTheme();

  const handleFlip = () => {
    setIsFlipped((prev) => !prev);
    playConsoleSound("select", soundEnabled);
  };

  return (
    <section id="home" className="space-y-4">
      {/* Main Player Card */}
      <div
        className={`border bg-[var(--console-card)] p-5 sm:p-6 relative overflow-hidden ${
          isRetro ? "rounded-md" : "rounded-2xl"
        }`}
      >
        <div className="grid grid-cols-1 md:grid-cols-12 gap-5 items-start">
          {/* Avatar Slot (fixed top alignment across all console skins) */}
          <div className="md:col-span-4 flex flex-col items-center md:pt-1">
            <button
              type="button"
              onClick={handleFlip}
              className="relative w-36 h-36 sm:w-44 sm:h-44 cursor-pointer group focus:outline-none"
              style={{ perspective: 1000 }}
              title="Click to flip avatar"
            >
              <motion.div
                className="w-full h-full relative"
                animate={{ rotateY: isFlipped ? 180 : 0 }}
                transition={{
                  duration: 0.55,
                  type: "spring",
                  stiffness: 260,
                  damping: 22,
                }}
                style={{ transformStyle: "preserve-3d" }}
              >
                {/* Front: Illustrated Avatar */}
                <div
                  className={`absolute inset-0 p-2 border-2 border-[var(--console-accent)] bg-[var(--console-screen)] overflow-hidden ${
                    isRetro ? "rounded-md" : "rounded-2xl"
                  }`}
                  style={{ backfaceVisibility: "hidden" }}
                >
                  <img
                    src="/avatares/avatar_job2.png"
                    alt={info.name}
                    className="w-full h-full object-contain transition-transform duration-300 group-hover:scale-105"
                  />
                </div>

                {/* Back: Real Profile Photo */}
                <div
                  className={`absolute inset-0 p-2 border-2 border-[var(--console-red)] bg-[var(--console-screen)] overflow-hidden ${
                    isRetro ? "rounded-md" : "rounded-2xl"
                  }`}
                  style={{
                    backfaceVisibility: "hidden",
                    transform: "rotateY(180deg)",
                  }}
                >
                  <img
                    src="/original/profile.png"
                    alt={info.name}
                    className="w-full h-full object-contain transition-transform duration-300 group-hover:scale-105"
                  />
                </div>
              </motion.div>
            </button>

            <span className="mt-2 inline-flex items-center gap-1.5 font-mono text-[11px] text-[var(--console-muted)]">
              <RefreshCw className="w-3 h-3" />
              Tap avatar to flip
            </span>
          </div>

          {/* Bio & Player Info */}
          <div className="md:col-span-8 text-center md:text-left space-y-3">
            <div className="inline-flex items-center gap-2 px-2.5 py-1 rounded-md bg-[var(--console-surface)] border font-mono text-[11px] text-[var(--console-accent)]">
              <span className="w-2 h-2 rounded-full bg-[var(--console-accent)]" />
              PLAYER 01 · READY
            </div>

            <div>
              <h1 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight leading-[1.12] min-h-[2.4rem] sm:min-h-[3rem] lg:min-h-[3.5rem] flex items-center justify-center md:justify-start">
                {info.name}
              </h1>
              <h2 className="font-mono text-sm sm:text-base text-[var(--console-accent)] font-semibold mt-1">
                {info.jobDescription}
              </h2>
            </div>

            <p className="text-sm sm:text-base text-[var(--console-muted)] leading-relaxed">
              {info.about}
            </p>
          </div>
        </div>
      </div>

      {/* Player Stats Strip */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
        <div
          className={`p-4 border bg-[var(--console-card)] flex items-center gap-3.5 ${
            isRetro ? "rounded-md" : "rounded-xl"
          }`}
        >
          <div className="p-2.5 rounded-lg bg-[var(--console-surface)] text-[var(--console-blue)]">
            <Cloud className="w-5 h-5" />
          </div>
          <div>
            <p className="font-mono text-[10px] uppercase text-[var(--console-muted)]">
              Main Class
            </p>
            <p className="font-display font-bold text-sm">
              Multi-Cloud & IaC
            </p>
            <p className="font-mono text-[11px] text-[var(--console-muted)]">
              AWS · Azure · GCP
            </p>
          </div>
        </div>

        <div
          className={`p-4 border bg-[var(--console-card)] flex items-center gap-3.5 ${
            isRetro ? "rounded-md" : "rounded-xl"
          }`}
        >
          <div className="p-2.5 rounded-lg bg-[var(--console-surface)] text-[var(--console-red)]">
            <Terminal className="w-5 h-5" />
          </div>
          <div>
            <p className="font-mono text-[10px] uppercase text-[var(--console-muted)]">
              Experience
            </p>
            <p className="font-display font-bold text-sm">
              {info.experience.length} Missions Cleared
            </p>
            <p className="font-mono text-[11px] text-[var(--console-muted)]">
              2019 — Present
            </p>
          </div>
        </div>

        <div
          className={`p-4 border bg-[var(--console-card)] flex items-center gap-3.5 ${
            isRetro ? "rounded-md" : "rounded-xl"
          }`}
        >
          <div className="p-2.5 rounded-lg bg-[var(--console-surface)] text-[var(--console-accent)]">
            <Gamepad2 className="w-5 h-5" />
          </div>
          <div>
            <p className="font-mono text-[10px] uppercase text-[var(--console-muted)]">
              Origin Story
            </p>
            <p className="font-display font-bold text-sm">
              Game Dev Graduate
            </p>
            <p className="font-mono text-[11px] text-[var(--console-muted)]">
              URJC · Video Games
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
