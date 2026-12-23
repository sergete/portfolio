import type { LucideIcon } from "lucide-react";

interface SectionHeaderProps {
  icon: LucideIcon;
  title: string;
  subtitle: string;
  actions?: React.ReactNode;
  compact?: boolean;
}

export function SectionHeader({
  icon: Icon,
  title,
  subtitle,
  actions,
  compact = false,
}: SectionHeaderProps) {
  return (
    <div className="flex flex-wrap items-center justify-between gap-2 pb-2 border-b shrink-0">
      <div className="flex items-center gap-2.5">
        <div className="p-2 rounded-lg bg-[var(--console-card)] border text-[var(--console-accent)]">
          <Icon className="w-5 h-5" />
        </div>
        <div>
          <h2
            className={`font-display font-bold leading-none ${
              compact ? "text-2xl" : "text-2xl sm:text-3xl"
            }`}
          >
            {title}
          </h2>
          <p className="font-mono text-[11px] text-[var(--console-muted)] mt-1">
            {subtitle}
          </p>
        </div>
      </div>
      {actions && <div className="flex items-center gap-2">{actions}</div>}
    </div>
  );
}
