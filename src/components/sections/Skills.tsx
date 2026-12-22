import { useState } from "react";
import { motion } from "framer-motion";
import { Terminal, Workflow } from "lucide-react";
import { FaAws, FaJava, FaDatabase, FaCode } from "react-icons/fa";
import { VscAzure, VscVscode } from "react-icons/vsc";
import {
  SiDocker,
  SiTerraform,
  SiGithubactions,
  SiPython,
  SiGit,
  SiLinux,
  SiGnubash,
  SiPostgresql,
  SiMongodb,
  SiMysql,
  SiJavascript,
  SiTypescript,
  SiReact,
  SiFastapi,
  SiDjango,
  SiOllama,
  SiLangchain,
  SiNeo4J,
  SiGooglecloud,
  SiPycharm,
} from "react-icons/si";
import { info } from "@/data/info";
import { useTheme } from "@/components/ThemeProvider";
import { playConsoleSound } from "@/lib/consoleAudio";

const iconMap: Record<string, React.ReactNode> = {
  AWS: <FaAws className="text-[#FF9900]" />,
  Azure: <VscAzure className="text-[#0078D4]" />,
  GCP: <SiGooglecloud className="text-[#4285F4]" />,
  Docker: <SiDocker className="text-[#2496ED]" />,
  Terraform: <SiTerraform className="text-[#7B42BC]" />,
  "Github actions": <SiGithubactions className="text-[#2088FF]" />,
  "Azure DevOps": <VscAzure className="text-[#0078D7]" />,
  "CI/CD": <SiGithubactions className="text-[#2088FF]" />,
  Python: <SiPython className="text-[#3776AB]" />,
  Java: <FaJava className="text-[#E76F00]" />,
  Git: <SiGit className="text-[#F05032]" />,
  Linux: <SiLinux className="text-[#FCC624]" />,
  Bash: <SiGnubash className="text-[#4EAA25]" />,
  FastAPI: <SiFastapi className="text-[#009688]" />,
  Django: <SiDjango className="text-[#44B78B]" />,
  Ollama: <SiOllama className="text-[var(--console-ink)]" />,
  LangChain: <SiLangchain className="text-[#22C55E]" />,
  LangGraph: <Workflow className="w-6 h-6 text-[#10B981]" />,
  ChromaDB: <FaDatabase className="text-[#CC2927]" />,
  MongoDB: <SiMongodb className="text-[#47A248]" />,
  Neo4j: <SiNeo4J className="text-[#018BFF]" />,
  PostgreSQL: <SiPostgresql className="text-[#4169E1]" />,
  MySQL: <SiMysql className="text-[#4479A1]" />,
  "SQL Server": <FaDatabase className="text-[#CC2927]" />,
  Oracle: <FaDatabase className="text-[#F80000]" />,
  PyCharm: <SiPycharm className="text-[#21D789]" />,
  VSCode: <VscVscode className="text-[#007ACC]" />,
  Antigravity: <FaCode className="text-[#FF4081]" />,
  JavaScript: <SiJavascript className="text-[#F7DF1E]" />,
  TypeScript: <SiTypescript className="text-[#3178C6]" />,
  React: <SiReact className="text-[#61DAFB]" />,
};

export function Skills() {
  const { isRetro, soundEnabled } = useTheme();
  const [selectedCategory, setSelectedCategory] = useState<string>("All");

  const categories = ["All", ...info.skills.map((c) => c.section)];
  const visibleGroups =
    selectedCategory === "All"
      ? info.skills
      : info.skills.filter((c) => c.section === selectedCategory);

  const handleFilter = (cat: string) => {
    setSelectedCategory(cat);
    playConsoleSound("move", soundEnabled);
  };

  return (
    <section id="skills" className="space-y-5">
      {/* Header */}
      <div className="flex flex-wrap items-center justify-between gap-2 pb-2 border-b">
        <div className="flex items-center gap-2.5">
          <div className="p-2 rounded-lg bg-[var(--console-card)] border text-[var(--console-accent)]">
            <Terminal className="w-5 h-5" />
          </div>
          <div>
            <h2 className="font-display text-2xl sm:text-3xl font-bold leading-none">
              Technical Skills
            </h2>
            <p className="font-mono text-[11px] text-[var(--console-muted)] mt-1">
              INVENTORY · {info.skills.length} EQUIPPED CLASSES
            </p>
          </div>
        </div>
      </div>

      {/* Filter Pills */}
      <div className="flex flex-wrap gap-1.5">
        {categories.map((cat) => {
          const active = selectedCategory === cat;
          return (
            <button
              key={cat}
              type="button"
              onClick={() => handleFilter(cat)}
              className={`px-2.5 py-1 text-xs font-mono font-medium border transition-all cursor-pointer ${
                isRetro ? "rounded-sm" : "rounded-lg"
              } ${
                active
                  ? "bg-[var(--console-accent)] text-[var(--console-accent-ink)] border-[var(--console-accent)]"
                  : "bg-[var(--console-card)] text-[var(--console-muted)] hover:text-[var(--console-ink)] hover:border-[var(--console-accent)]"
              }`}
            >
              {cat}
            </button>
          );
        })}
      </div>

      {/* Inventory Groups */}
      <div className="space-y-5">
        {visibleGroups.map((category) => (
          <div key={category.section} className="space-y-2.5">
            <h3 className="font-mono text-xs uppercase tracking-wider text-[var(--console-muted)] flex items-center gap-2">
              <span className="w-1.5 h-1.5 rounded-full bg-[var(--console-accent)]" />
              {category.section}
            </h3>

            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-3">
              {category.skills.map((skill, idx) => (
                <motion.div
                  key={`${category.section}-${skill}`}
                  initial={{ opacity: 0, scale: 0.96 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.2, delay: idx * 0.03 }}
                  className={`flex items-center gap-3 p-3 border bg-[var(--console-card)] hover:border-[var(--console-accent)] transition-all group ${
                    isRetro ? "rounded-md" : "rounded-xl"
                  }`}
                >
                  <div className="text-2xl w-10 h-10 rounded-lg bg-[var(--console-screen)] border flex items-center justify-center shrink-0 group-hover:scale-110 transition-transform">
                    {iconMap[skill] || (
                      <Terminal className="w-5 h-5 text-[var(--console-muted)]" />
                    )}
                  </div>
                  <span className="font-display font-semibold text-xs sm:text-sm leading-tight truncate">
                    {skill}
                  </span>
                </motion.div>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
