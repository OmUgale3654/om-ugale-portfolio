import { motion } from 'framer-motion';
import { Briefcase, CheckCircle2 } from 'lucide-react';
import { PROFILE } from '../data/profile';

export function Experience() {
  return (
    <section id="experience" className="py-24 sm:py-28 border-t border-zinc-200/80 dark:border-white/[0.06]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        <div className="space-y-2 max-w-2xl">
          <p className="text-xs font-mono uppercase tracking-[0.2em] text-indigo-600 dark:text-indigo-400">
            03 / Professional Experience
          </p>
          <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-zinc-950 dark:text-white">
            Enterprise Engineering Experience
          </h2>
          <p className="text-sm sm:text-base text-zinc-600 dark:text-zinc-400">
            Delivering dependable backend workflows, cloud-native services, and production banking systems.
          </p>
        </div>

        <div className="relative pl-6 sm:pl-10 border-l border-zinc-200 dark:border-white/[0.1] space-y-8">
          {PROFILE.experience.map((exp, idx) => (
            <motion.div
              key={`${exp.organization}-${exp.role}`}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-60px' }}
              transition={{ duration: 0.45, delay: idx * 0.06 }}
              className="relative"
            >
              {/* Timeline node */}
              <div
                className={`absolute -left-[33px] sm:-left-[49px] top-1.5 w-4 h-4 rounded-full ring-4 ring-zinc-50 dark:ring-[#07080B] ${
                  idx === 0 ? 'bg-indigo-500' : 'bg-sky-500'
                }`}
              />

              <div className="p-6 sm:p-8 rounded-2xl bg-white dark:bg-[#0D0F16] border border-zinc-200/90 dark:border-white/[0.08] shadow-sm space-y-6">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-5 border-b border-zinc-200/80 dark:border-white/[0.07]">
                  <div className="flex items-start gap-3.5">
                    <div className="p-3 rounded-xl bg-indigo-500/10 text-indigo-600 dark:text-indigo-400 border border-indigo-500/20">
                      <Briefcase className="w-5 h-5" />
                    </div>
                    <div>
                      <h3 className="text-xl font-bold text-zinc-950 dark:text-white">
                        {exp.role}
                      </h3>
                      <p className="text-sm font-medium text-indigo-600 dark:text-indigo-400">
                        {exp.organization}
                      </p>
                    </div>
                  </div>
                  <span
                    className={`self-start sm:self-auto px-3 py-1 rounded-full text-xs font-mono border ${
                      idx === 0
                        ? 'bg-emerald-500/10 text-emerald-700 dark:text-emerald-300 border-emerald-500/20'
                        : 'bg-sky-500/10 text-sky-700 dark:text-sky-300 border-sky-500/20'
                    }`}
                  >
                    {exp.badge}
                  </span>
                </div>

                <p className="text-sm sm:text-base text-zinc-600 dark:text-zinc-300">
                  {exp.summary}
                </p>

                <ul className="grid sm:grid-cols-2 gap-3">
                  {exp.responsibilities.map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-2.5 text-sm text-zinc-600 dark:text-zinc-400"
                    >
                      <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0 mt-0.5" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>

                <div className="flex flex-wrap gap-2 pt-2">
                  {exp.technologies.map((tech) => (
                    <span
                      key={tech}
                      className="px-2.5 py-1 rounded-md text-xs font-mono bg-zinc-100 dark:bg-white/[0.05] text-zinc-700 dark:text-zinc-300 border border-zinc-200/80 dark:border-white/[0.08]"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
