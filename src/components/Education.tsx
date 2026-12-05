import { motion } from 'framer-motion';
import { GraduationCap } from 'lucide-react';
import { PROFILE } from '../data/profile';

export function Education() {
  return (
    <section id="education" className="py-24 sm:py-28 border-t border-zinc-200/80 dark:border-white/[0.06]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        <div className="space-y-2 max-w-2xl">
          <p className="text-xs font-mono uppercase tracking-[0.2em] text-indigo-600 dark:text-indigo-400">
            06 / Academic Background
          </p>
          <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-zinc-950 dark:text-white">
            Education
          </h2>
        </div>

        <div className="relative pl-6 sm:pl-10 border-l border-zinc-200 dark:border-white/[0.1] space-y-8">
          {PROFILE.education.map((edu, idx) => (
            <motion.div
              key={edu.degree}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-60px' }}
              transition={{ duration: 0.4, delay: idx * 0.08 }}
              className="relative"
            >
              <div className="absolute -left-[33px] sm:-left-[49px] top-2 w-4 h-4 rounded-full bg-sky-500 ring-4 ring-zinc-50 dark:ring-[#07080B]" />
              <div className="p-6 sm:p-7 rounded-2xl bg-white dark:bg-[#0D0F16] border border-zinc-200/90 dark:border-white/[0.08] shadow-sm flex items-start gap-4">
                <div className="p-3 rounded-xl bg-sky-500/10 text-sky-600 dark:text-sky-400 border border-sky-500/20 shrink-0">
                  <GraduationCap className="w-5 h-5" />
                </div>
                <div className="space-y-1.5">
                  <h3 className="text-lg sm:text-xl font-bold text-zinc-950 dark:text-white">
                    {edu.degree}
                  </h3>
                  <p className="text-sm font-medium text-indigo-600 dark:text-indigo-400">
                    {edu.institution}
                  </p>
                  <p className="text-sm text-zinc-600 dark:text-zinc-400 pt-1">
                    {edu.focus}
                  </p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
