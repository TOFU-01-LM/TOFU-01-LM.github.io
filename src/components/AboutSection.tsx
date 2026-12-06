import { PROFILE } from '../data/portfolio';
import { SectionTitle } from './SectionTitle';

export function AboutSection() {
  return (
    <section id="about" className="scroll-mt-20">
      <SectionTitle index="01" label="Introduction" title={PROFILE.headline} />

      <div className="space-y-4 text-base leading-relaxed text-zinc-600 dark:text-zinc-300">
        {PROFILE.aboutParagraphs.map((paragraph, idx) => (
          <p key={idx}>{paragraph}</p>
        ))}
      </div>

      {PROFILE.highlights.length > 0 ? (
        <div className="mt-7 grid gap-3.5 sm:grid-cols-3">
          {PROFILE.highlights.map((item) => (
            <div
              key={item.label}
              className="rounded-2xl border border-zinc-200/90 bg-white p-4 shadow-xs dark:border-zinc-800/90 dark:bg-[#111114]"
            >
              <div className="font-mono text-[11px] font-medium uppercase tracking-wider text-zinc-500 dark:text-zinc-400">
                {item.label}
              </div>
              <div className="mt-1.5 font-display text-xl font-bold tracking-tight text-zinc-900 dark:text-zinc-50">
                {item.value}
              </div>
              <div className="mt-1 text-xs text-zinc-600 dark:text-zinc-400">{item.detail}</div>
            </div>
          ))}
        </div>
      ) : null}
    </section>
  );
}
