import { useRef, useState } from "react";
import { motion } from "framer-motion";
import {
  Briefcase,
  MapPin,
  Calendar,
  ChevronLeft,
  ChevronRight,
} from "lucide-react";
import { info } from "@/data/info";
import { useTheme } from "@/components/ThemeProvider";
import { playConsoleSound } from "@/lib/consoleAudio";

interface ExperienceProps {
  tvMode?: boolean;
}

const ITEMS_PER_TV_PAGE = 2;

export function Experience({ tvMode = false }: ExperienceProps) {
  const { isRetro, soundEnabled } = useTheme();
  const [activeCard, setActiveCard] = useState(0);
  const [tvPage, setTvPage] = useState(0);
  const carouselRef = useRef<HTMLDivElement>(null);

  const totalJobs = info.experience.length;
  const totalTvPages = Math.ceil(totalJobs / ITEMS_PER_TV_PAGE);

  // Console / Mobile horizontal carousel navigation
  const scrollToCard = (index: number) => {
    const clamped = Math.max(0, Math.min(totalJobs - 1, index));
    setActiveCard(clamped);
    playConsoleSound("move", soundEnabled);
    const container = carouselRef.current;
    if (!container) return;
    const cardEl = container.children[clamped] as HTMLElement | undefined;
    cardEl?.scrollIntoView({
      behavior: "smooth",
      inline: "center",
      block: "nearest",
    });
  };

  const handleCarouselScroll = () => {
    const container = carouselRef.current;
    if (!container) return;
    const center = container.scrollLeft + container.clientWidth / 2;
    let closestIdx = 0;
    let minDist = Infinity;
    Array.from(container.children).forEach((child, idx) => {
      const el = child as HTMLElement;
      const elCenter = el.offsetLeft + el.clientWidth / 2;
      const dist = Math.abs(center - elCenter);
      if (dist < minDist) {
        minDist = dist;
        closestIdx = idx;
      }
    });
    if (closestIdx !== activeCard) {
      setActiveCard(closestIdx);
    }
  };

  // TV Mode paginated view (fits inside screen without vertical scroll)
  const changeTvPage = (next: number) => {
    const clamped = Math.max(0, Math.min(totalTvPages - 1, next));
    if (clamped !== tvPage) {
      setTvPage(clamped);
      playConsoleSound("move", soundEnabled);
    }
  };

  if (tvMode) {
    const pageJobs = info.experience.slice(
      tvPage * ITEMS_PER_TV_PAGE,
      tvPage * ITEMS_PER_TV_PAGE + ITEMS_PER_TV_PAGE
    );

    return (
      <section
        id="experience"
        className="flex-1 flex flex-col justify-between gap-4 min-h-0 h-full"
      >
        {/* Header with TV Pagination Controls */}
        <div className="flex flex-wrap items-center justify-between gap-3 pb-2 border-b shrink-0">
          <div className="flex items-center gap-2.5">
            <div className="p-2 rounded-lg bg-[var(--console-card)] border text-[var(--console-accent)]">
              <Briefcase className="w-5 h-5" />
            </div>
            <div>
              <h2 className="font-display text-2xl font-bold leading-none">
                Experience
              </h2>
              <p className="font-mono text-[11px] text-[var(--console-muted)] mt-1">
                QUEST LOG · PAGE 0{tvPage + 1} / 0{totalTvPages}
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => changeTvPage(tvPage - 1)}
              disabled={tvPage === 0}
              aria-label="Previous experience page"
              className={`inline-flex items-center gap-1 px-3 py-1.5 text-xs font-mono border bg-[var(--console-card)] transition-all cursor-pointer disabled:opacity-35 disabled:cursor-not-allowed hover:border-[var(--console-accent)] ${
                isRetro ? "rounded-sm" : "rounded-lg"
              }`}
            >
              <ChevronLeft className="w-4 h-4" />
              Prev
            </button>

            <div className="flex items-center gap-1.5 px-1">
              {Array.from({ length: totalTvPages }).map((_, idx) => (
                <button
                  key={idx}
                  type="button"
                  onClick={() => changeTvPage(idx)}
                  aria-label={`Page ${idx + 1}`}
                  className={`h-2 transition-all cursor-pointer rounded-full ${
                    idx === tvPage
                      ? "w-6 bg-[var(--console-accent)]"
                      : "w-2 bg-[var(--console-surface)] hover:bg-[var(--console-muted)]"
                  }`}
                />
              ))}
            </div>

            <button
              type="button"
              onClick={() => changeTvPage(tvPage + 1)}
              disabled={tvPage === totalTvPages - 1}
              aria-label="Next experience page"
              className={`inline-flex items-center gap-1 px-3 py-1.5 text-xs font-mono border bg-[var(--console-card)] transition-all cursor-pointer disabled:opacity-35 disabled:cursor-not-allowed hover:border-[var(--console-accent)] ${
                isRetro ? "rounded-sm" : "rounded-lg"
              }`}
            >
              Next
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Paginated Grid fitting within viewport without vertical scroll */}
        <div className="flex-1 min-h-0 grid grid-cols-1 md:grid-cols-2 gap-4 items-stretch">
          {pageJobs.map((job, localIdx) => {
            const globalIndex = tvPage * ITEMS_PER_TV_PAGE + localIdx;
            const levelNum = totalJobs - globalIndex;
            const isCurrent = job.endDate.toLowerCase().includes("current");

            return (
              <motion.article
                key={`${job.name}-${job.startDate}`}
                initial={{ opacity: 0, x: 16 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.2 }}
                className={`border bg-[var(--console-card)] p-5 flex flex-col justify-between gap-3 overflow-hidden ${
                  isRetro ? "rounded-md" : "rounded-2xl"
                }`}
              >
                <div className="space-y-2.5 min-h-0">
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
                    <h3 className="font-display text-lg font-bold leading-snug">
                      {job.position}
                    </h3>
                    <div className="flex flex-wrap items-center gap-x-3 gap-y-0.5 text-xs text-[var(--console-muted)] mt-0.5">
                      <span className="font-semibold text-[var(--console-ink)]/90">
                        {job.name}
                      </span>
                      <span className="inline-flex items-center gap-1">
                        <MapPin className="w-3 h-3" />
                        {job.location}
                      </span>
                    </div>
                  </div>

                  <ul className="space-y-1.5 pt-2 border-t text-xs sm:text-[13px] text-[var(--console-muted)]">
                    {job.description.map((desc, i) => (
                      <li
                        key={i}
                        className="flex items-start gap-2 leading-snug"
                      >
                        <span className="text-[var(--console-accent)] font-mono text-[11px] mt-0.5 shrink-0">
                          ▸
                        </span>
                        <span>{desc}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </motion.article>
            );
          })}
        </div>
      </section>
    );
  }

  // Console / Mobile Mode: Horizontal Swipeable Carousel with Left/Right Buttons
  return (
    <section id="experience" className="space-y-4">
      {/* Header + Carousel Controls */}
      <div className="flex flex-wrap items-center justify-between gap-2 pb-2 border-b">
        <div className="flex items-center gap-2.5">
          <div className="p-2 rounded-lg bg-[var(--console-card)] border text-[var(--console-accent)]">
            <Briefcase className="w-5 h-5" />
          </div>
          <div>
            <h2 className="font-display text-2xl sm:text-3xl font-bold leading-none">
              Experience
            </h2>
            <p className="font-mono text-[11px] text-[var(--console-muted)] mt-1">
              QUEST LOG · MISSION 0{activeCard + 1} / 0{totalJobs}
            </p>
          </div>
        </div>

        {/* Left / Right Movement Buttons */}
        <div className="flex items-center gap-1.5">
          <button
            type="button"
            onClick={() => scrollToCard(activeCard - 1)}
            disabled={activeCard === 0}
            aria-label="Previous mission"
            className={`p-2 border bg-[var(--console-card)] hover:border-[var(--console-accent)] transition-all cursor-pointer disabled:opacity-35 disabled:cursor-not-allowed active:scale-95 ${
              isRetro ? "rounded-sm" : "rounded-lg"
            }`}
          >
            <ChevronLeft className="w-4 h-4" />
          </button>
          <button
            type="button"
            onClick={() => scrollToCard(activeCard + 1)}
            disabled={activeCard === totalJobs - 1}
            aria-label="Next mission"
            className={`p-2 border bg-[var(--console-card)] hover:border-[var(--console-accent)] transition-all cursor-pointer disabled:opacity-35 disabled:cursor-not-allowed active:scale-95 ${
              isRetro ? "rounded-sm" : "rounded-lg"
            }`}
          >
            <ChevronRight className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* Horizontal Carousel (Touch Swipe + Snap, centered first & last cards) */}
      <div
        ref={carouselRef}
        onScroll={handleCarouselScroll}
        className="flex gap-4 overflow-x-auto snap-x snap-mandatory touch-pan-x no-scrollbar pb-2 px-[4%] sm:px-[9%] md:px-[11%] scroll-smooth"
      >
        {info.experience.map((job, index) => {
          const isCurrent = job.endDate.toLowerCase().includes("current");
          const levelNum = totalJobs - index;
          const isSelected = index === activeCard;

          return (
            <motion.article
              key={`${job.name}-${job.startDate}`}
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.2 }}
              onClick={() => scrollToCard(index)}
              className={`snap-center shrink-0 w-[92%] sm:w-[82%] md:w-[78%] border bg-[var(--console-card)] p-4 sm:p-5 flex flex-col gap-3.5 transition-all cursor-pointer ${
                isRetro ? "rounded-md" : "rounded-2xl"
              } ${
                isSelected
                  ? "border-[var(--console-accent)] shadow-md"
                  : "opacity-75 hover:opacity-100"
              }`}
            >
              <div className="space-y-1.5">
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

                <h3 className="font-display text-lg sm:text-xl font-bold leading-snug">
                  {job.position}
                </h3>

                <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs sm:text-sm text-[var(--console-muted)]">
                  <span className="font-semibold text-[var(--console-ink)]/90">
                    {job.name}
                  </span>
                  <span className="inline-flex items-center gap-1">
                    <MapPin className="w-3.5 h-3.5" />
                    {job.location}
                  </span>
                </div>
              </div>

              <div className="pt-3 border-t">
                <ul className="space-y-2 text-xs sm:text-sm text-[var(--console-muted)]">
                  {job.description.map((desc, i) => (
                    <li
                      key={i}
                      className="flex items-start gap-2.5 leading-relaxed"
                    >
                      <span className="text-[var(--console-accent)] font-mono text-xs mt-0.5 shrink-0">
                        ▸
                      </span>
                      <span>{desc}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </motion.article>
          );
        })}
      </div>

      {/* Bottom Carousel Indicators */}
      <div className="flex items-center justify-center gap-2 pt-1">
        {info.experience.map((job, idx) => (
          <button
            key={job.name + job.startDate}
            type="button"
            onClick={() => scrollToCard(idx)}
            aria-label={`Go to ${job.name}`}
            className={`h-2 rounded-full transition-all cursor-pointer ${
              idx === activeCard
                ? "w-7 bg-[var(--console-accent)]"
                : "w-2 bg-[var(--console-surface)] hover:bg-[var(--console-muted)]"
            }`}
          />
        ))}
      </div>
    </section>
  );
}
