import { Layers } from 'lucide-react';
import { SKILL_GROUPS } from '../data/portfolio';
import { SectionTitle } from './SectionTitle';

interface SkillsSectionProps {
  sectionIndex: string;
}

export function SkillsSection({ sectionIndex }: SkillsSectionProps) {
  return (
    <section id="skills" className="scroll-mt-20">
      <SectionTitle
        index={sectionIndex}
        label="Capabilities"
        title="Skills & Tooling"
        description="Languages, frameworks, and everyday engineering practices."
      />

      <div className="grid gap-4 sm:grid-cols-2">
        {SKILL_GROUPS.map((group) => (
          <div
            key={group.id}
            className="rounded-3xl border border-zinc-200/90 bg-white p-6 shadow-xs dark:border-zinc-800/90 dark:bg-[#111114]"
          >
            <div className="flex items-start gap-3">
              <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-[var(--accent-border)] bg-[var(--accent-soft)] text-[var(--accent-text)]">
                <Layers className="h-4 w-4" aria-hidden="true" />
              </div>
              <div>
                <h3 className="font-display text-base font-bold text-zinc-900 dark:text-zinc-50">
                  {group.title}
                </h3>
                <p className="mt-0.5 text-xs text-zinc-500 dark:text-zinc-400">
                  {group.description}
                </p>
              </div>
            </div>

            <div className="mt-5 flex flex-wrap gap-2">
              {group.items.map((skill) => (
                <span
                  key={skill.name}
                  className="inline-flex items-center gap-1.5 rounded-xl border border-zinc-200 bg-zinc-50 px-3 py-1.5 text-xs font-medium text-zinc-800 dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-200"
                >
                  <span>{skill.name}</span>
                  {skill.note ? (
                    <span className="rounded-md bg-[var(--accent-soft)] px-1.5 py-0.5 font-mono text-[10px] font-semibold text-[var(--accent-text)]">
                      {skill.note}
                    </span>
                  ) : null}
                </span>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
