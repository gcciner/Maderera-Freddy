"use client";

import { useEffect, useState } from "react";
import { Moon, Sun } from "lucide-react";

const STORAGE_KEY = "maderera-freddy-theme";

export function ThemeToggle() {
  const [theme, setTheme] = useState<"dark" | "light">("light");
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    const isLight = document.documentElement.classList.contains("light");
    setTheme(isLight ? "light" : "dark");
    setMounted(true);
  }, []);

  function toggleTheme() {
    const next = theme === "dark" ? "light" : "dark";
    setTheme(next);
    if (next === "light") {
      document.documentElement.classList.add("light");
    } else {
      document.documentElement.classList.remove("light");
    }
    try {
      localStorage.setItem(STORAGE_KEY, next);
    } catch {
      // Ignore storage restrictions
    }
  }

  return (
    <button
      type="button"
      onClick={toggleTheme}
      aria-label={
        theme === "dark" ? "Cambiar a modo claro" : "Cambiar a modo oscuro"
      }
      title={theme === "dark" ? "Modo claro" : "Modo oscuro"}
      className="inline-flex h-9 items-center gap-1.5 rounded-sm border border-walnut-700 bg-walnut-900 px-2.5 text-xs font-medium text-stone-warm transition-colors hover:border-timber/60 hover:text-bone"
    >
      {mounted && theme === "dark" ? (
        <>
          <Sun className="h-4 w-4 text-timber" />
          <span className="hidden xl:inline">Claro</span>
        </>
      ) : (
        <>
          <Moon className="h-4 w-4 text-timber" />
          <span className="hidden xl:inline">Oscuro</span>
        </>
      )}
    </button>
  );
}
