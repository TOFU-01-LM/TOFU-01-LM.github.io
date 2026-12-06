import { useState } from 'react';
import { FileText, Menu, Moon, Sun, X } from 'lucide-react';
import { PROFILE } from '../data/portfolio';
import type { Theme } from '../types/portfolio';
import { getPublicAssetHref } from '../utils/links';

export interface NavSectionItem {
  id: string;
  index: string;
  label: string;
}

interface MobileHeaderProps {
  navItems: NavSectionItem[];
  activeSectionId: string;
  theme: Theme;
  onToggleTheme: () => void;
}

export function MobileHeader({
  navItems,
  activeSectionId,
  theme,
  onToggleTheme,
}: MobileHeaderProps) {
  const [open, setOpen] = useState(false);
  const resumeHref = getPublicAssetHref(PROFILE.resumeFileName);

  return (
    <header className="sticky top-0 z-40 border-b border-zinc-200/80 bg-[#F7F7F5]/90 backdrop-blur-md lg:hidden dark:border-zinc-800/80 dark:bg-[#09090B]/90">
      <div className="mx-auto flex h-15 max-w-7xl items-center justify-between px-4 sm:px-6">
        <a
          href="#top"
          className="flex items-center gap-2.5 font-display text-sm font-bold tracking-tight text-zinc-900 dark:text-zinc-50"
        >
          <span className="flex h-8 w-8 items-center justify-center rounded-xl bg-[var(--accent)] font-mono text-xs font-semibold text-[var(--accent-fg)]">
            {PROFILE.initials}
          </span>
          <span>{PROFILE.name}</span>
        </a>

        <div className="flex items-center gap-2">
          {resumeHref ? (
            <a
              href={resumeHref}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1.5 rounded-xl border border-zinc-200 bg-white px-3 py-1.5 text-xs font-semibold text-zinc-800 transition-colors hover:border-[var(--accent-border)] hover:text-[var(--accent-text)] dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-200"
            >
              <FileText className="h-3.5 w-3.5" aria-hidden="true" />
              Resume
            </a>
          ) : null}

          <button
            type="button"
            onClick={onToggleTheme}
            aria-label={theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'}
            className="inline-flex h-9 w-9 items-center justify-center rounded-xl border border-zinc-200 bg-white text-zinc-700 transition-colors hover:bg-zinc-100 dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-300 dark:hover:bg-zinc-800"
          >
            {theme === 'dark' ? (
              <Sun className="h-4 w-4 text-amber-400" aria-hidden="true" />
            ) : (
              <Moon className="h-4 w-4" aria-hidden="true" />
            )}
          </button>

          <button
            type="button"
            onClick={() => setOpen((prev) => !prev)}
            aria-expanded={open}
            aria-label={open ? 'Close menu' : 'Open menu'}
            className="inline-flex h-9 w-9 items-center justify-center rounded-xl border border-zinc-200 bg-white text-zinc-700 transition-colors hover:bg-zinc-100 dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-300 dark:hover:bg-zinc-800"
          >
            {open ? <X className="h-4 w-4" aria-hidden="true" /> : <Menu className="h-4 w-4" aria-hidden="true" />}
          </button>
        </div>
      </div>

      {open ? (
        <nav
          aria-label="Mobile navigation"
          className="border-t border-zinc-200/80 bg-[#F7F7F5] px-4 py-3 sm:px-6 dark:border-zinc-800/80 dark:bg-[#09090B]"
        >
          <div className="grid grid-cols-2 gap-1.5">
            {navItems.map((item) => {
              const isActive = activeSectionId === item.id;
              return (
                <a
                  key={item.id}
                  href={`#${item.id}`}
                  onClick={() => setOpen(false)}
                  className={`flex items-center gap-2 rounded-xl px-3 py-2 text-sm font-medium transition-colors ${
                    isActive
                      ? 'bg-[var(--accent-soft)] text-[var(--accent-text)]'
                      : 'text-zinc-700 hover:bg-zinc-100 dark:text-zinc-300 dark:hover:bg-zinc-900'
                  }`}
                >
                  <span className="font-mono text-[11px] opacity-70">{item.index}</span>
                  <span>{item.label}</span>
                </a>
              );
            })}
          </div>
        </nav>
      ) : null}
    </header>
  );
}
