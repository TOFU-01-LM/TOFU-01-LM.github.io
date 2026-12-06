const PLACEHOLDER_MARKERS = [
  'your-username',
  'your-profile',
  'your-handle',
  'example.com',
  'example.org',
];

export function isConfiguredUrl(value?: string): boolean {
  if (!value) return false;
  const trimmed = value.trim();
  if (!trimmed) return false;

  const lower = trimmed.toLowerCase();
  if (PLACEHOLDER_MARKERS.some((marker) => lower.includes(marker))) {
    return false;
  }

  return (
    lower.startsWith('https://') ||
    lower.startsWith('http://') ||
    lower.startsWith('/')
  );
}

export function getPublicAssetHref(fileName?: string): string | null {
  if (!fileName) return null;
  const trimmed = fileName.trim();
  if (!trimmed) return null;
  const cleanPath = trimmed.replace(/^\/+/, '');
  return `${import.meta.env.BASE_URL}${cleanPath}`;
}
