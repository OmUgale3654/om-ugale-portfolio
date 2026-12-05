import { ArrowLeft, Compass } from 'lucide-react';

export function NotFound({ onGoHome }: { onGoHome: () => void }) {
  return (
    <main className="min-h-screen flex items-center justify-center px-4 bg-engineering-grid">
      <div className="max-w-md w-full p-8 rounded-3xl bg-white dark:bg-[#0D0F16] border border-zinc-200 dark:border-white/[0.1] text-center space-y-5 shadow-xl">
        <div className="w-12 h-12 rounded-2xl bg-indigo-500/10 text-indigo-600 dark:text-indigo-400 border border-indigo-500/20 flex items-center justify-center mx-auto">
          <Compass className="w-6 h-6" />
        </div>
        <div className="space-y-2">
          <p className="text-xs font-mono uppercase tracking-widest text-indigo-600 dark:text-indigo-400">
            Error 404
          </p>
          <h1 className="text-2xl font-bold text-zinc-950 dark:text-white">
            Route Not Found
          </h1>
          <p className="text-sm text-zinc-600 dark:text-zinc-400">
            The requested page does not exist on Om Ugale&apos;s portfolio.
          </p>
        </div>
        <button
          type="button"
          onClick={onGoHome}
          className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl text-sm font-semibold bg-zinc-950 text-white dark:bg-white dark:text-zinc-950 hover:opacity-90 transition-opacity"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Back to Portfolio</span>
        </button>
      </div>
    </main>
  );
}
