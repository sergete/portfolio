import { motion } from "framer-motion";
import { Linkedin, Github, Send, ExternalLink } from "lucide-react";
import { info } from "@/data/info";
import { useTheme } from "@/components/ThemeProvider";

export function Contact() {
  const { isRetro } = useTheme();

  return (
    <section id="contact" className="space-y-6">
      <div className="flex items-center gap-2.5 pb-2 border-b">
        <div className="p-2 rounded-lg bg-[var(--console-card)] border text-[var(--console-accent)]">
          <Send className="w-5 h-5" />
        </div>
        <div>
          <h2 className="font-display text-2xl sm:text-3xl font-bold leading-none">
            Get In Touch
          </h2>
          <p className="font-mono text-[11px] text-[var(--console-muted)] mt-1">
            CO-OP LOBBY · OPEN FOR OPPORTUNITIES
          </p>
        </div>
      </div>

      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.25 }}
        className={`p-6 sm:p-8 border bg-[var(--console-card)] text-center space-y-6 ${
          isRetro ? "rounded-md" : "rounded-2xl"
        }`}
      >
        <p className="text-sm sm:text-base text-[var(--console-muted)] max-w-xl mx-auto leading-relaxed">
          I&apos;m always open for exciting Cloud, DevOps &amp; AI engineering
          challenges and collaborations. Whether you have a project in mind or
          just want to say hi, let&apos;s connect!
        </p>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 max-w-lg mx-auto">
          <a
            href={info.socialMedia.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className={`flex items-center justify-between gap-3 p-4 border bg-[var(--console-screen)] hover:border-[var(--console-blue)] transition-all group ${
              isRetro ? "rounded-md" : "rounded-xl"
            }`}
          >
            <div className="flex items-center gap-3">
              <div className="p-2 rounded-lg bg-[#0A66C2]/15 text-[#0A66C2]">
                <Linkedin className="w-5 h-5" />
              </div>
              <div className="text-left">
                <p className="font-display font-bold text-sm">LinkedIn</p>
                <p className="font-mono text-[11px] text-[var(--console-muted)]">
                  Connect professionally
                </p>
              </div>
            </div>
            <ExternalLink className="w-4 h-4 text-[var(--console-muted)] group-hover:text-[var(--console-accent)] transition-colors" />
          </a>

          {info.socialMedia.github && (
            <a
              href={info.socialMedia.github}
              target="_blank"
              rel="noopener noreferrer"
              className={`flex items-center justify-between gap-3 p-4 border bg-[var(--console-screen)] hover:border-[var(--console-accent)] transition-all group ${
                isRetro ? "rounded-md" : "rounded-xl"
              }`}
            >
              <div className="flex items-center gap-3">
                <div className="p-2 rounded-lg bg-[var(--console-surface)] text-[var(--console-ink)]">
                  <Github className="w-5 h-5" />
                </div>
                <div className="text-left">
                  <p className="font-display font-bold text-sm">GitHub</p>
                  <p className="font-mono text-[11px] text-[var(--console-muted)]">
                    @sergete
                  </p>
                </div>
              </div>
              <ExternalLink className="w-4 h-4 text-[var(--console-muted)] group-hover:text-[var(--console-accent)] transition-colors" />
            </a>
          )}
        </div>

        <div className="pt-2 flex flex-col items-center gap-3">
          <p className="font-mono text-[11px] text-[var(--console-muted)]">
            &copy; {new Date().getFullYear()} {info.name} · Built like a console
          </p>
        </div>
      </motion.div>
    </section>
  );
}
