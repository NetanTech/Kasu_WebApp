// Currency formatting

export function formatNaira(
  amount: number,
  options?: { compact?: boolean; decimals?: number },
): string {
  const { compact = false, decimals } = options ?? {};

  return new Intl.NumberFormat("en-NG", {
    style: "currency",
    currency: "NGN",
    currencyDisplay: "narrowSymbol",
    notation: compact ? "compact" : "standard",
    compactDisplay: "short",
    minimumFractionDigits: decimals ?? 0,
    maximumFractionDigits: decimals ?? (compact ? 1 : 0),
  }).format(amount);
}

export function formatCurrency(
  amount: number,
  currency: "NGN" | "USD" = "NGN",
  locale: string = "en-NG"
): string {
  return new Intl.NumberFormat(locale, {
    style: "currency",
    currency,
    currencyDisplay: "narrowSymbol",
  }).format(amount);
}

// Number formatting

export function formatNumber(value: number, options?: { decimals?: number }): string {
  const { decimals = 0 } = options ?? {};

  return new Intl.NumberFormat("en-NG", {
    minimumFractionDigits: decimals,
    maximumFractionDigits: decimals,
  }).format(value);
}

export function formatCompactNumber(value: number): string {
  return new Intl.NumberFormat("en-NG", {
    notation: "compact",
    compactDisplay: "short",
    maximumFractionDigits: 1,
  }).format(value);
}

// Percentage formatting

export function formatPercent(value: number, options?: { decimals?: number }): string {
  const { decimals = 0 } = options ?? {};

  return `${value.toFixed(decimals)}%`;
}

export function formatMargin(numerator: number, denominator: number): string {
  if (denominator === 0) return "0%";
  const percent = (numerator / denominator) * 100;
  return formatPercent(percent, { decimals: 0 });
}

// Date/Time formatting

export function formatDate(
  date: Date | string,
  options?: Intl.DateTimeFormatOptions
): string {
  const d = typeof date === "string" ? new Date(date) : date;
  return new Intl.DateTimeFormat("en-NG", {
    year: "numeric",
    month: "short",
    day: "numeric",
    ...options,
  }).format(d);
}

export function formatDateTime(
  date: Date | string,
  options?: Intl.DateTimeFormatOptions
): string {
  const d = typeof date === "string" ? new Date(date) : date;
  return new Intl.DateTimeFormat("en-NG", {
    year: "numeric",
    month: "short",
    day: "numeric",
    hour: "2-digit",
    minute: "2-digit",
    ...options,
  }).format(d);
}

export function formatRelativeTime(date: Date | string): string {
  const d = typeof date === "string" ? new Date(date) : date;
  const now = new Date();
  const diffMs = now.getTime() - d.getTime();

  const seconds = Math.floor(diffMs / 1000);
  const minutes = Math.floor(seconds / 60);
  const hours = Math.floor(minutes / 60);
  const days = Math.floor(hours / 24);

  if (seconds < 60) return "just now";
  if (minutes < 60) return `${minutes}m ago`;
  if (hours < 24) return `${hours}h ago`;
  if (days < 7) return `${days}d ago`;

  return formatDate(d);
}
/** Label for the default period the analytics endpoints use: the current calendar month. */
export function currentMonthLabel(now: Date = new Date()): string {
  return `This Month (${now.toLocaleDateString("en-GB", { month: "long" })})`;
}
