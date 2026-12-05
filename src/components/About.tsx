import { motion } from 'framer-motion';
import { Cloud, Cpu, Landmark } from 'lucide-react';
import { PROFILE } from '../data/profile';

const PILLAR_ICONS = [Landmark, Cloud, Cpu];

export function About() {
  return (
    <section id="about" className="py-24 sm:py-28 border-t border-zinc-200/80 dark:border-white/[0.06]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-12 gap-12 items-start">
          {/* Left Narrative */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.45 }}
            className="lg:col-span-7 space-y-6"
          >
            <div className="space-y-2">
              <p className="text-xs font-mono uppercase tracking-[0.2em] text-indigo-600 dark:text-indigo-400">
                01 / About Me
              </p>
              <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-zinc-950 dark:text-white">
                Engineering reliable systems from core banking backends to cloud-native AI.
              </h2>
            </div>

            <div className="space-y-4 text-base text-zinc-600 dark:text-zinc-400 leading-relaxed">
              {PROFILE.about.summary.map((paragraph, idx) => (
                <p key={idx}>{paragraph}</p>
              ))}
            </div>
          </motion.div>

          {/* Right Bento Pillars */}
          <div className="lg:col-span-5 grid gap-4">
            {PROFILE.about.pillars.map((pillar, idx) => {
              const Icon = PILLAR_ICONS[idx % PILLAR_ICONS.length];
              return (
                <motion.div
                  key={pillar.title}
                  initial={{ opacity: 0, y: 18 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: '-60px' }}
                  transition={{ duration: 0.4, delay: idx * 0.08 }}
                  className="p-5 rounded-2xl bg-white dark:bg-[#0D0F16] border border-zinc-200/90 dark:border-white/[0.08] hover:border-indigo-500/35 transition-colors shadow-sm"
                >
                  <div className="flex items-start gap-4">
                    <div className="p-2.5 rounded-xl bg-indigo-500/10 text-indigo-600 dark:text-indigo-400 border border-indigo-500/20 shrink-0">
                      <Icon className="w-5 h-5" />
                    </div>
                    <div className="space-y-1.5">
                      <h3 className="text-base font-semibold text-zinc-900 dark:text-zinc-100">
                        {pillar.title}
                      </h3>
                      <p className="text-sm text-zinc-600 dark:text-zinc-400 leading-relaxed">
                        {pillar.description}
                      </p>
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
