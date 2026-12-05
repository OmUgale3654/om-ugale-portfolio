import { motion } from 'framer-motion';
import {
  ArrowRight,
  Award,
  Download,
  ExternalLink,
  Github,
  Linkedin,
  Mail,
  ShieldCheck,
} from 'lucide-react';
import { PROFILE } from '../data/profile';

interface HeroProps {
  certCount: number;
  onOpenResume: () => void;
}

export function Hero({ certCount, onOpenResume }: HeroProps) {
  return (
    <section
      id="top"
      className="relative min-h-[92vh] flex items-center pt-28 pb-20 overflow-hidden bg-engineering-grid"
    >
      {/* Subtle Ambient Spotlight */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-40 left-1/2 -translate-x-1/2 w-[900px] h-[520px] rounded-full bg-indigo-500/15 dark:bg-indigo-500/12 blur-[130px]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-0 right-0 w-[520px] h-[420px] rounded-full bg-sky-500/10 dark:bg-sky-500/[0.08] blur-[120px]"
      />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
        <div className="grid lg:grid-cols-12 gap-12 lg:gap-10 items-center">
          {/* Left Content */}
          <div className="lg:col-span-7 space-y-7">
            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45 }}
              className="inline-flex items-center gap-2.5 px-3.5 py-1.5 rounded-full bg-white/80 dark:bg-white/[0.04] border border-zinc-200 dark:border-white/[0.1] shadow-sm"
            >
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
                <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500" />
              </span>
              <span className="text-xs font-mono text-zinc-700 dark:text-zinc-300">
                {PROFILE.role} · {PROFILE.organization}
              </span>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.08 }}
              className="space-y-4"
            >
              <h1 className="text-4xl sm:text-6xl lg:text-[64px] font-extrabold tracking-tight leading-[1.04] text-zinc-950 dark:text-white">
                {PROFILE.displayName}
              </h1>
              <p className="text-lg sm:text-xl font-medium bg-gradient-to-r from-indigo-600 via-sky-600 to-indigo-500 dark:from-indigo-300 dark:via-sky-300 dark:to-emerald-300 bg-clip-text text-transparent">
                {PROFILE.title}
              </p>
            </motion.div>

            <motion.p
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.16 }}
              className="text-base sm:text-lg text-zinc-600 dark:text-zinc-400 leading-relaxed max-w-2xl"
            >
              {PROFILE.intro}
            </motion.p>

            {/* Primary & Secondary Action Buttons */}
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.24 }}
              className="flex flex-wrap items-center gap-3 pt-1"
            >
              <a
                href="#projects"
                className="inline-flex items-center gap-2 px-5 py-3 rounded-xl text-sm font-semibold bg-zinc-950 text-white hover:bg-zinc-800 dark:bg-white dark:text-zinc-950 dark:hover:bg-zinc-200 transition-all shadow-sm hover:-translate-y-0.5"
              >
                <span>View My Projects</span>
                <ArrowRight className="w-4 h-4" />
              </a>

              <a
                href="#certifications"
                className="inline-flex items-center gap-2 px-5 py-3 rounded-xl text-sm font-semibold bg-indigo-600/10 text-indigo-700 hover:bg-indigo-600/15 dark:bg-indigo-500/15 dark:text-indigo-300 dark:hover:bg-indigo-500/25 border border-indigo-500/25 transition-all hover:-translate-y-0.5"
              >
                <Award className="w-4 h-4" />
                <span>Explore Certifications</span>
                <span className="ml-0.5 px-1.5 py-0.5 text-[11px] font-mono rounded-md bg-indigo-500/20">
                  {certCount}
                </span>
              </a>

              <button
                type="button"
                onClick={onOpenResume}
                className="inline-flex items-center gap-2 px-4 py-3 rounded-xl text-sm font-medium bg-white dark:bg-white/[0.04] text-zinc-800 dark:text-zinc-200 border border-zinc-200 dark:border-white/[0.1] hover:border-zinc-300 dark:hover:border-white/[0.2] transition-all hover:-translate-y-0.5"
              >
                <Download className="w-4 h-4 text-zinc-500 dark:text-zinc-400" />
                <span>Download Resume</span>
              </button>

              <a
                href="#contact"
                className="inline-flex items-center gap-2 px-4 py-3 rounded-xl text-sm font-medium bg-white dark:bg-white/[0.04] text-zinc-800 dark:text-zinc-200 border border-zinc-200 dark:border-white/[0.1] hover:border-zinc-300 dark:hover:border-white/[0.2] transition-all hover:-translate-y-0.5"
              >
                <Mail className="w-4 h-4 text-zinc-500 dark:text-zinc-400" />
                <span>Contact Me</span>
              </a>
            </motion.div>

            {/* Social Row */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.5, delay: 0.32 }}
              className="flex items-center gap-3 pt-2"
            >
              <a
                href={PROFILE.links.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Om Ugale on LinkedIn"
                className="inline-flex items-center gap-2 px-3.5 py-2 rounded-lg text-xs font-medium text-zinc-600 dark:text-zinc-300 bg-white/80 dark:bg-white/[0.03] border border-zinc-200 dark:border-white/[0.08] hover:border-indigo-500/40 hover:text-indigo-600 dark:hover:text-indigo-300 transition-colors"
              >
                <Linkedin className="w-4 h-4" />
                <span>LinkedIn</span>
                <ExternalLink className="w-3 h-3 opacity-60" />
              </a>

              <a
                href={PROFILE.links.github}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Om Ugale on GitHub"
                className="inline-flex items-center gap-2 px-3.5 py-2 rounded-lg text-xs font-medium text-zinc-600 dark:text-zinc-300 bg-white/80 dark:bg-white/[0.03] border border-zinc-200 dark:border-white/[0.08] hover:border-indigo-500/40 hover:text-indigo-600 dark:hover:text-indigo-300 transition-colors"
              >
                <Github className="w-4 h-4" />
                <span>GitHub</span>
                <ExternalLink className="w-3 h-3 opacity-60" />
              </a>
            </motion.div>
          </div>

          {/* Right Portrait & Verified Cloud Credential Card */}
          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: 18 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.15 }}
            className="lg:col-span-5 flex justify-center lg:justify-end"
          >
            <div className="relative w-full max-w-[380px]">
              {/* Glow backdrop */}
              <div
                aria-hidden="true"
                className="absolute -inset-2 rounded-3xl bg-gradient-to-tr from-indigo-500/20 via-sky-500/10 to-emerald-500/15 blur-2xl opacity-80"
              />

              <div className="relative rounded-3xl overflow-hidden bg-gradient-to-b from-zinc-100 to-zinc-200/80 dark:from-[#12151F] dark:to-[#0A0B10] border border-zinc-200/90 dark:border-white/[0.1] shadow-2xl">
                {/* Architectural header bar */}
                <div className="flex items-center justify-between px-5 py-3.5 border-b border-zinc-200/80 dark:border-white/[0.07] bg-white/60 dark:bg-white/[0.02]">
                  <div className="flex items-center gap-1.5">
                    <span className="w-2.5 h-2.5 rounded-full bg-zinc-300 dark:bg-white/15" />
                    <span className="w-2.5 h-2.5 rounded-full bg-zinc-300 dark:bg-white/15" />
                    <span className="w-2.5 h-2.5 rounded-full bg-zinc-300 dark:bg-white/15" />
                  </div>
                  <span className="text-[11px] font-mono text-zinc-500 dark:text-zinc-400">
                    profile://om-ugale
                  </span>
                </div>

                {/* Portrait */}
                <div className="relative pt-6 px-6 flex justify-center bg-gradient-to-b from-indigo-500/[0.04] to-transparent">
                  <img
                    src={PROFILE.avatarUrl}
                    alt="Om Ugale — Product Engineer"
                    className="w-64 sm:w-72 h-auto object-contain drop-shadow-[0_18px_35px_rgba(0,0,0,0.35)] select-none"
                  />
                </div>

                {/* Footer Credential Strip */}
                <div className="p-4 bg-white/90 dark:bg-[#0C0E14]/95 border-t border-zinc-200/80 dark:border-white/[0.08] space-y-3">
                  <a
                    href={PROFILE.links.credlyAws}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center justify-between gap-3 p-3 rounded-xl bg-amber-500/10 hover:bg-amber-500/15 border border-amber-500/25 transition-colors group"
                  >
                    <div className="flex items-center gap-2.5 min-w-0">
                      <div className="p-2 rounded-lg bg-amber-500/15 text-amber-600 dark:text-amber-300 shrink-0">
                        <ShieldCheck className="w-4 h-4" />
                      </div>
                      <div className="min-w-0">
                        <p className="text-xs font-semibold text-zinc-900 dark:text-zinc-100 truncate">
                          AWS Solutions Architect – Associate
                        </p>
                        <p className="text-[11px] font-mono text-amber-700 dark:text-amber-300/90">
                          Verify Credly Badge
                        </p>
                      </div>
                    </div>
                    <ExternalLink className="w-3.5 h-3.5 text-amber-600 dark:text-amber-300 shrink-0 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
                  </a>

                  <div className="flex items-center justify-between text-[11px] font-mono text-zinc-500 dark:text-zinc-400 px-1">
                    <span>Banking Systems</span>
                    <span>•</span>
                    <span>Cloud-Native</span>
                    <span>•</span>
                    <span>GenAI &amp; RAG</span>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
