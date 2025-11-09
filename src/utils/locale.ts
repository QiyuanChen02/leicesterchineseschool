export const SUPPORTED_LOCALES = ["en", "zh"] as const;
export type Locale = typeof SUPPORTED_LOCALES[number];

export function getRelativeLocaleUrl(targetLocale: Locale, basePath: string) {
  // Remove any existing locale prefix
  const path = basePath.replace(/^\/(en|zh)/, "");
  return `/${targetLocale}${path}`;
}
