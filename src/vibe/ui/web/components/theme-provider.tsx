"use client";

import { ThemeProvider as NextThemesProvider } from "next-themes";
import type { JSX, ReactNode } from "react";

import { THEME_COOKIE_NAME, type ThemePreference } from "./theme-preference";

export interface ThemeProviderProps {
  children: ReactNode;
  defaultTheme?: ThemePreference;
}

/**
 * Slim theme provider: class-based dark mode that follows the OS until the
 * visitor picks a side. next-themes sets the class before first paint.
 */
export function ThemeProvider({
  children,
  defaultTheme = "system",
}: ThemeProviderProps): JSX.Element {
  return (
    <NextThemesProvider
      attribute="class"
      defaultTheme={defaultTheme}
      enableSystem
      disableTransitionOnChange
      storageKey={THEME_COOKIE_NAME}
    >
      {children}
    </NextThemesProvider>
  );
}
