import { motion } from "framer-motion";
import { Globe } from "lucide-react";
import { info } from "@/data/info";
import { useTheme } from "@/hooks/useTheme";
import { SectionHeader } from "@/components/ui/SectionHeader";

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
      <SectionHeader
        icon={Globe}
        title="Languages"
        subtitle="SYSTEM REGION & COMMS"
      />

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
