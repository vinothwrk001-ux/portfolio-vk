import { useState } from 'react';
import { Mail, MapPin, Linkedin, Github, Download, Send, AlertCircle, CheckCircle2 } from 'lucide-react';
import { profile } from '../data/profile';
import { resumes } from '../data/resumes';
import { SectionHeader } from '../components/common/SectionHeader';

const INITIAL_FORM = {
  name: '',
  company: '',
  email: '',
  opportunity: 'Full Stack Developer',
  message: '',
  website: '',
};

export function ContactSection() {
  const [form, setForm] = useState(INITIAL_FORM);
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState({ type: 'idle', message: '' });
  const [submitting, setSubmitting] = useState(false);

  const apiUrl = import.meta.env.VITE_CONTACT_API_URL;

  const validate = () => {
    const nextErrors = {};
    if (!form.name.trim() || form.name.trim().length < 2) {
      nextErrors.name = 'Please enter your name (at least 2 characters).';
    }
    if (!form.email.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) {
      nextErrors.email = 'Please enter a valid email address.';
    }
    if (!form.message.trim() || form.message.trim().length < 10) {
      nextErrors.message = 'Please include a brief message (at least 10 characters).';
    }
    return nextErrors;
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: undefined }));
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setStatus({ type: 'idle', message: '' });

    if (form.website.trim() !== '') {
      return;
    }

    const validationErrors = validate();
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    if (apiUrl) {
      setSubmitting(true);
      try {
        const res = await fetch(`${apiUrl.replace(/\/$/, '')}/api/contact`, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            name: form.name.trim(),
            company: form.company.trim(),
            email: form.email.trim(),
            opportunity: form.opportunity,
            message: form.message.trim(),
          }),
        });
        const data = await res.json().catch(() => ({}));
        if (!res.ok) {
          throw new Error(data.error || 'Unable to submit enquiry right now.');
        }
        setStatus({
          type: 'success',
          message: 'Your enquiry has been received by the contact service. Thank you for reaching out.',
        });
        setForm(INITIAL_FORM);
      } catch (err) {
        setStatus({
          type: 'error',
          message:
            err.message ||
            `Direct server submission failed. You can email me directly at ${profile.email}.`,
        });
      } finally {
        setSubmitting(false);
      }
      return;
    }

    const subject = encodeURIComponent(
      `Portfolio Enquiry (${form.opportunity}) — ${form.name.trim()}${
        form.company.trim() ? ` (${form.company.trim()})` : ''
      }`
    );
    const body = encodeURIComponent(
      `Name: ${form.name.trim()}\nCompany: ${form.company.trim() || 'N/A'}\nEmail: ${form.email.trim()}\nRole / Opportunity: ${form.opportunity}\n\nMessage:\n${form.message.trim()}`
    );
    window.location.href = `mailto:${profile.email}?subject=${subject}&body=${body}`;
    setStatus({
      type: 'info',
      message: `Opening your default email client addressed to ${profile.email}. If it did not open, please email directly using the address on the left.`,
    });
  };

  return (
    <section
      id="contact"
      aria-labelledby="contact-heading"
      className="py-20 sm:py-28 bg-[var(--bg-secondary)]"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeader
          id="contact-heading"
          eyebrow="Contact & Hiring"
          title={profile.contact.heading}
          description={profile.contact.supportingText}
        />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          {/* Left: iOS Grouped Contact List */}
          <div className="lg:col-span-5 space-y-6">
            <div className="rounded-[28px] border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-6 shadow-[var(--shadow-card)] space-y-3">
              <h3 className="text-xs font-semibold uppercase tracking-wider text-[var(--accent)] mb-2">
                Direct Contact Channels
              </h3>

              <a
                href={`mailto:${profile.email}`}
                className="flex items-center gap-3 rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-secondary)] p-3.5 hover:border-[var(--accent)]/50 transition-colors"
              >
                <Mail className="h-4 w-4 text-[var(--accent)] shrink-0" />
                <div className="min-w-0">
                  <div className="text-[11px] font-medium text-[var(--text-muted)]">Email</div>
                  <div className="text-sm font-medium text-[var(--text-primary)] truncate">
                    {profile.email}
                  </div>
                </div>
              </a>

              <a
                href={profile.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-3 rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-secondary)] p-3.5 hover:border-[var(--accent)]/50 transition-colors"
              >
                <Linkedin className="h-4 w-4 text-[var(--accent)] shrink-0" />
                <div className="min-w-0">
                  <div className="text-[11px] font-medium text-[var(--text-muted)]">LinkedIn</div>
                  <div className="text-sm font-medium text-[var(--text-primary)] truncate">
                    linkedin.com/in/vinoth-kumar-s-73697b3a7
                  </div>
                </div>
              </a>

              {profile.github && (
                <a
                  href={profile.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-3 rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-secondary)] p-3.5 hover:border-[var(--accent)]/50 transition-colors"
                >
                  <Github className="h-4 w-4 text-[var(--accent)] shrink-0" />
                  <div className="min-w-0">
                    <div className="text-[11px] font-medium text-[var(--text-muted)]">GitHub</div>
                    <div className="text-sm font-medium text-[var(--text-primary)] truncate">
                      {profile.github}
                    </div>
                  </div>
                </a>
              )}

              <div className="flex items-center gap-3 rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-secondary)] p-3.5">
                <MapPin className="h-4 w-4 text-[var(--accent)] shrink-0" />
                <div>
                  <div className="text-[11px] font-medium text-[var(--text-muted)]">Location</div>
                  <div className="text-sm font-medium text-[var(--text-primary)]">
                    {profile.location}
                  </div>
                </div>
              </div>
            </div>

            <div className="rounded-[28px] border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-6 shadow-[var(--shadow-card)] space-y-3">
              <h3 className="text-xs font-semibold uppercase tracking-wider text-[var(--text-muted)]">
                Quick Resume Downloads
              </h3>
              <div className="space-y-2">
                {resumes.map((r) => (
                  <a
                    key={r.id}
                    href={r.fileUrl}
                    download={r.fileName}
                    className="flex items-center justify-between rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-secondary)] px-4 py-3 text-xs sm:text-sm font-medium text-[var(--text-primary)] hover:border-[var(--accent)]/50 transition-colors"
                  >
                    <span>{r.title}</span>
                    <Download className="h-4 w-4 text-[var(--accent)] shrink-0" />
                  </a>
                ))}
              </div>
            </div>
          </div>

          {/* Right: iOS Form Card */}
          <form
            onSubmit={handleSubmit}
            noValidate
            className="lg:col-span-7 rounded-[28px] border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-6 sm:p-8 shadow-[var(--shadow-card)] space-y-5"
          >
            <div className="hidden" aria-hidden="true">
              <label htmlFor="contact-website">Website</label>
              <input
                id="contact-website"
                name="website"
                type="text"
                tabIndex={-1}
                autoComplete="off"
                value={form.website}
                onChange={handleChange}
              />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label
                  htmlFor="contact-name"
                  className="block text-xs font-medium text-[var(--text-secondary)] mb-1.5"
                >
                  Name *
                </label>
                <input
                  id="contact-name"
                  name="name"
                  type="text"
                  required
                  value={form.name}
                  onChange={handleChange}
                  placeholder="Your full name"
                  aria-invalid={Boolean(errors.name)}
                  className="w-full rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-secondary)] px-4 py-3 text-sm text-[var(--text-primary)] placeholder:text-[var(--text-muted)] focus:border-[var(--accent)] focus:outline-none"
                />
                {errors.name && (
                  <p className="mt-1 text-xs text-[var(--ios-red)]" role="alert">
                    {errors.name}
                  </p>
                )}
              </div>

              <div>
                <label
                  htmlFor="contact-company"
                  className="block text-xs font-medium text-[var(--text-secondary)] mb-1.5"
                >
                  Company / Organization
                </label>
                <input
                  id="contact-company"
                  name="company"
                  type="text"
                  value={form.company}
                  onChange={handleChange}
                  placeholder="Optional"
                  className="w-full rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-secondary)] px-4 py-3 text-sm text-[var(--text-primary)] placeholder:text-[var(--text-muted)] focus:border-[var(--accent)] focus:outline-none"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label
                  htmlFor="contact-email"
                  className="block text-xs font-medium text-[var(--text-secondary)] mb-1.5"
                >
                  Email *
                </label>
                <input
                  id="contact-email"
                  name="email"
                  type="email"
                  required
                  value={form.email}
                  onChange={handleChange}
                  placeholder="recruiter@company.com"
                  aria-invalid={Boolean(errors.email)}
                  className="w-full rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-secondary)] px-4 py-3 text-sm text-[var(--text-primary)] placeholder:text-[var(--text-muted)] focus:border-[var(--accent)] focus:outline-none"
                />
                {errors.email && (
                  <p className="mt-1 text-xs text-[var(--ios-red)]" role="alert">
                    {errors.email}
                  </p>
                )}
              </div>

              <div>
                <label
                  htmlFor="contact-opportunity"
                  className="block text-xs font-medium text-[var(--text-secondary)] mb-1.5"
                >
                  Opportunity or Role
                </label>
                <select
                  id="contact-opportunity"
                  name="opportunity"
                  value={form.opportunity}
                  onChange={handleChange}
                  className="w-full rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-secondary)] px-4 py-3 text-sm text-[var(--text-primary)] focus:border-[var(--accent)] focus:outline-none"
                >
                  <option value="Full Stack Developer">Full Stack Developer</option>
                  <option value="Frontend / Backend Developer">Frontend / Backend Developer</option>
                  <option value="IT Support & Networking">IT Support &amp; Networking</option>
                  <option value="Data Analytics & Automation">Data Analytics &amp; Automation</option>
                  <option value="Other Technical Opportunity">Other Technical Opportunity</option>
                </select>
              </div>
            </div>

            <div>
              <label
                htmlFor="contact-message"
                className="block text-xs font-medium text-[var(--text-secondary)] mb-1.5"
              >
                Message *
              </label>
              <textarea
                id="contact-message"
                name="message"
                rows={4}
                required
                value={form.message}
                onChange={handleChange}
                placeholder="Share role details, interview schedule, or project context..."
                aria-invalid={Boolean(errors.message)}
                className="w-full rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-secondary)] px-4 py-3 text-sm text-[var(--text-primary)] placeholder:text-[var(--text-muted)] focus:border-[var(--accent)] focus:outline-none resize-y"
              />
              {errors.message && (
                <p className="mt-1 text-xs text-[var(--ios-red)]" role="alert">
                  {errors.message}
                </p>
              )}
            </div>

            {status.type !== 'idle' && (
              <div
                role="status"
                aria-live="polite"
                className={`rounded-2xl border p-3.5 text-xs sm:text-sm flex items-start gap-2.5 ${
                  status.type === 'success'
                    ? 'border-[var(--ios-green)]/40 bg-[var(--ios-green)]/10 text-[var(--text-primary)]'
                    : status.type === 'error'
                      ? 'border-[var(--ios-red)]/40 bg-[var(--ios-red)]/10 text-[var(--ios-red)]'
                      : 'border-[var(--border-strong)] bg-[var(--bg-secondary)] text-[var(--text-secondary)]'
                }`}
              >
                {status.type === 'error' ? (
                  <AlertCircle className="h-4 w-4 text-[var(--ios-red)] shrink-0 mt-0.5" />
                ) : (
                  <CheckCircle2 className="h-4 w-4 text-[var(--accent)] shrink-0 mt-0.5" />
                )}
                <span>{status.message}</span>
              </div>
            )}

            <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
              <p className="text-xs text-[var(--text-muted)]">
                {apiUrl
                  ? 'Connected to contact API endpoint.'
                  : 'Submits via your email client directly to Vinoth Kumar S.'}
              </p>

              <button
                type="submit"
                disabled={submitting}
                className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[var(--accent)] text-[var(--accent-fg)] text-sm font-medium hover:bg-[var(--accent-hover)] disabled:opacity-60 transition-colors cursor-pointer"
              >
                <Send className="h-4 w-4" />
                <span>{submitting ? 'Sending...' : 'Send Enquiry'}</span>
              </button>
            </div>
          </form>
        </div>
      </div>
    </section>
  );
}
