/** Theme preferences are independent of learner/project data. No network access. */
export type Theme = "dark" | "light";
export const DEFAULT_THEME: Theme = "dark";
export const THEME_STORAGE_KEY = "animation-academy-theme";
export function resolveTheme(value: unknown): Theme {
  return value === "light" ? "light" : DEFAULT_THEME;
}
export function readThemePreference(storage?: Pick<Storage, "getItem">): Theme {
  try {
    const source =
      storage ??
      (typeof window !== "undefined" ? window.localStorage : undefined);
    return resolveTheme(source?.getItem(THEME_STORAGE_KEY));
  } catch {
    return DEFAULT_THEME;
  }
}
export function applyThemePreference(theme: Theme): void {
  document.documentElement.dataset.theme = theme;
  try {
    localStorage.setItem(THEME_STORAGE_KEY, theme);
  } catch {
    // A blocked/quota-limited browser can still use the theme for this session.
  }
}
// Constant code only: no interpolation of request, account or learner data.
export const themeBootstrap = `(()=>{let theme='dark';try{if(localStorage.getItem('${THEME_STORAGE_KEY}')==='light')theme='light'}catch{}document.documentElement.dataset.theme=theme})()`;
