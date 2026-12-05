import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  ArrowRight,
  CheckCircle2,
  ExternalLink,
  GitBranch,
  Github,
  Layers,
  Workflow,
} from 'lucide-react';
import { FEATURED_PROJECTS } from '../data/projects';

const STATUS_BADGE: Record<string, string> = {
  'Production / Verified':
    'bg-emerald-500/10 text-emerald-700 dark:text-emerald-300 border-emerald-500/20',
  'Active Development':
    'bg-amber-500/10 text-amber-700 dark:text-amber-300 border-amber-500/20',
  'Repository Initialized':
    'bg-sky-500/10 text-sky-700 dark:text-sky-300 border-sky-500/20',
};

export function Projects() {
  const [expandedArch, setExpandedArch] = useState<Record<string, boolean>>({
    'serverless-order-engine': true,
    cloudcart: true,
  });

  const toggleArch = (id: string) => {
    setExpandedArch((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  return (
    <section id="projects" className="py-24 sm:py-28 border-t border-zinc-200/80 dark:border-white/[0.06]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
          <div className="space-y-2 max-w-2xl">
            <p className="text-xs font-mono uppercase tracking-[0.2em] text-indigo-600 dark:text-indigo-400">
              04 / Featured Engineering Work
            </p>
            <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-zinc-950 dark:text-white">
              Systems &amp; AI Projects
            </h2>
            <p className="text-sm sm:text-base text-zinc-600 dark:text-zinc-400">
              Verified architectures across event-driven AWS pipelines, distributed Saga microservices, and applied machine learning.
            </p>
          </div>
          <a
            href="https://github.com/OmUgale3654"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 text-sm font-medium text-indigo-600 dark:text-indigo-400 hover:underline self-start md:self-auto"
          >
            <Github className="w-4 h-4" />
            <span>Explore GitHub Profile</span>
            <ExternalLink className="w-3.5 h-3.5" />
          </a>
        </div>

        <div className="space-y-8">
          {FEATURED_PROJECTS.map((project, idx) => {
            const isArchOpen = Boolean(expandedArch[project.id]);
            const badgeStyle = STATUS_BADGE[project.status] || STATUS_BADGE['Production / Verified'];

            return (
              <motion.article
                key={project.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-60px' }}
                transition={{ duration: 0.45, delay: idx * 0.04 }}
                className="group rounded-3xl bg-white dark:bg-[#0D0F16] border border-zinc-200/90 dark:border-white/[0.08] hover:border-indigo-500/35 transition-all shadow-sm overflow-hidden"
              >
                <div className="p-6 sm:p-8 lg:p-10 space-y-6">
                  {/* Top Header */}
                  <div className="flex flex-col lg:flex-row lg:items-start justify-between gap-4">
                    <div className="space-y-2">
                      <div className="flex flex-wrap items-center gap-2.5">
                        <span className="text-xs font-mono text-zinc-400 dark:text-zinc-500">
                          {String(idx + 1).padStart(2, '0')}
                        </span>
                        <span className={`px-2.5 py-0.5 rounded-full text-[11px] font-mono border ${badgeStyle}`}>
                          {project.status}
                        </span>
                      </div>
                      <h3 className="text-2xl sm:text-3xl font-bold tracking-tight text-zinc-950 dark:text-white">
                        {project.name}
                      </h3>
                      <p className="text-sm sm:text-base font-medium text-indigo-600 dark:text-indigo-300">
                        {project.tagline}
                      </p>
                    </div>

                    {/* Action Buttons */}
                    <div className="flex flex-wrap items-center gap-2.5 shrink-0">
                      {project.architecture && (
                        <button
                          type="button"
                          onClick={() => toggleArch(project.id)}
                          className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-medium bg-zinc-100 dark:bg-white/[0.05] text-zinc-800 dark:text-zinc-200 border border-zinc-200 dark:border-white/[0.1] hover:border-indigo-500/40 transition-colors"
                        >
                          <Workflow className="w-3.5 h-3.5 text-indigo-500" />
                          <span>{isArchOpen ? 'Hide Architecture' : 'View Architecture'}</span>
                        </button>
                      )}

                      <a
                        href={project.githubUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl text-xs font-semibold bg-zinc-900 text-white hover:bg-zinc-800 dark:bg-white/[0.08] dark:text-white dark:hover:bg-white/[0.14] border border-transparent dark:border-white/[0.1] transition-colors"
                      >
                        <GitBranch className="w-3.5 h-3.5" />
                        <span>GitHub Repo</span>
                        <ExternalLink className="w-3 h-3 opacity-70" />
                      </a>

                      {project.liveDemoUrl && (
                        <a
                          href={project.liveDemoUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl text-xs font-semibold bg-indigo-600 text-white hover:bg-indigo-500 transition-colors shadow-sm"
                        >
                          <span>Live Demo</span>
                          <ExternalLink className="w-3 h-3" />
                        </a>
                      )}
                    </div>
                  </div>

                  {/* Description */}
                  <p className="text-sm sm:text-base text-zinc-600 dark:text-zinc-400 leading-relaxed max-w-4xl">
                    {project.description}
                  </p>

                  {/* Architecture Diagram Panel */}
                  <AnimatePresence initial={false}>
                    {project.architecture && isArchOpen && (
                      <motion.div
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: 'auto' }}
                        exit={{ opacity: 0, height: 0 }}
                        transition={{ duration: 0.25 }}
                        className="overflow-hidden"
                      >
                        <div className="p-5 rounded-2xl bg-zinc-50 dark:bg-[#08090E] border border-zinc-200/80 dark:border-white/[0.07] space-y-4">
                          <div className="flex items-center gap-2 text-xs font-mono uppercase tracking-wider text-zinc-500 dark:text-zinc-400">
                            <Layers className="w-3.5 h-3.5 text-indigo-500" />
                            <span>{project.architecture.title}</span>
                          </div>
                          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-3 items-stretch">
                            {project.architecture.nodes.map((node, nodeIdx) => (
                              <div key={node.label} className="relative flex items-center gap-2">
                                <div className="w-full h-full p-3.5 rounded-xl bg-white dark:bg-[#11131C] border border-zinc-200 dark:border-white/[0.08] space-y-1">
                                  <div className="flex items-center justify-between gap-2">
                                    <span className="text-[10px] font-mono text-indigo-500">
                                      STAGE 0{nodeIdx + 1}
                                    </span>
                                  </div>
                                  <p className="text-xs font-semibold text-zinc-900 dark:text-zinc-100">
                                    {node.label}
                                  </p>
                                  <p className="text-[11px] text-zinc-500 dark:text-zinc-400 leading-snug">
                                    {node.detail}
                                  </p>
                                </div>
                                {nodeIdx < project.architecture!.nodes.length - 1 && (
                                  <ArrowRight className="hidden lg:block w-4 h-4 text-zinc-400 dark:text-zinc-600 shrink-0 -mr-1" />
                                )}
                              </div>
                            ))}
                          </div>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>

                  {/* Features & Verified Highlights */}
                  <div className="grid lg:grid-cols-12 gap-6 pt-1">
                    <div className={project.highlights ? 'lg:col-span-7 space-y-2.5' : 'lg:col-span-12 space-y-2.5'}>
                      <p className="text-xs font-mono uppercase tracking-wider text-zinc-500 dark:text-zinc-400">
                        Key Engineering Features
                      </p>
                      <ul className="space-y-2">
                        {project.features.map((feature) => (
                          <li
                            key={feature}
                            className="flex items-start gap-2.5 text-sm text-zinc-600 dark:text-zinc-400"
                          >
                            <CheckCircle2 className="w-4 h-4 text-indigo-500 shrink-0 mt-0.5" />
                            <span>{feature}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    {project.highlights && (
                      <div className="lg:col-span-5 space-y-2.5">
                        <p className="text-xs font-mono uppercase tracking-wider text-zinc-500 dark:text-zinc-400">
                          Verified Repository Benchmarks
                        </p>
                        <div className="space-y-2">
                          {project.highlights.map((metric) => (
                            <div
                              key={metric}
                              className="px-3.5 py-2.5 rounded-xl bg-emerald-500/[0.06] dark:bg-emerald-500/[0.08] border border-emerald-500/20 text-xs font-mono text-emerald-800 dark:text-emerald-200"
                            >
                              {metric}
                            </div>
                          ))}
                        </div>
                      </div>
                    )}
                  </div>

                  {/* Tech Badges */}
                  <div className="flex flex-wrap gap-2 pt-2 border-t border-zinc-200/70 dark:border-white/[0.06]">
                    {project.technologies.map((tech) => (
                      <span
                        key={tech}
                        className="px-2.5 py-1 rounded-md text-xs font-mono bg-zinc-100 dark:bg-white/[0.04] text-zinc-700 dark:text-zinc-300 border border-zinc-200/80 dark:border-white/[0.07]"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
