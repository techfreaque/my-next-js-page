"use client";

import { useTheme } from "next-themes";
import { useSyncExternalStore } from "react";

import { isThemePreference, type ThemePreference } from "./theme-preference";

export interface UseThemeToggleReturn {
  onToggleTheme: () => void;
  /** Resolved theme actually shown (system already mapped to light/dark). */
  theme: "light" | "dark";
  /** The stored choice, including "system". */
  preference: ThemePreference;
  setPreference: (preference: ThemePreference) => void;
  isMounted: boolean;
}

const noopSubscribe = (): (() => void) => () => undefined;

// false during SSR + hydration, true on the client afterwards
function useIsMounted(): boolean {
  return useSyncExternalStore(
    noopSubscribe,
    () => true,
    () => false,
  );
}

export function useThemeToggle(): UseThemeToggleReturn {
  const { setTheme, resolvedTheme, theme: storedTheme } = useTheme();
  const theme = resolvedTheme === "dark" ? "dark" : "light";
  const preference: ThemePreference = isThemePreference(storedTheme)
    ? storedTheme
    : theme;
  const isMounted = useIsMounted();

  function onToggleTheme(): void {
    setTheme(theme === "dark" ? "light" : "dark");
  }

  return {
    onToggleTheme,
    theme,
    preference,
    setPreference: setTheme,
    isMounted,
  };
}
