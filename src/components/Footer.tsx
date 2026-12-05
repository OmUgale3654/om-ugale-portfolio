import { PROFILE } from '../data/profile';

export function Footer({ certCount }: { certCount: number }) {
  return (
    <footer className="border-t border-zinc-200/80 dark:border-white/[0.06] py-10 no-print">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs font-mono text-zinc-500 dark:text-zinc-400">
        <p>
          © {new Date().getFullYear()} {PROFILE.name} · Built with React, TypeScript &amp; Tailwind CSS
        </p>
        <div className="flex items-center gap-4">
          <span>{certCount} Verified Certifications</span>
          <a
            href={PROFILE.links.github}
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-zinc-900 dark:hover:text-zinc-200 transition-colors"
          >
            GitHub
          </a>
          <a
            href={PROFILE.links.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-zinc-900 dark:hover:text-zinc-200 transition-colors"
          >
            LinkedIn
          </a>
        </div>
      </div>
    </footer>
  );
}
