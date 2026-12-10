/** Utilitaires de formatage (français, Côte d'Ivoire). */

const LOCALE = "fr-FR";

/** 1 → « 1ʳᵉ », 9 → « 9ᵉ ». */
export function ordinal(value: number): string {
  return value === 1 ? "1ʳᵉ" : `${value}ᵉ`;
}

/** « 1ʳᵉ édition », « 9ᵉ édition ». */
export function editionLabel(number: number): string {
  return `${ordinal(number)} édition`;
}

/** « 12 février 2026 ». */
export function formatDate(iso: string, options: Intl.DateTimeFormatOptions = { dateStyle: "long" }): string {
  return new Intl.DateTimeFormat(LOCALE, { timeZone: "Africa/Abidjan", ...options }).format(new Date(iso));
}

/** « du 12 au 15 février 2026 » (ou dates complètes si les mois diffèrent). */
export function formatDateRange(start: string, end: string): string {
  const s = new Date(start);
  const e = new Date(end);
  const sameMonth = s.getUTCMonth() === e.getUTCMonth() && s.getUTCFullYear() === e.getUTCFullYear();
  return sameMonth
    ? `du ${s.getUTCDate()} au ${formatDate(end)}`
    : `du ${formatDate(start)} au ${formatDate(end)}`;
}

/** 12500 → « 12 500 ». */
export function formatNumber(value: number): string {
  return new Intl.NumberFormat(LOCALE).format(value);
}
