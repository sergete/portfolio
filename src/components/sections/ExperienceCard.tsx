import { motion } from "framer-motion";
import { Calendar, MapPin } from "lucide-react";

export interface ExperienceItem {
  name: string;
  position: string;
  location: string;
  startDate: string;
  endDate: string;
  description: string[];
}

interface ExperienceCardProps {
  job: ExperienceItem;
  levelNum: number;
  isRetro: boolean;
  compact?: boolean;
  selected?: boolean;
  onClick?: () => void;
  className?: string;
}

export function ExperienceCard({
  job,
  levelNum,
  isRetro,
  compact = false,
  selected = true,
  onClick,
  className = "",
}: ExperienceCardProps) {
  const isCurrent = job.endDate.toLowerCase().includes("current");

  return (
    <motion.article
      initial={{ opacity: 0, y: compact ? 0 : 8, x: compact ? 16 : 0 }}
      animate={{ opacity: 1, y: 0, x: 0 }}
      transition={{ duration: 0.2 }}
      onClick={onClick}
      className={`border bg-[var(--console-card)] flex flex-col transition-all ${
        compact ? "p-5 justify-between gap-3 overflow-hidden" : "p-4 sm:p-5 gap-3.5"
      } ${isRetro ? "rounded-md" : "rounded-2xl"} ${
        !compact && !selected ? "opacity-75 hover:opacity-100" : ""
      } ${!compact && selected ? "border-[var(--console-accent)] shadow-md" : ""} ${className}`}
    >
      <div className={compact ? "space-y-2.5 min-h-0" : "space-y-1.5"}>
        <div className="flex flex-wrap items-center gap-2">
          <span className="font-mono text-[10px] font-bold px-2 py-0.5 rounded bg-[var(--console-surface)] text-[var(--console-accent)]">
            LVL 0{levelNum}
          </span>
          {isCurrent && (
            <span className="font-mono text-[10px] font-bold px-2 py-0.5 rounded bg-emerald-500/15 text-emerald-400 border border-emerald-500/30">
              ACTIVE
            </span>
          )}
          <span className="font-mono text-[11px] text-[var(--console-muted)] inline-flex items-center gap-1">
            <Calendar className="w-3 h-3" />
            {job.startDate} – {job.endDate}
          </span>
        </div>

        <div>
          <h3
            className={`font-display font-bold leading-snug ${
              compact ? "text-lg" : "text-lg sm:text-xl"
            }`}
          >
            {job.position}
          </h3>
          <div
            className={`flex flex-wrap items-center gap-x-3 gap-y-0.5 text-[var(--console-muted)] ${
              compact ? "text-xs mt-0.5" : "text-xs sm:text-sm mt-1"
            }`}
          >
            <span className="font-semibold text-[var(--console-ink)]/90">
              {job.name}
            </span>
            <span className="inline-flex items-center gap-1">
              <MapPin className={compact ? "w-3 h-3" : "w-3.5 h-3.5"} />
              {job.location}
            </span>
          </div>
        </div>

        <ul
          className={`border-t text-[var(--console-muted)] ${
            compact
              ? "space-y-1.5 pt-2 text-xs sm:text-[13px]"
              : "space-y-2 pt-3 text-xs sm:text-sm"
          }`}
        >
          {job.description.map((desc, i) => (
            <li
              key={i}
              className={`flex items-start ${
                compact ? "gap-2 leading-snug" : "gap-2.5 leading-relaxed"
              }`}
            >
              <span
                className={`text-[var(--console-accent)] font-mono mt-0.5 shrink-0 ${
                  compact ? "text-[11px]" : "text-xs"
                }`}
              >
                ▸
              </span>
              <span>{desc}</span>
            </li>
          ))}
        </ul>
      </div>
    </motion.article>
  );
}
