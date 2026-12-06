import { PROFILE } from '../data/portfolio';

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="mt-16 border-t border-zinc-200/80 py-8 dark:border-zinc-800/80">
      <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-3 px-4 text-xs text-zinc-500 sm:flex-row sm:px-6 lg:px-8 dark:text-zinc-400">
        <p>
          © {year} {PROFILE.name}. Built with React, TypeScript & Tailwind CSS.
        </p>
        <a
          href="#top"
          className="font-mono font-medium text-zinc-600 transition-colors hover:text-[var(--accent-text)] dark:text-zinc-400"
        >
          Back to top ↑
        </a>
      </div>
    </footer>
  );
}
