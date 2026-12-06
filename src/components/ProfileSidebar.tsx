import { useState } from 'react';
import { FileText, Globe, Mail, MapPin, Moon, Sun } from 'lucide-react';
import { PROFILE } from '../data/portfolio';
import type { Theme } from '../types/portfolio';
import { getPublicAssetHref, isConfiguredUrl } from '../utils/links';
import { GitHubIcon, LinkedInIcon, XIcon } from './BrandIcons';
import type { NavSectionItem } from './MobileHeader';

interface ProfileSidebarProps {
  navItems: NavSectionItem[];
  activeSectionId: string;
  theme: Theme;
  onToggleTheme: () => void;
}

export function ProfileSidebar({
  navItems,
  activeSectionId,
  theme,
  onToggleTheme,
}: ProfileSidebarProps) {
  const [avatarFailed, setAvatarFailed] = useState(false);

  const avatarHref = getPublicAssetHref(PROFILE.avatarFileName);
  const resumeHref = getPublicAssetHref(PROFILE.resumeFileName);

  const socialItems = [
    {
      label: 'GitHub',
      url: PROFILE.githubUrl,
      icon: GitHubIcon,
    },
    {
      label: 'LinkedIn',
      url: PROFILE.linkedinUrl,
      icon: LinkedInIcon,
    },
    {
      label: 'X / Twitter',
      url: PROFILE.twitterUrl,
      icon: XIcon,
    },
    {
      label: 'Website',
      url: PROFILE.websiteUrl,
      icon: Globe,
    },
  ].filter((item) => Boolean(item.url && item.url.trim()));

  return (
    <aside className="lg:col-span-4">
      <div className="relative overflow-hidden rounded-3xl border border-zinc-200/90 bg-white p-6 shadow-sm sm:p-7 lg:sticky lg:top-8 dark:border-zinc-800/90 dark:bg-[#111114]">
        {/* Ambient corner accent glow */}
        <div
          className="pointer-events-none absolute -top-24 -right-24 h-52 w-52 rounded-full blur-3xl"
          style={{ backgroundColor: 'var(--accent-glow)' }}
          aria-hidden="true"
        />

        <div className="relative">
          {/* Avatar + Availability */}
          <div className="flex items-start justify-between gap-4">
            {avatarHref && !avatarFailed ? (
              <img
                src={avatarHref}
                alt={`${PROFILE.name} profile`}
                onError={() => setAvatarFailed(true)}
                className="h-16 w-16 rounded-2xl border border-zinc-200 object-cover shadow-sm dark:border-zinc-700"
              />
            ) : (
              <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-[var(--accent)] font-display text-xl font-bold tracking-tight text-[var(--accent-fg)] shadow-sm">
                {PROFILE.initials}
              </div>
            )}

            <button
              type="button"
              onClick={onToggleTheme}
              aria-label={theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'}
              title={theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'}
              className="hidden h-9 w-9 items-center justify-center rounded-xl border border-zinc-200 bg-zinc-50 text-zinc-700 transition-colors hover:border-zinc-300 hover:bg-zinc-100 lg:inline-flex dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-300 dark:hover:border-zinc-700 dark:hover:bg-zinc-800"
            >
              {theme === 'dark' ? (
                <Sun className="h-4 w-4 text-amber-400" aria-hidden="true" />
              ) : (
                <Moon className="h-4 w-4" aria-hidden="true" />
              )}
            </button>
          </div>

          {PROFILE.statusBadge ? (
            <div className="mt-5 inline-flex items-center gap-2 rounded-full border border-[var(--accent-border)] bg-[var(--accent-soft)] px-3 py-1 text-xs font-medium text-[var(--accent-text)]">
              <span className="relative flex h-2 w-2" aria-hidden="true">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[var(--accent)] opacity-60" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-[var(--accent)]" />
              </span>
              {PROFILE.statusBadge}
            </div>
          ) : null}

          <h1 className="mt-4 font-display text-2xl font-bold tracking-tight text-zinc-900 sm:text-3xl dark:text-zinc-50">
            {PROFILE.name}
          </h1>

          <p className="mt-1 text-sm font-medium text-[var(--accent-text)]">
            {PROFILE.role}
          </p>

          {PROFILE.location ? (
            <p className="mt-2.5 inline-flex items-center gap-1.5 text-xs font-medium text-zinc-500 dark:text-zinc-400">
              <MapPin className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
              <span>{PROFILE.location}</span>
            </p>
          ) : null}

          {/* Primary Sidebar CTAs */}
          <div className="mt-6 flex flex-wrap gap-2.5">
            <a
              href="#contact"
              className="inline-flex flex-1 items-center justify-center gap-2 rounded-xl bg-[var(--accent)] px-4 py-2.5 text-sm font-semibold text-[var(--accent-fg)] transition-colors hover:bg-[var(--accent-hover)]"
            >
              <Mail className="h-4 w-4" aria-hidden="true" />
              Contact Me
            </a>

            {resumeHref ? (
              <a
                href={resumeHref}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center justify-center gap-1.5 rounded-xl border border-zinc-200 bg-zinc-50 px-3.5 py-2.5 text-sm font-semibold text-zinc-800 transition-colors hover:border-[var(--accent-border)] hover:text-[var(--accent-text)] dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-200"
              >
                <FileText className="h-4 w-4" aria-hidden="true" />
                Resume
              </a>
            ) : null}
          </div>

          {/* Desktop Scroll-Spy Section Navigation */}
          <nav
            aria-label="Section navigation"
            className="mt-7 hidden flex-col gap-1 border-t border-zinc-100 pt-5 lg:flex dark:border-zinc-800/80"
          >
            {navItems.map((item) => {
              const isActive = activeSectionId === item.id;

              return (
                <a
                  key={item.id}
                  href={`#${item.id}`}
                  className={`group flex items-center justify-between rounded-xl px-3 py-2 text-sm font-medium transition-all ${
                    isActive
                      ? 'bg-[var(--accent-soft)] text-[var(--accent-text)]'
                      : 'text-zinc-600 hover:bg-zinc-100/80 hover:text-zinc-900 dark:text-zinc-400 dark:hover:bg-zinc-900 dark:hover:text-zinc-100'
                  }`}
                >
                  <span className="flex items-center gap-2.5">
                    <span
                      className={`h-1.5 w-1.5 rounded-full transition-transform ${
                        isActive
                          ? 'scale-125 bg-[var(--accent)]'
                          : 'bg-zinc-300 group-hover:bg-zinc-500 dark:bg-zinc-700 dark:group-hover:bg-zinc-500'
                      }`}
                      aria-hidden="true"
                    />
                    {item.label}
                  </span>
                  <span className="font-mono text-[11px] opacity-65">{item.index}</span>
                </a>
              );
            })}
          </nav>

          {/* Social Links Footer */}
          {socialItems.length > 0 ? (
            <div className="mt-6 flex items-center gap-2 border-t border-zinc-100 pt-5 dark:border-zinc-800/80">
              {socialItems.map((item) => {
                const Icon = item.icon;
                const configured = isConfiguredUrl(item.url);

                return (
                  <a
                    key={item.label}
                    href={configured ? item.url : '#contact'}
                    target={configured ? '_blank' : undefined}
                    rel={configured ? 'noreferrer' : undefined}
                    aria-label={
                      configured
                        ? item.label
                        : `${item.label} (update placeholder URL in src/data/portfolio.ts)`
                    }
                    title={
                      configured
                        ? item.label
                        : `${item.label} — update URL in src/data/portfolio.ts`
                    }
                    className={`inline-flex h-9 w-9 items-center justify-center rounded-xl border transition-colors ${
                      configured
                        ? 'border-zinc-200 bg-zinc-50 text-zinc-700 hover:border-[var(--accent-border)] hover:text-[var(--accent-text)] dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-300'
                        : 'border-dashed border-zinc-300 bg-transparent text-zinc-400 hover:border-zinc-400 hover:text-zinc-600 dark:border-zinc-700 dark:text-zinc-500 dark:hover:text-zinc-300'
                    }`}
                  >
                    <Icon className="h-4 w-4" />
                  </a>
                );
              })}
            </div>
          ) : null}
        </div>
      </div>
    </aside>
  );
}
