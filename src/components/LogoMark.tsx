interface LogoMarkProps {
  className?: string;
  title?: string;
}

export function LogoMark({ className = 'h-10 w-10', title }: LogoMarkProps) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 64 64"
      fill="none"
      className={className}
      role={title ? 'img' : undefined}
      aria-label={title}
      aria-hidden={title ? undefined : true}
    >
      <rect width="64" height="64" rx="18" fill="#0F0F12" />
      <rect x="0.75" y="0.75" width="62.5" height="62.5" rx="17.25" stroke="#27272A" strokeWidth="1.5" />
      <circle cx="14" cy="14" r="2.2" fill="#3F3F46" />
      <circle cx="21" cy="14" r="2.2" fill="#3F3F46" />
      <circle cx="28" cy="14" r="2.2" fill="#818CF8" />
      <path d="M16 28l9 7-9 7" stroke="#818CF8" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" />
      <rect x="30" y="40" width="16" height="4" rx="2" fill="#E4E4E7" />
    </svg>
  );
}
