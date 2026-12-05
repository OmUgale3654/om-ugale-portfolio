import { useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Download, ExternalLink, Printer, X } from 'lucide-react';
import { PROFILE } from '../data/profile';

interface ResumeModalProps {
  open: boolean;
  onClose: () => void;
}

export function ResumeModal({ open, onClose }: ResumeModalProps) {
  useEffect(() => {
    if (!open) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [open, onClose]);

  const { resumePdfData } = PROFILE;

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          role="dialog"
          aria-modal="true"
          aria-label="Om Ugale Resume"
          className="fixed inset-0 z-50 bg-zinc-950/80 backdrop-blur-md flex items-center justify-center p-4"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: 12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 12 }}
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-4xl max-h-[90vh] rounded-2xl bg-white text-zinc-900 border border-zinc-200 shadow-2xl overflow-hidden flex flex-col"
          >
            {/* Action Toolbar */}
            <div className="px-6 py-4 bg-zinc-50 border-b border-zinc-200 flex flex-wrap items-center justify-between gap-3 no-print">
              <div>
                <h3 className="text-base font-bold text-zinc-950">Om Ugale — Resume Preview</h3>
                <p className="text-xs text-zinc-500">
                  Synced with Om_Ugale_Resume.pdf
                </p>
              </div>
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => window.print()}
                  className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg text-xs font-semibold bg-indigo-600 text-white hover:bg-indigo-500 transition-colors"
                >
                  <Printer className="w-3.5 h-3.5" />
                  <span>Print / Save as PDF</span>
                </button>
                <a
                  href={PROFILE.links.resumePdf}
                  download="Om_Ugale_Resume.pdf"
                  className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg text-xs font-semibold bg-zinc-900 text-white hover:bg-zinc-800 transition-colors"
                >
                  <Download className="w-3.5 h-3.5" />
                  <span>Download Resume</span>
                </a>
                <button
                  type="button"
                  onClick={onClose}
                  aria-label="Close resume modal"
                  className="p-2 rounded-lg text-zinc-500 hover:bg-zinc-200 transition-colors"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
            </div>

            {/* 1st Template Style Resume Sheet populated with shared PDF data */}
            <div className="p-6 sm:p-10 overflow-y-auto space-y-6 text-sm leading-relaxed">
              <div className="border-b border-zinc-200 pb-5 space-y-1.5">
                <h1 className="text-3xl font-extrabold tracking-tight text-zinc-950">
                  {PROFILE.displayName}
                </h1>
                <p className="text-xs sm:text-sm text-zinc-600">
                  {PROFILE.location} | {PROFILE.phone} | {PROFILE.resumeEmail}
                </p>
                <div className="flex flex-wrap gap-x-4 gap-y-1 text-xs text-indigo-600 font-medium pt-1">
                  <a
                    href={PROFILE.links.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 hover:underline"
                  >
                    GitHub <ExternalLink className="w-3 h-3" />
                  </a>
                  <a
                    href={PROFILE.links.linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 hover:underline"
                  >
                    LinkedIn <ExternalLink className="w-3 h-3" />
                  </a>
                </div>
              </div>

              <section className="space-y-2">
                <h4 className="text-xs font-mono uppercase tracking-wider text-zinc-500 font-semibold">
                  Professional Summary
                </h4>
                <p className="text-zinc-700">{resumePdfData.summary}</p>
              </section>

              <section className="space-y-3">
                <h4 className="text-xs font-mono uppercase tracking-wider text-zinc-500 font-semibold">
                  Experience
                </h4>
                <div className="space-y-4">
                  {resumePdfData.experience.map((item) => (
                    <div key={`${item.organization}-${item.period}`} className="space-y-1.5">
                      <div className="flex flex-wrap items-baseline justify-between gap-2">
                        <p className="font-bold text-zinc-950">{item.organization}</p>
                        <span className="text-xs font-mono text-zinc-500">{item.period}</span>
                      </div>
                      <p className="text-xs font-semibold italic text-zinc-700">{item.role}</p>
                      <ul className="list-disc pl-5 space-y-1 text-zinc-700">
                        {item.bullets.map((b) => (
                          <li key={b}>{b}</li>
                        ))}
                      </ul>
                    </div>
                  ))}
                </div>
              </section>

              <section className="space-y-2">
                <h4 className="text-xs font-mono uppercase tracking-wider text-zinc-500 font-semibold">
                  Education
                </h4>
                <div className="space-y-2">
                  {resumePdfData.education.map((edu) => (
                    <div key={edu.institution} className="flex flex-wrap items-baseline justify-between gap-2">
                      <div>
                        <p className="font-semibold text-zinc-950">{edu.institution}</p>
                        <p className="text-zinc-700 italic text-xs">{edu.degree}</p>
                      </div>
                      <span className="text-xs font-mono text-zinc-500">{edu.period}</span>
                    </div>
                  ))}
                </div>
              </section>

              <section className="space-y-2">
                <h4 className="text-xs font-mono uppercase tracking-wider text-zinc-500 font-semibold">
                  Technical Skills
                </h4>
                <div className="space-y-1.5">
                  {resumePdfData.skills.map((s) => (
                    <p key={s.label} className="text-zinc-700">
                      <span className="font-semibold text-zinc-950">{s.label}:</span> {s.value}
                    </p>
                  ))}
                </div>
              </section>

              <section className="space-y-2.5">
                <h4 className="text-xs font-mono uppercase tracking-wider text-zinc-500 font-semibold">
                  Projects
                </h4>
                <div className="space-y-3">
                  {resumePdfData.projects.map((proj) => (
                    <div key={proj.name} className="space-y-1">
                      <p className="font-semibold text-zinc-950">
                        {proj.name}{' '}
                        <span className="font-normal text-xs text-zinc-500">| {proj.stack}</span>
                      </p>
                      <ul className="list-disc pl-5 space-y-1 text-zinc-700">
                        {proj.bullets.map((b) => (
                          <li key={b}>{b}</li>
                        ))}
                      </ul>
                    </div>
                  ))}
                </div>
              </section>

              <section className="space-y-2">
                <h4 className="text-xs font-mono uppercase tracking-wider text-zinc-500 font-semibold">
                  Certifications
                </h4>
                <div className="space-y-2">
                  {resumePdfData.certifications.map((cert) => (
                    <div key={cert.name} className="flex flex-wrap items-baseline justify-between gap-2">
                      <div>
                        <p className="font-semibold text-zinc-950">{cert.name}</p>
                        <p className="text-xs text-zinc-600">{cert.detail}</p>
                      </div>
                      {cert.date && <span className="text-xs font-mono text-zinc-500">{cert.date}</span>}
                    </div>
                  ))}
                </div>
              </section>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
