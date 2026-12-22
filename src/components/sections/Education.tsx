import { motion } from "framer-motion";
import { GraduationCap, MapPin, Calendar, Gamepad2 } from "lucide-react";
import { info } from "@/data/info";
import { useTheme } from "@/components/ThemeProvider";

export function Education() {
  const { isRetro } = useTheme();

  return (
    <section id="education" className="space-y-4">
      <div className="flex items-center gap-2.5 pb-2 border-b">
        <div className="p-2 rounded-lg bg-[var(--console-card)] border text-[var(--console-accent)]">
          <GraduationCap className="w-5 h-5" />
        </div>
        <div>
          <h2 className="font-display text-2xl sm:text-3xl font-bold leading-none">
            Education
          </h2>
          <p className="font-mono text-[11px] text-[var(--console-muted)] mt-1">
            ACADEMY · TRAINING HISTORY
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5">
        {info.education.map((edu, index) => {
          const isGameDev = edu.description.some((d) =>
            d.toLowerCase().includes("video game")
          );

          return (
            <motion.article
              key={edu.name}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.25, delay: index * 0.06 }}
              className={`p-4 sm:p-5 border bg-[var(--console-card)] flex flex-col justify-between gap-3 ${
                isRetro ? "rounded-md" : "rounded-xl"
              } ${isGameDev ? "border-[var(--console-accent)]/70" : ""}`}
            >
              <div className="space-y-2">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="font-mono text-[11px] text-[var(--console-muted)] inline-flex items-center gap-1">
                    <Calendar className="w-3 h-3" />
                    {edu.startDate} – {edu.endDate}
                  </span>
                  {isGameDev && (
                    <span className="inline-flex items-center gap-1 font-mono text-[10px] font-bold px-2 py-0.5 rounded bg-[var(--console-surface)] text-[var(--console-accent)]">
                      <Gamepad2 className="w-3 h-3" />
                      ORIGINS
                    </span>
                  )}
                </div>

                <h3 className="font-display text-lg font-bold leading-snug">
                  {edu.name}
                </h3>

                <ul className="space-y-1 text-sm text-[var(--console-ink)]/90">
                  {edu.description.map((desc, i) => (
                    <li key={i}>{desc}</li>
                  ))}
                </ul>
              </div>

              <p className="font-mono text-xs text-[var(--console-muted)] inline-flex items-center gap-1 pt-2 border-t">
                <MapPin className="w-3.5 h-3.5" />
                {edu.location}
              </p>
            </motion.article>
          );
        })}
      </div>
    </section>
  );
}
