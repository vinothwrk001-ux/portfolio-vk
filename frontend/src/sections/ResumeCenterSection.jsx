import { useState } from 'react';
import { FileText, Download, ExternalLink, Eye, X, CheckCircle2 } from 'lucide-react';
import { resumes } from '../data/resumes';
import { SectionHeader } from '../components/common/SectionHeader';

export function ResumeCenterSection() {
  const [previewResume, setPreviewResume] = useState(null);

  return (
    <section
      id="resumes"
      aria-labelledby="resumes-heading"
      className="py-20 sm:py-28 bg-[var(--bg-primary)] border-b border-[var(--border-subtle)]"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeader
          id="resumes-heading"
          eyebrow="Resume Center"
          title="Role-Specific Resumes"
          description="Two focused resumes tailored for software engineering and IT support or networking roles. Preview either PDF inline, open it in a new tab, or download the original file."
        />

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {resumes.map((resume) => (
            <article
              key={resume.id}
              className="rounded-[28px] border border-[var(--border-subtle)] bg-[var(--bg-secondary)] p-6 sm:p-8 flex flex-col justify-between gap-6"
            >
              <div className="space-y-4">
                <div className="flex items-start justify-between gap-3">
                  <div className="flex items-center gap-3.5">
                    <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-[var(--accent-soft)] text-[var(--accent)]">
                      <FileText className="h-5 w-5" />
                    </div>
                    <div>
                      <span className="text-[11px] font-semibold uppercase tracking-wider text-[var(--accent)]">
                        {resume.badge}
                      </span>
                      <h3 className="text-xl font-display font-bold text-[var(--text-primary)]">
                        {resume.title}
                      </h3>
                    </div>
                  </div>
                </div>

                <div>
                  <div className="text-[11px] font-semibold uppercase tracking-wider text-[var(--text-muted)] mb-2">
                    Suitable For
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {resume.suitableFor.map((role) => (
                      <span
                        key={role}
                        className="rounded-full border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-3.5 py-1 text-xs font-medium text-[var(--text-primary)]"
                      >
                        {role}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="pt-3 border-t border-[var(--border-subtle)] space-y-2">
                  <div className="text-[11px] font-semibold uppercase tracking-wider text-[var(--text-muted)]">
                    Skill &amp; Experience Summary
                  </div>
                  <ul className="space-y-1.5">
                    {resume.skillSummary.map((line) => (
                      <li
                        key={line}
                        className="flex items-start gap-2 text-xs sm:text-sm text-[var(--text-secondary)]"
                      >
                        <CheckCircle2 className="h-3.5 w-3.5 text-[var(--accent)] shrink-0 mt-1" />
                        <span>{line}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              <div className="pt-4 border-t border-[var(--border-subtle)] flex flex-wrap gap-2.5">
                <a
                  href={resume.fileUrl}
                  download={resume.fileName}
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[var(--accent)] text-[var(--accent-fg)] text-xs sm:text-sm font-medium hover:bg-[var(--accent-hover)] transition-colors"
                >
                  <Download className="h-4 w-4" />
                  <span>Download PDF</span>
                </a>

                <button
                  type="button"
                  onClick={() => setPreviewResume(resume)}
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full border border-[var(--border-strong)] bg-[var(--bg-surface)] text-xs sm:text-sm font-medium text-[var(--text-primary)] hover:border-[var(--accent)]/60 transition-colors cursor-pointer"
                >
                  <Eye className="h-4 w-4 text-[var(--accent)]" />
                  <span>Preview PDF</span>
                </button>

                <a
                  href={resume.fileUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 px-5 py-2.5 rounded-full border border-[var(--border-subtle)] bg-[var(--bg-surface)] text-xs sm:text-sm font-medium text-[var(--text-secondary)] hover:text-[var(--text-primary)] transition-colors"
                >
                  <span>Open in New Tab</span>
                  <ExternalLink className="h-3.5 w-3.5" />
                </a>
              </div>
            </article>
          ))}
        </div>

        {/* iOS Sheet PDF Preview Modal */}
        {previewResume && (
          <div
            role="dialog"
            aria-modal="true"
            aria-label={`Preview of ${previewResume.title}`}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/55 backdrop-blur-md p-4"
          >
            <div className="w-full max-w-4xl h-[85vh] rounded-[28px] border border-[var(--border-strong)] bg-[var(--bg-surface)] flex flex-col overflow-hidden shadow-2xl">
              <div className="flex items-center justify-between px-6 py-4 border-b border-[var(--border-subtle)]">
                <div>
                  <div className="text-sm font-semibold text-[var(--text-primary)]">
                    {previewResume.title}
                  </div>
                  <div className="text-[11px] text-[var(--text-muted)]">
                    {previewResume.fileName}
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  <a
                    href={previewResume.fileUrl}
                    download={previewResume.fileName}
                    className="inline-flex items-center gap-1.5 px-4 py-1.5 rounded-full bg-[var(--accent)] text-[var(--accent-fg)] text-xs font-medium"
                  >
                    <Download className="h-3.5 w-3.5" />
                    <span>Download</span>
                  </a>
                  <button
                    type="button"
                    onClick={() => setPreviewResume(null)}
                    aria-label="Close PDF preview"
                    className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-[var(--bg-secondary)] text-[var(--text-primary)] hover:opacity-80 cursor-pointer"
                  >
                    <X className="h-4 w-4" />
                  </button>
                </div>
              </div>

              <div className="flex-1 bg-[#1C1C1E]">
                <iframe
                  title={previewResume.title}
                  src={previewResume.fileUrl}
                  className="w-full h-full border-0"
                />
              </div>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
