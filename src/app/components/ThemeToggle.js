"use client";

import { useMemo } from "react";
import { useTheme } from "./ThemeProvider";

export default function ThemeToggle({ className = "" }) {
  const { theme, effectiveTheme, setTheme } = useTheme();

  const label = useMemo(() => {
    return effectiveTheme === "dark" ? "Sombre" : "Clair";
  }, [effectiveTheme]);

  function toggle() {
    const next = theme === "dark" ? "light" : "dark";
    setTheme(next);
  }

  return (
    <button
      type="button"
      onClick={toggle}
      className={`rounded-full border border-white/30 bg-black/20 px-3 py-1 text-sm text-white backdrop-blur hover:bg-black/30 transition-colors ${className}`}
      aria-label="Basculer le thème"
      title="Basculer le thème"
    >
      <span suppressHydrationWarning>{label === "Sombre" ? "☀️" : "🌙"}</span>
    </button>
  );
}
