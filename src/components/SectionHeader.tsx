interface SectionHeaderProps {
  label: string;
  title: string;
  description?: string;
  align?: 'left' | 'center';
  /** Use "inverse" on dark section backgrounds */
  variant?: 'default' | 'inverse';
}

export function SectionHeader({
  label,
  title,
  description,
  align = 'left',
  variant = 'default',
}: SectionHeaderProps) {
  const alignClass = align === 'center' ? 'text-center mx-auto' : '';
  const isInverse = variant === 'inverse';

  return (
    <header className={`mb-12 max-w-2xl ${alignClass}`}>
      <p
        className={`mb-3 text-xs font-semibold uppercase tracking-[0.2em] ${
          isInverse ? 'text-gold-light' : 'text-gold'
        }`}
      >
        {label}
      </p>
      <h2
        className={`font-serif text-3xl font-semibold tracking-tight sm:text-4xl lg:text-[2.75rem] lg:leading-tight ${
          isInverse ? 'text-white' : 'text-ink'
        }`}
      >
        {title}
      </h2>
      {description && (
        <p
          className={`mt-4 text-base leading-relaxed sm:text-lg ${
            isInverse ? 'text-white/75' : 'text-ink-muted'
          }`}
        >
          {description}
        </p>
      )}
    </header>
  );
}
