import { useMemo, useState } from 'react';
import { ArrowUpRight, Code2, ExternalLink, Lock, Sparkles } from 'lucide-react';
import { PROJECTS } from '../data/portfolio';
import type { ProjectItem } from '../types/portfolio';
import { getPublicAssetHref, isConfiguredUrl } from '../utils/links';
import { GitHubIcon } from './BrandIcons';
import { ProjectModal } from './ProjectModal';
import { SectionTitle } from './SectionTitle';

interface ProjectsSectionProps {
  sectionIndex: string;
}

function FeaturedPreview({ project }: { project: ProjectItem }) {
  const [imgError, setImgError] = useState(false);
  const imageHref = getPublicAssetHref(project.imageFileName);

  if (imageHref && !imgError) {
    return (
      <div className="overflow-hidden rounded-2xl border border-zinc-200/80 bg-zinc-100 dark:border-zinc-800 dark:bg-zinc-900">
        <img
          src={imageHref}
          alt={`${project.title} screenshot`}
          onError={() => setImgError(true)}
          className="h-full min-h-[200px] w-full object-cover"
        />
      </div>
    );
  }

  return (
    <div className="relative flex min-h-[200px] flex-col justify-between overflow-hidden rounded-2xl border border-[var(--accent-border)] bg-zinc-50 p-5 dark:bg-zinc-900/90">
      <div className="bg-studio-dots pointer-events-none absolute inset-0 opacity-80" aria-hidden="true" />
      <div
        className="pointer-events-none absolute -right-10 -bottom-10 h-36 w-36 rounded-full blur-2xl"
        style={{ backgroundColor: 'var(--accent-glow)' }}
        aria-hidden="true"
      />

      <div className="relative flex items-center justify-between">
        <div className="flex items-center gap-1.5" aria-hidden="true">
          <span className="h-2.5 w-2.5 rounded-full bg-zinc-300 dark:bg-zinc-700" />
          <span className="h-2.5 w-2.5 rounded-full bg-zinc-300 dark:bg-zinc-700" />
          <span className="h-2.5 w-2.5 rounded-full bg-[var(--accent)]" />
        </div>
        <span className="rounded-md bg-white/90 px-2 py-0.5 font-mono text-[11px] font-medium text-zinc-600 shadow-2xs dark:bg-zinc-800 dark:text-zinc-300">
          {project.category}
        </span>
      </div>

      <div className="relative mt-6 space-y-2">
        <div className="font-mono text-xs text-[var(--accent-text)]">
          // {project.stack.slice(0, 3).join(' · ')}
        </div>
        <div className="rounded-xl border border-zinc-200/80 bg-white/90 p-3 font-mono text-[11px] leading-relaxed text-zinc-600 shadow-2xs dark:border-zinc-700/80 dark:bg-zinc-950/70 dark:text-zinc-400">
          Drop a screenshot in <span className="text-zinc-900 dark:text-zinc-200">public/projects/</span>{' '}
          or keep this clean preview card.
        </div>
      </div>
    </div>
  );
}

