import { motion } from "framer-motion";
import { Award, ShieldCheck } from "lucide-react";
import { info } from "@/data/info";
import { useTheme } from "@/components/ThemeProvider";

export function Certifications() {
  const { isRetro } = useTheme();

  return (
    <section id="certifications" className="space-y-4">
      <div className="flex items-center gap-2.5 pb-2 border-b">
        <div className="p-2 rounded-lg bg-[var(--console-card)] border text-[var(--console-accent)]">
          <Award className="w-5 h-5" />
        </div>
        <div>
          <h2 className="font-display text-2xl sm:text-3xl font-bold leading-none">
            Certifications
          </h2>
          <p className="font-mono text-[11px] text-[var(--console-muted)] mt-1">
            VERIFIED BADGES & TROPHIES
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5">
        {info.certifications.map((cert, index) => (
          <motion.article
            key={cert.name}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.25, delay: index * 0.06 }}
            className={`p-4 sm:p-5 border bg-[var(--console-card)] hover:border-[var(--console-accent)] transition-colors flex items-start gap-3.5 ${
              isRetro ? "rounded-md" : "rounded-xl"
            }`}
          >
            <div className="p-2.5 rounded-xl bg-[#FF9900]/15 text-[#FF9900] border border-[#FF9900]/30 shrink-0">
              <ShieldCheck className="w-6 h-6" />
            </div>
            <div className="space-y-1.5 min-w-0">
              <h3 className="font-display text-base sm:text-lg font-bold leading-snug">
                {cert.name}
              </h3>
              <span className="inline-block font-mono text-[11px] px-2 py-0.5 rounded bg-[var(--console-surface)] text-[var(--console-accent)]">
                {cert.startDate} – {cert.endDate}
              </span>
              <p className="text-xs sm:text-sm text-[var(--console-muted)]">
                {cert.description.join(" · ")}
              </p>
            </div>
          </motion.article>
        ))}
      </div>
    </section>
  );
}
