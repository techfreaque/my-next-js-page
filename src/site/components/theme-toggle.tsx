"use client";

import { Moon, Sun } from "lucide-react";
import { Button } from "next-vibe/ui/components/button";
import { useThemeToggle } from "next-vibe/ui/components/use-theme-toggle";
import type { JSX } from "react";

export function ThemeToggle({ label }: { label: string }): JSX.Element {
  const { onToggleTheme, theme, isMounted } = useThemeToggle();
  return (
    <Button
      variant="ghost"
      size="icon"
      onClick={onToggleTheme}
      title={label}
      className="size-9 rounded-full"
    >
      <span className="sr-only">{label}</span>
      {isMounted && theme === "dark" ? <Sun /> : <Moon />}
    </Button>
  );
}
