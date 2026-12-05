import { motion, AnimatePresence } from 'framer-motion';
import { Download, Printer, X, ExternalLink } from 'lucide-react';
import { PROFILE } from '../data/profile';
import { SKILL_CATEGORIES } from '../data/skills';
import { FEATURED_PROJECTS } from '../data/projects';

interface ResumeModalProps {
  open: boolean;
  onClose: () => void;
}

export function ResumeModal({ open, onClose }: ResumeModalProps) {
  const handlePrintPdf = () => {
    window.print();
  };

  const handleDownloadHtml = () => {
    const htmlContent = `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8" />
<title>Om Ugale — Resume</title>
<style>
  body { font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif; color: #111827; max-width: 820px; margin: 32px auto; padding: 0 24px; line-height: 1.5; }
  h1 { margin: 0 0 4px; font-size: 28px; letter-spacing: -0.02em; }
  .subtitle { color: #4f46e5; font-weight: 600; margin-bottom: 8px; }
  .links { font-size: 13px; color: #4b5563; margin-bottom: 20px; }
  h2 { font-size: 14px; text-transform: uppercase; letter-spacing: 0.08em; color: #374151; border-bottom: 1px solid #e5e7eb; padding-bottom: 4px; margin-top: 22px; }
  ul { margin: 6px 0 0 18px; padding: 0; }
  li { margin-bottom: 4px; font-size: 14px; }
  p { font-size: 14px; margin: 6px 0; }
</style>
</head>
<body>
  <h1>${PROFILE.name}</h1>
  <div class="subtitle">${PROFILE.title}</div>
  <div class="links">
    LinkedIn: ${PROFILE.links.linkedin} | GitHub: ${PROFILE.links.github} | AWS Credly: ${PROFILE.links.credlyAws}
  </div>
  <h2>Professional Summary</h2>
  <p>${PROFILE.intro}</p>
  <h2>Professional Experience</h2>
  <p><strong>${PROFILE.experience[0].role}</strong> — ${PROFILE.experience[0].organization} (${PROFILE.experience[0].domain})</p>
  <ul>${PROFILE.experience[0].responsibilities.map((r) => `<li>${r}</li>`).join('')}</ul>
  <h2>Technical Skills</h2>
  <ul>${SKILL_CATEGORIES.map((c) => `<li><strong>${c.title}:</strong> ${c.skills.join(', ')}</li>`).join('')}</ul>
  <h2>Featured Projects</h2>
  <ul>${FEATURED_PROJECTS.map((p) => `<li><strong>${p.name}</strong> — ${p.tagline} (${p.githubUrl})</li>`).join('')}</ul>
  <h2>Key Certifications</h2>
  <ul>
    <li>AWS Certified Solutions Architect - Associate (Credential ID: 0ea3d02f1c0e474fbd7480827224102d)</li>
    <li>Oracle Cloud Infrastructure 2025 Certified AI Foundations Associate</li>
    <li>Oracle Fusion AI Agent Studio Certified Foundations Associate - Rel 1</li>
    <li>Gemini Certified Student (Google for Education)</li>
  </ul>
  <h2>Education</h2>
  <ul>${PROFILE.education.map((e) => `<li><strong>${e.degree}</strong> — ${e.institution}</li>`).join('')}</ul>
</body>
</html>`;
    const blob = new Blob([htmlContent], { type: 'text/html;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'Om_Ugale_Resume.html';
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  };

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
                  Compiled strictly from verified portfolio and credential records.
                </p>
              </div>
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={handlePrintPdf}
                  className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg text-xs font-semibold bg-indigo-600 text-white hover:bg-indigo-500"
                >
                  <Printer className="w-3.5 h-3.5" />
                  <span>Print / Save as PDF</span>
                </button>
                <button
                  type="button"
                  onClick={handleDownloadHtml}
                  className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg text-xs font-semibold bg-zinc-900 text-white hover:bg-zinc-800"
                >
                  <Download className="w-3.5 h-3.5" />
                  <span>Download HTML</span>
                </button>
                <button
                  type="button"
                  onClick={onClose}
                  aria-label="Close resume modal"
                  className="p-2 rounded-lg text-zinc-500 hover:bg-zinc-200"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
            </div>

            {/* Resume Sheet */}
            <div className="p-6 sm:p-10 overflow-y-auto space-y-6 text-sm leading-relaxed">
              <div className="border-b border-zinc-200 pb-5 space-y-1.5">
                <h1 className="text-3xl font-extrabold tracking-tight text-zinc-950">
                  {PROFILE.name}
                </h1>
                <p className="text-base font-semibold text-indigo-600">{PROFILE.title}</p>
                <div className="flex flex-wrap gap-x-4 gap-y-1 text-xs text-zinc-600 pt-1">
                  <a
                    href={PROFILE.links.linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 hover:underline"
                  >
                    LinkedIn <ExternalLink className="w-3 h-3" />
                  </a>
                  <a
                    href={PROFILE.links.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 hover:underline"
                  >
                    GitHub (OmUgale3654) <ExternalLink className="w-3 h-3" />
                  </a>
                  <a
                    href={PROFILE.links.credlyAws}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 hover:underline"
                  >
                    AWS Solutions Architect Credly <ExternalLink className="w-3 h-3" />
                  </a>
                </div>
              </div>

              <section className="space-y-2">
                <h4 className="text-xs font-mono uppercase tracking-wider text-zinc-500 font-semibold">
                  Professional Experience
                </h4>
                <div className="space-y-1.5">
                  <p className="font-bold text-zinc-950">
                    {PROFILE.experience[0].role} · {PROFILE.experience[0].organization}
                  </p>
                  <ul className="list-disc pl-5 space-y-1 text-zinc-700">
                    {PROFILE.experience[0].responsibilities.map((r) => (
                      <li key={r}>{r}</li>
                    ))}
                  </ul>
                </div>
              </section>

              <section className="space-y-2">
                <h4 className="text-xs font-mono uppercase tracking-wider text-zinc-500 font-semibold">
                  Technical Skills
                </h4>
                <div className="grid sm:grid-cols-2 gap-2">
                  {SKILL_CATEGORIES.map((cat) => (
                    <p key={cat.id} className="text-zinc-700">
                      <span className="font-semibold text-zinc-950">{cat.title}:</span>{' '}
                      {cat.skills.join(', ')}
                    </p>
                  ))}
                </div>
              </section>

              <section className="space-y-2">
                <h4 className="text-xs font-mono uppercase tracking-wider text-zinc-500 font-semibold">
                  Featured Projects
                </h4>
                <ul className="space-y-2">
                  {FEATURED_PROJECTS.map((proj) => (
                    <li key={proj.id} className="text-zinc-700">
                      <span className="font-semibold text-zinc-950">{proj.name}:</span>{' '}
                      {proj.tagline}
                    </li>
                  ))}
                </ul>
              </section>

              <section className="space-y-2">
                <h4 className="text-xs font-mono uppercase tracking-wider text-zinc-500 font-semibold">
                  Education
                </h4>
                <ul className="space-y-1.5 text-zinc-700">
                  {PROFILE.education.map((edu) => (
                    <li key={edu.degree}>
                      <span className="font-semibold text-zinc-950">{edu.degree}</span> —{' '}
                      {edu.institution}
                    </li>
                  ))}
                </ul>
              </section>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