export function ProjectsSection({ sectionIndex }: ProjectsSectionProps) {
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [activeProject, setActiveProject] = useState<ProjectItem | null>(null);

  const categories = useMemo(() => {
    const unique = Array.from(new Set(PROJECTS.map((item) => item.category)));
    return unique.length > 1 ? ['All', ...unique] : [];
  }, []);

  const filteredProjects = useMemo(() => {
    if (selectedCategory === 'All') return PROJECTS;
    return PROJECTS.filter((item) => item.category === selectedCategory);
  }, [selectedCategory]);

  const featuredProject =
    selectedCategory === 'All'
      ? filteredProjects.find((item) => item.featured) ?? null
      : null;

  const gridProjects = featuredProject
    ? filteredProjects.filter((item) => item.id !== featuredProject.id)
    : filteredProjects;

  return (
    <section id="projects" className="scroll-mt-20">
      <SectionTitle
        index={sectionIndex}
        label="Projects"
        title="Selected Work"
        description="A mix of featured builds, side tools, and case studies. Click any card for the full breakdown."
      />

      {categories.length > 0 ? (
        <div
          className="mb-6 flex flex-wrap gap-2"
          role="tablist"
          aria-label="Filter projects by category"
        >
          {categories.map((category) => {
            const active = selectedCategory === category;
            return (
              <button
                key={category}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setSelectedCategory(category)}
                className={`rounded-full border px-3.5 py-1.5 font-mono text-xs font-medium transition-colors ${
                  active
                    ? 'border-[var(--accent)] bg-[var(--accent)] text-[var(--accent-fg)]'
                    : 'border-zinc-200 bg-white text-zinc-600 hover:border-zinc-300 hover:text-zinc-900 dark:border-zinc-800 dark:bg-[#111114] dark:text-zinc-400 dark:hover:border-zinc-700 dark:hover:text-zinc-200'
                }`}
              >
                {category}
              </button>
            );
          })}
        </div>
      ) : null}

      <div className="space-y-5">
        {featuredProject ? (
          <article className="group grid gap-6 rounded-3xl border border-zinc-200/90 bg-white p-5 shadow-xs transition-all hover:border-[var(--accent-border)] hover:shadow-md md:grid-cols-12 md:p-6 dark:border-zinc-800/90 dark:bg-[#111114]">
            <div className="md:col-span-5">
              <FeaturedPreview project={featuredProject} />
            </div>

            <div className="flex flex-col justify-between md:col-span-7">
              <div>
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="inline-flex items-center gap-1.5 rounded-full border border-[var(--accent-border)] bg-[var(--accent-soft)] px-2.5 py-0.5 font-mono text-[11px] font-medium text-[var(--accent-text)]">
                    <Sparkles className="h-3 w-3" aria-hidden="true" />
                    {featuredProject.badge}
                  </span>
                </div>

                <h3 className="mt-3 font-display text-xl font-bold tracking-tight text-zinc-900 transition-colors group-hover:text-[var(--accent-text)] dark:text-zinc-50">
                  {featuredProject.title}
                </h3>

                <p className="mt-2.5 text-sm leading-relaxed text-zinc-600 dark:text-zinc-400">
                  {featuredProject.summary}
                </p>

                <div className="mt-4 flex flex-wrap gap-1.5">
                  {featuredProject.stack.map((tech) => (
                    <span
                      key={tech}
                      className="rounded-lg border border-zinc-200 bg-zinc-50 px-2.5 py-0.5 font-mono text-[11px] font-medium text-zinc-700 dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-300"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>

              <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-zinc-100 pt-4 dark:border-zinc-800/80">
                <button
                  type="button"
                  onClick={() => setActiveProject(featuredProject)}
                  className="inline-flex items-center gap-1.5 text-sm font-semibold text-[var(--accent-text)] transition-opacity hover:opacity-80"
                >
                  Inspect Case Study
                  <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                </button>

                <div className="flex items-center gap-3">
                  {isConfiguredUrl(featuredProject.liveUrl) && featuredProject.liveUrl ? (
                    <a
                      href={featuredProject.liveUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-1 font-mono text-xs font-medium text-zinc-600 transition-colors hover:text-[var(--accent-text)] dark:text-zinc-400"
                    >
                      Live
                      <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                    </a>
                  ) : null}

                  {isConfiguredUrl(featuredProject.repoUrl) && featuredProject.repoUrl ? (
                    <a
                      href={featuredProject.repoUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-1 font-mono text-xs font-medium text-zinc-600 transition-colors hover:text-[var(--accent-text)] dark:text-zinc-400"
                    >
                      <GitHubIcon className="h-3.5 w-3.5" />
                      Code
                    </a>
                  ) : null}
                </div>
              </div>
            </div>
          </article>
        ) : null}

        {gridProjects.length > 0 ? (
          <div className="grid gap-5 sm:grid-cols-2">
            {gridProjects.map((project) => {
              const hasRepo = isConfiguredUrl(project.repoUrl);
              const hasLive = isConfiguredUrl(project.liveUrl);

              return (
                <article
                  key={project.id}
                  className="group flex flex-col justify-between rounded-3xl border border-zinc-200/90 bg-white p-6 shadow-xs transition-all hover:-translate-y-0.5 hover:border-[var(--accent-border)] hover:shadow-md dark:border-zinc-800/90 dark:bg-[#111114]"
                >
                  <div>
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <span className="font-mono text-[11px] font-medium uppercase tracking-wider text-[var(--accent-text)]">
                        {project.category}
                      </span>

                      <span
                        className={`inline-flex items-center gap-1 rounded-full border px-2.5 py-0.5 font-mono text-[11px] font-medium ${
                          project.isConfidential
                            ? 'border-zinc-200 bg-zinc-50 text-zinc-600 dark:border-zinc-700 dark:bg-zinc-900 dark:text-zinc-400'
                            : 'border-[var(--accent-border)] bg-[var(--accent-soft)] text-[var(--accent-text)]'
                        }`}
                      >
                        {project.isConfidential ? (
                          <Lock className="h-3 w-3" aria-hidden="true" />
                        ) : (
                          <Code2 className="h-3 w-3" aria-hidden="true" />
                        )}
                        {project.badge}
                      </span>
                    </div>

                    <h3 className="mt-4 font-display text-lg font-bold tracking-tight text-zinc-900 transition-colors group-hover:text-[var(--accent-text)] dark:text-zinc-50">
                      {project.title}
                    </h3>

                    <p className="mt-2 text-sm leading-relaxed text-zinc-600 dark:text-zinc-400">
                      {project.summary}
                    </p>

                    <div className="mt-4 flex flex-wrap gap-1.5">
                      {project.stack.map((tech) => (
                        <span
                          key={tech}
                          className="rounded-lg border border-zinc-200/90 bg-zinc-50 px-2 py-0.5 font-mono text-[11px] font-medium text-zinc-700 dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-300"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div className="mt-6 flex items-center justify-between border-t border-zinc-100 pt-4 dark:border-zinc-800/80">
                    <button
                      type="button"
                      onClick={() => setActiveProject(project)}
                      className="inline-flex items-center gap-1 text-sm font-semibold text-[var(--accent-text)] transition-opacity hover:opacity-80"
                    >
                      Read Details
                      <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                    </button>

                    <div className="flex items-center gap-3">
                      {hasLive && project.liveUrl ? (
                        <a
                          href={project.liveUrl}
                          target="_blank"
                          rel="noreferrer"
                          aria-label={`${project.title} live demo`}
                          className="text-zinc-500 transition-colors hover:text-[var(--accent-text)] dark:text-zinc-400"
                        >
                          <ExternalLink className="h-4 w-4" aria-hidden="true" />
                        </a>
                      ) : null}

                      {hasRepo && project.repoUrl ? (
                        <a
                          href={project.repoUrl}
                          target="_blank"
                          rel="noreferrer"
                          aria-label={`${project.title} GitHub repository`}
                          className="text-zinc-500 transition-colors hover:text-[var(--accent-text)] dark:text-zinc-400"
                        >
                          <GitHubIcon className="h-4 w-4" />
                        </a>
                      ) : null}
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        ) : null}
      </div>

      <ProjectModal project={activeProject} onClose={() => setActiveProject(null)} />
    </section>
  );
}
