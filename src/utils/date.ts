const MONTH_NAMES = [
  'Jan',
  'Feb',
  'Mar',
  'Apr',
  'May',
  'Jun',
  'Jul',
  'Aug',
  'Sep',
  'Oct',
  'Nov',
  'Dec',
];

function getCurrentYearMonth(timeZone?: string): { year: number; month: number } {
  if (timeZone) {
    try {
      const parts = new Intl.DateTimeFormat('en-US', {
        timeZone,
        year: 'numeric',
        month: 'numeric',
      }).formatToParts(new Date());

      const yearPart = parts.find((part) => part.type === 'year')?.value;
      const monthPart = parts.find((part) => part.type === 'month')?.value;
      const year = yearPart ? Number(yearPart) : NaN;
      const month = monthPart ? Number(monthPart) : NaN;

      if (!Number.isNaN(year) && !Number.isNaN(month)) {
        return { year, month };
      }
    } catch {
      // Fallback to local clock if timezone string is invalid or unsupported
    }
  }

  const now = new Date();
  return {
    year: now.getFullYear(),
    month: now.getMonth() + 1,
  };
}

function formatMonthYear(year: number, month: number): string {
  const safeMonth = MONTH_NAMES[Math.max(0, Math.min(11, month - 1))];
  return `${safeMonth} ${year}`;
}

export function formatDuration(
  startYear: number,
  startMonth: number,
  endYear?: number,
  endMonth?: number,
  timeZone?: string
): string {
  const end =
    endYear !== undefined && endMonth !== undefined
      ? { year: endYear, month: endMonth }
      : getCurrentYearMonth(timeZone);

  const totalMonths = Math.max(
    1,
    (end.year - startYear) * 12 + (end.month - startMonth)
  );

  const years = Math.floor(totalMonths / 12);
  const months = totalMonths % 12;

  const parts: string[] = [];
  if (years > 0) {
    parts.push(`${years} ${years === 1 ? 'yr' : 'yrs'}`);
  }
  if (months > 0) {
    parts.push(`${months} ${months === 1 ? 'mo' : 'mos'}`);
  }

  return parts.join(' ');
}

export function formatExperiencePeriod(
  startYear: number,
  startMonth: number,
  endYear?: number,
  endMonth?: number,
  timeZone?: string
): string {
  const startLabel = formatMonthYear(startYear, startMonth);
  const endLabel =
    endYear !== undefined && endMonth !== undefined
      ? formatMonthYear(endYear, endMonth)
      : 'Present';
  const duration = formatDuration(startYear, startMonth, endYear, endMonth, timeZone);

  return `${startLabel} – ${endLabel} · ${duration}`;
}
