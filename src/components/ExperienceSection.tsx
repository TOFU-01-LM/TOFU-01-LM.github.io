import { Briefcase, ExternalLink, Lock } from 'lucide-react';
import { EXPERIENCES, PROFILE } from '../data/portfolio';
import { formatExperiencePeriod } from '../utils/date';
import { isConfiguredUrl } from '../utils/links';
import { SectionTitle } from './SectionTitle';

interface ExperienceSectionProps {
  sectionIndex: string;
}

export function ExperienceSection({ sectionIndex }: ExperienceSectionProps) {
  return (
    <section id="experience" className="scroll-mt-20">
      <SectionTitle
        index={sectionIndex}
        label="Experience"
        title="Career Timeline"
        description="Roles, internships, and client work. Current positions auto-calculate tenure over time."
      />

      <div className="relative space-y-8 border-l border-zinc-200 pl-6 sm:pl-8 dark:border-zinc-800">
        {EXPERIENCES.map((exp) => {
          const isCurrent = exp.endYear === undefined || exp.endMonth === undefined;
          const hasCompanyLink = isConfiguredUrl(exp.companyUrl);

          return (
            <article key={exp.id} className="relative">
              {/* Timeline Node */}
              <span
                aria-hidden="true"
                className={`absolute -left-[31.5px] top-6 flex h-3.5 w-3.5 items-center justify-center rounded-full border-2 border-[#F7F7F5] sm:-left-[39.5px] dark:border-[#09090B] ${
                  isCurrent
                    ? 'bg-[var(--accent)] ring-4 ring-[var(--accent-soft)]'
                    : 'bg-zinc-400 dark:bg-zinc-600'
                }`}
              />

              <div className="rounded-3xl border border-zinc-200/90 bg-white p-6 shadow-xs dark:border-zinc-800/90 dark:bg-[#111114]">
                <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-start">
                  <div>
                    <div className="flex flex-wrap items-center gap-2">
                      <h3 className="font-display text-lg font-bold text-zinc-900 dark:text-zinc-50">
                        {exp.role}
                      </h3>
                      {exp.employmentType ? (
                        <span className="rounded-full border border-zinc-200 bg-zinc-50 px-2.5 py-0.5 font-mono text-[11px] font-medium text-zinc-600 dark:border-zinc-700 dark:bg-zinc-900 dark:text-zinc-400">
                          {exp.employmentType}
                        </span>
                      ) : null}
                    </div>

                    <div className="mt-1 flex flex-wrap items-center gap-x-2 gap-y-1 text-sm">
                      <span className="inline-flex items-center gap-1.5 font-semibold text-[var(--accent-text)]">
                        <Briefcase className="h-3.5 w-3.5" aria-hidden="true" />
                        {hasCompanyLink && exp.companyUrl ? (
                          <a
                            href={exp.companyUrl}
                            target="_blank"
                            rel="noreferrer"
                            className="inline-flex items-center gap-1 hover:underline"
                          >
                            {exp.company}
                            <ExternalLink className="h-3 w-3" aria-hidden="true" />
                          </a>
                        ) : (
                          exp.company
                        )}
                      </span>
                      <span className="text-zinc-400" aria-hidden="true">
                        ·
                      </span>
                      <span className="text-xs font-medium text-zinc-500 dark:text-zinc-400">
                        {exp.location}
                      </span>
                    </div>
                  </div>

                  <span className="inline-flex w-fit shrink-0 items-center rounded-xl border border-zinc-200 bg-zinc-50 px-3 py-1 font-mono text-xs font-medium text-zinc-700 dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-300">
                    {formatExperiencePeriod(
                      exp.startYear,
                      exp.startMonth,
                      exp.endYear,
                      exp.endMonth,
                      PROFILE.timezone
                    )}
                  </span>
                </div>

                <p className="mt-4 text-sm leading-relaxed text-zinc-600 dark:text-zinc-300">
                  {exp.summary}
                </p>

                {exp.highlights.length > 0 ? (
                  <ul className="mt-4 space-y-2">
                    {exp.highlights.map((item, idx) => (
                      <li
                        key={idx}
                        className="flex items-start gap-2.5 text-sm leading-relaxed text-zinc-700 dark:text-zinc-300"
                      >
                        <span
                          className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--accent)]"
                          aria-hidden="true"
                        />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                ) : null}

                {exp.stack.length > 0 ? (
                  <div className="mt-5 flex flex-wrap gap-1.5">
                    {exp.stack.map((tech) => (
                      <span
                        key={tech}
                        className="rounded-lg border border-zinc-200/90 bg-zinc-50 px-2.5 py-1 font-mono text-xs font-medium text-zinc-700 dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-300"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                ) : null}

                {exp.confidentialNote ? (
                  <div className="mt-4 flex items-start gap-2 rounded-xl border border-zinc-200/80 bg-zinc-50 px-3.5 py-2.5 text-xs text-zinc-600 dark:border-zinc-800 dark:bg-zinc-900/60 dark:text-zinc-400">
                    <Lock className="mt-0.5 h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                    <span>{exp.confidentialNote}</span>
                  </div>
                ) : null}
              </div>
            </article>
          );
        })}
      </div>
    </section>
  );
}
