import { motion } from "framer-motion";
import { Globe } from "lucide-react";
import { info } from "@/data/info";
import { useTheme } from "@/components/ThemeProvider";

const LEVEL_SEGMENTS: Record<string, number> = {
  Native: 5,
  Fluent: 5,
  Advanced: 4,
  Intermediate: 3,
  Basic: 2,
};

export function Languages() {
  const { isRetro } = useTheme();

  return (
    <section id="languages" className="space-y-5">
      <div className="flex items-center gap-2.5 pb-2 border-b">
        <div className="p-2 rounded-lg bg-[var(--console-card)] border text-[var(--console-accent)]">
          <Globe className="w-5 h-5" />
        </div>
        <div>
          <h2 className="font-display text-2xl sm:text-3xl font-bold leading-none">
            Languages
          </h2>
          <p className="font-mono text-[11px] text-[var(--console-muted)] mt-1">
            SYSTEM REGION & COMMS
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        {info.languages.map((lang, index) => {
          const filled = LEVEL_SEGMENTS[lang.level] ?? 3;
          return (
            <motion.div
              key={lang.name}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.25, delay: index * 0.06 }}
              className={`p-5 border bg-[var(--console-card)] space-y-4 ${
                isRetro ? "rounded-md" : "rounded-xl"
              }`}
            >
              <div className="flex items-center justify-between">
                <h3 className="font-display text-xl font-bold">{lang.name}</h3>
                <span className="font-mono text-xs px-2.5 py-1 rounded bg-[var(--console-surface)] text-[var(--console-accent)] font-semibold">
                  {lang.level}
                </span>
              </div>

              {/* 5-bar retro stat gauge */}
              <div className="grid grid-cols-5 gap-1.5" aria-label={`${lang.name} proficiency ${filled} of 5`}>
                {[1, 2, 3, 4, 5].map((bar) => (
                  <div
                    key={bar}
                    className={`h-2.5 transition-colors ${
                      isRetro ? "rounded-xs" : "rounded-full"
                    } ${
                      bar <= filled
                        ? "bg-[var(--console-accent)]"
                        : "bg-[var(--console-surface)]"
                    }`}
                  />
                ))}
              </div>
            </motion.div>
          );
        })}
      </div>
    </section>
  );
}
