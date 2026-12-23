import { useRef, useState } from "react";
import { Briefcase, ChevronLeft, ChevronRight } from "lucide-react";
import { info } from "@/data/info";
import { useTheme } from "@/hooks/useTheme";
import { playConsoleSound } from "@/lib/consoleAudio";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { ExperienceCard } from "@/components/sections/ExperienceCard";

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

  const scrollToCard = (index: number) => {
    const clamped = Math.max(0, Math.min(totalJobs - 1, index));
    setActiveCard(clamped);
    playConsoleSound("move", soundEnabled);
    const cardEl = carouselRef.current?.children[clamped] as
      | HTMLElement
      | undefined;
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
      const dist = Math.abs(center - (el.offsetLeft + el.clientWidth / 2));
      if (dist < minDist) {
        minDist = dist;
        closestIdx = idx;
      }
    });
    if (closestIdx !== activeCard) setActiveCard(closestIdx);
  };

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
        <SectionHeader
          icon={Briefcase}
          title="Experience"
          subtitle={`QUEST LOG · PAGE 0${tvPage + 1} / 0${totalTvPages}`}
          compact
          actions={
            <>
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
            </>
          }
        />

        <div className="flex-1 min-h-0 grid grid-cols-1 md:grid-cols-2 gap-4 items-stretch">
          {pageJobs.map((job, localIdx) => (
            <ExperienceCard
              key={`${job.name}-${job.startDate}`}
              job={job}
              levelNum={totalJobs - (tvPage * ITEMS_PER_TV_PAGE + localIdx)}
              isRetro={isRetro}
              compact
            />
          ))}
        </div>
      </section>
    );
  }

  return (
    <section id="experience" className="space-y-4">
      <SectionHeader
        icon={Briefcase}
        title="Experience"
        subtitle={`QUEST LOG · MISSION 0${activeCard + 1} / 0${totalJobs}`}
        actions={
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
        }
      />

      <div
        ref={carouselRef}
        onScroll={handleCarouselScroll}
        className="flex gap-4 overflow-x-auto snap-x snap-mandatory touch-pan-x no-scrollbar pb-2 px-[4%] sm:px-[9%] md:px-[11%] scroll-smooth"
      >
        {info.experience.map((job, index) => (
          <ExperienceCard
            key={`${job.name}-${job.startDate}`}
            job={job}
            levelNum={totalJobs - index}
            isRetro={isRetro}
            selected={index === activeCard}
            onClick={() => scrollToCard(index)}
            className="snap-center shrink-0 w-[92%] sm:w-[82%] md:w-[78%] cursor-pointer"
          />
        ))}
      </div>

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
