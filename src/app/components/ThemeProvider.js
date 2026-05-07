"use client";

import { createContext, useContext, useEffect, useMemo, useState } from "react";

const STORAGE_KEY = "theme";

function getSystemTheme() {
  if (typeof window === "undefined") return "light";
  return window.matchMedia?.("(prefers-color-scheme: dark)").matches ? "dark" : "light";
}

function applyTheme(theme) {
  const el = document.documentElement;
  const isDark = theme === "dark";

  if (theme === "system") {
    el.removeAttribute("data-theme");
    // Keep Tailwind's `dark:` working by syncing the class
    const system = getSystemTheme();
    el.classList.toggle("dark", system === "dark");
    return;
  }
  el.setAttribute("data-theme", theme);
  el.classList.toggle("dark", isDark);
}

const ThemeContext = createContext({
  theme: "system",
  effectiveTheme: "light",
  setTheme: () => {},
});

export default function ThemeProvider({ children }) {
  const [theme, setThemeState] = useState(() => {
    if (typeof window === "undefined") return "system";
    return localStorage.getItem(STORAGE_KEY) || "system";
  });
  const [systemTheme, setSystemTheme] = useState(() => getSystemTheme());

  useEffect(() => {
    if (typeof window === "undefined") return;

    const mql = window.matchMedia?.("(prefers-color-scheme: dark)");
    const onChange = () => setSystemTheme(getSystemTheme());
    mql?.addEventListener?.("change", onChange);
    return () => mql?.removeEventListener?.("change", onChange);
  }, []);

  useEffect(() => {
    if (typeof window === "undefined") return;
    localStorage.setItem(STORAGE_KEY, theme);
    applyTheme(theme);
  }, [theme]);

  useEffect(() => {
    if (typeof window === "undefined") return;
    if (theme !== "system") return;
    // When following system theme, keep Tailwind's `dark:` in sync
    document.documentElement.classList.toggle("dark", systemTheme === "dark");
  }, [theme, systemTheme]);

  const effectiveTheme = theme === "system" ? systemTheme : theme;

  const value = useMemo(
    () => ({
      theme,
      effectiveTheme,
      setTheme: (next) => setThemeState(next),
    }),
    [theme, effectiveTheme],
  );

  return <ThemeContext.Provider value={value}>{children}</ThemeContext.Provider>;
}

function useTheme() {
  return useContext(ThemeContext);
}

export { STORAGE_KEY, getSystemTheme, applyTheme, useTheme };
