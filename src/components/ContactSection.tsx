import { useEffect, useState } from 'react';
import { Check, Copy, ExternalLink, FileText, Globe, Mail } from 'lucide-react';
import { PROFILE } from '../data/portfolio';
import { getPublicAssetHref, isConfiguredUrl } from '../utils/links';
import { GitHubIcon, LinkedInIcon, XIcon } from './BrandIcons';
import { SectionTitle } from './SectionTitle';

interface ContactSectionProps {
  sectionIndex: string;
}

export function ContactSection({ sectionIndex }: ContactSectionProps) {
  const [copied, setCopied] = useState(false);
  const resumeHref = getPublicAssetHref(PROFILE.resumeFileName);

  useEffect(() => {
    if (!copied) return;
    const timer = window.setTimeout(() => setCopied(false), 2000);
    return () => window.clearTimeout(timer);
  }, [copied]);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      setCopied(true);
    } catch {
      window.location.href = `mailto:${PROFILE.email}`;
    }
  };

  const links = [
    { label: 'GitHub', url: PROFILE.githubUrl, icon: GitHubIcon, subtitle: 'View repositories' },
    {
      label: 'LinkedIn',
      url: PROFILE.linkedinUrl,
      icon: LinkedInIcon,
      subtitle: 'Connect professionally',
    },
    { label: 'X / Twitter', url: PROFILE.twitterUrl, icon: XIcon, subtitle: 'Follow updates' },
    { label: 'Website', url: PROFILE.websiteUrl, icon: Globe, subtitle: 'Visit personal site' },
  ].filter((item) => Boolean(item.url && item.url.trim()));

  return (
    <section id="contact" className="scroll-mt-20">
      <SectionTitle
        index={sectionIndex}
        label="Contact"
        title="Get in Touch"
        description="Have an opportunity, project idea, or question? Reach out directly via email or social links."
      />

      <div className="relative overflow-hidden rounded-3xl border border-zinc-200/90 bg-white p-6 shadow-xs sm:p-8 dark:border-zinc-800/90 dark:bg-[#111114]">
        <div
          className="pointer-events-none absolute -top-24 -right-24 h-56 w-56 rounded-full blur-3xl"
          style={{ backgroundColor: 'var(--accent-glow)' }}
          aria-hidden="true"
        />

        <div className="relative">
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-[var(--accent-border)] bg-[var(--accent-soft)] text-[var(--accent-text)]">
              <Mail className="h-5 w-5" aria-hidden="true" />
            </div>
            <div>
              <h3 className="font-display text-lg font-bold text-zinc-900 dark:text-zinc-50">
                Direct Email
              </h3>
              <p className="text-xs text-zinc-500 dark:text-zinc-400">
                Works reliably everywhere without third-party form scripts
              </p>
            </div>
          </div>

          <div className="mt-5 flex flex-col gap-3 rounded-2xl border border-zinc-200 bg-zinc-50/90 p-4 sm:flex-row sm:items-center sm:justify-between dark:border-zinc-800 dark:bg-zinc-900/70">
            <span className="break-all font-mono text-sm font-medium text-zinc-800 dark:text-zinc-200">
              {PROFILE.email}
            </span>

            <div className="flex shrink-0 items-center gap-2">
              <button
                type="button"
                onClick={handleCopyEmail}
                className="inline-flex items-center gap-1.5 rounded-xl border border-zinc-300 bg-white px-3.5 py-2 text-xs font-semibold text-zinc-800 transition-colors hover:border-[var(--accent-border)] hover:text-[var(--accent-text)] dark:border-zinc-700 dark:bg-zinc-800 dark:text-zinc-200"
              >
                {copied ? (
                  <>
                    <Check className="h-3.5 w-3.5 text-[var(--accent-text)]" aria-hidden="true" />
                    Copied
                  </>
                ) : (
                  <>
                    <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                    Copy
                  </>
                )}
              </button>

              <a
                href={`mailto:${PROFILE.email}`}
                className="inline-flex items-center gap-1.5 rounded-xl bg-[var(--accent)] px-4 py-2 text-xs font-semibold text-[var(--accent-fg)] transition-colors hover:bg-[var(--accent-hover)]"
              >
                Send Email
              </a>
            </div>
          </div>

          {links.length > 0 || resumeHref ? (
            <div className="mt-5 grid gap-3 sm:grid-cols-2">
              {links.map((item) => {
                const Icon = item.icon;
                const configured = isConfiguredUrl(item.url);

                return (
                  <a
                    key={item.label}
                    href={configured ? item.url : '#contact'}
                    target={configured ? '_blank' : undefined}
                    rel={configured ? 'noreferrer' : undefined}
                    className="group flex items-center justify-between rounded-2xl border border-zinc-200 bg-zinc-50/60 p-4 transition-colors hover:border-[var(--accent-border)] hover:bg-white dark:border-zinc-800 dark:bg-zinc-900/50 dark:hover:bg-zinc-900"
                  >
                    <div className="flex items-center gap-3">
                      <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-white text-zinc-700 shadow-2xs transition-colors group-hover:text-[var(--accent-text)] dark:bg-zinc-800 dark:text-zinc-300">
                        <Icon className="h-4 w-4" />
                      </div>
                      <div>
                        <div className="text-sm font-semibold text-zinc-900 dark:text-zinc-100">
                          {item.label}
                        </div>
                        <div className="text-xs text-zinc-500 dark:text-zinc-400">
                          {configured ? item.subtitle : 'Update URL in src/data/portfolio.ts'}
                        </div>
                      </div>
                    </div>
                    <ExternalLink
                      className="h-4 w-4 text-zinc-400 transition-colors group-hover:text-[var(--accent-text)]"
                      aria-hidden="true"
                    />
                  </a>
                );
              })}

              {resumeHref ? (
                <a
                  href={resumeHref}
                  target="_blank"
                  rel="noreferrer"
                  className="group flex items-center justify-between rounded-2xl border border-[var(--accent-border)] bg-[var(--accent-soft)] p-4 transition-opacity hover:opacity-90"
                >
                  <div className="flex items-center gap-3">
                    <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-[var(--accent)] text-[var(--accent-fg)]">
                      <FileText className="h-4 w-4" aria-hidden="true" />
                    </div>
                    <div>
                      <div className="text-sm font-semibold text-zinc-900 dark:text-zinc-50">
                        Resume (PDF)
                      </div>
                      <div className="text-xs text-zinc-600 dark:text-zinc-300">
                        View or download full CV
                      </div>
                    </div>
                  </div>
                  <ExternalLink
                    className="h-4 w-4 text-[var(--accent-text)]"
                    aria-hidden="true"
                  />
                </a>
              ) : null}
            </div>
          ) : null}
        </div>
      </div>
    </section>
  );
}
