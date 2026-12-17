export const THEME_COOKIE_NAME = "theme_v2";

/** Theme choice: an explicit mode, or "system" to follow the OS setting. */
export type ThemePreference = "light" | "dark" | "system";

export function isThemePreference(
  value: string | null | undefined,
): value is ThemePreference {
  return value === "light" || value === "dark" || value === "system";
}
