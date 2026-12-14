"use client";

import { Moon, Sun } from "lucide-react";

export function ThemeToggle() {
  function toggle() {
    const next = !document.documentElement.classList.contains("dark");
    document.documentElement.classList.toggle("dark", next);
    try {
      localStorage.setItem("lori-theme", next ? "dark" : "light");
    } catch {
      // Ignore storage errors in restricted contexts
    }
  }

  return (
    <button
      type="button"
      onClick={toggle}
      aria-label="Toggle color theme"
      title="Toggle light or dark theme"
      className="focus-ring inline-flex h-8 w-8 items-center justify-center rounded-full border border-border bg-surface text-ink-secondary transition-colors hover:border-lavender/50 hover:text-ink"
    >
      <Sun className="hidden h-3.5 w-3.5 dark:block" aria-hidden="true" />
      <Moon className="block h-3.5 w-3.5 dark:hidden" aria-hidden="true" />
    </button>
  );
}
