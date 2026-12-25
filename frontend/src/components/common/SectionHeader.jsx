export function SectionHeader({ eyebrow, title, description, align = 'left', id }) {
  const alignment = align === 'center' ? 'text-center mx-auto max-w-2xl' : 'max-w-3xl';

  return (
    <div className={`mb-12 sm:mb-14 ${alignment}`}>
      {eyebrow && (
        <div
          className={`inline-flex items-center gap-2 mb-3 text-xs font-semibold uppercase tracking-[0.14em] text-[var(--accent)] ${
            align === 'center' ? 'justify-center' : ''
          }`}
        >
          <span>{eyebrow}</span>
        </div>
      )}
      <h2
        id={id}
        className="text-section-title font-display font-bold text-[var(--text-primary)] tracking-tight"
      >
        {title}
      </h2>
      {description && (
        <p className="mt-4 text-base sm:text-[18px] text-[var(--text-secondary)] leading-relaxed font-body">
          {description}
        </p>
      )}
    </div>
  );
}
