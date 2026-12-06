interface SectionTitleProps {
  index: string;
  label: string;
  title: string;
  description?: string;
}

export function SectionTitle({ index, label, title, description }: SectionTitleProps) {
  return (
    <div className="mb-8">
      <div className="inline-flex items-center gap-2 rounded-full border border-[var(--accent-border)] bg-[var(--accent-soft)] px-3 py-1 font-mono text-[11px] font-medium tracking-wider uppercase text-[var(--accent-text)]">
        <span>{index}</span>
        <span aria-hidden="true">/</span>
        <span>{label}</span>
      </div>
      <h2 className="mt-3 font-display text-2xl font-bold tracking-tight text-zinc-900 sm:text-3xl dark:text-zinc-50">
        {title}
      </h2>
      {description ? (
        <p className="mt-2 max-w-2xl text-sm leading-relaxed text-zinc-600 sm:text-[15px] dark:text-zinc-400">
          {description}
        </p>
      ) : null}
    </div>
  );
}
