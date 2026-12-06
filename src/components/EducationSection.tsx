import { GraduationCap } from 'lucide-react';
import { EDUCATION } from '../data/portfolio';
import { SectionTitle } from './SectionTitle';

interface EducationSectionProps {
  sectionIndex: string;
}

export function EducationSection({ sectionIndex }: EducationSectionProps) {
  return (
    <section id="education" className="scroll-mt-20">
      <SectionTitle
        index={sectionIndex}
        label="Education"
        title="Degrees & Certifications"
        description="Academic foundation, formal training, and verified credentials."
      />

      <div className="divide-y divide-zinc-200/80 overflow-hidden rounded-3xl border border-zinc-200/90 bg-white shadow-xs dark:divide-zinc-800/80 dark:border-zinc-800/90 dark:bg-[#111114]">
        {EDUCATION.map((item) => (
          <article key={item.id} className="p-6">
            <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-start">
              <div className="flex items-start gap-3.5">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-[var(--accent-border)] bg-[var(--accent-soft)] text-[var(--accent-text)]">
                  <GraduationCap className="h-5 w-5" aria-hidden="true" />
                </div>

                <div>
                  <h3 className="font-display text-base font-bold text-zinc-900 sm:text-lg dark:text-zinc-50">
                    {item.title}
                  </h3>
                  <p className="mt-0.5 text-sm font-medium text-zinc-700 dark:text-zinc-300">
                    {item.institution}
                    {item.location ? (
                      <span className="text-zinc-500 dark:text-zinc-400"> · {item.location}</span>
                    ) : null}
                  </p>
                </div>
              </div>

              <span
                className={`inline-flex w-fit shrink-0 rounded-full border px-3 py-0.5 font-mono text-[11px] font-medium ${
                  item.isInProgress
                    ? 'border-amber-500/30 bg-amber-50 text-amber-800 dark:border-amber-400/30 dark:bg-amber-950/40 dark:text-amber-300'
                    : 'border-[var(--accent-border)] bg-[var(--accent-soft)] text-[var(--accent-text)]'
                }`}
              >
                {item.period}
              </span>
            </div>

            {item.details ? (
              <p className="mt-3 text-sm leading-relaxed text-zinc-600 sm:pl-14 dark:text-zinc-400">
                {item.details}
              </p>
            ) : null}
          </article>
        ))}
      </div>
    </section>
  );
}
