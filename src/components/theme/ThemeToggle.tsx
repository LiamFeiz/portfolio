"use client";

import { useTheme } from "@/components/theme/ThemeProvider";

export function ThemeToggle() {
  const { toggleTheme } = useTheme();

  return (
    <button
      type="button"
      onClick={toggleTheme}
      className="header-hover group relative inline-flex size-10 shrink-0 items-center justify-center overflow-hidden border border-accent/40 text-accent transition-all duration-300 hover:border-accent hover:text-on-accent hover:shadow-[0_10px_30px_rgba(102,216,255,.16)]"
      aria-label="Toggle light and dark mode"
    >
      <span className="absolute inset-0 translate-y-full bg-accent transition-transform duration-300 ease-out group-hover:translate-y-0" />
      <span className="theme-icon theme-icon--sun header-hover__label relative" aria-hidden="true">
        <svg viewBox="0 0 24 24" className="size-4" fill="none" stroke="currentColor" strokeWidth="1.8">
          <circle cx="12" cy="12" r="4" />
          <path d="M12 3v1.5M12 19.5V21M4.93 4.93l1.06 1.06M18.01 18.01l1.06 1.06M3 12h1.5M19.5 12H21M4.93 19.07l1.06-1.06M18.01 5.99l1.06-1.06" strokeLinecap="round" />
        </svg>
      </span>
      <span className="theme-icon theme-icon--moon header-hover__label relative" aria-hidden="true">
        <svg viewBox="0 0 24 24" className="size-4" fill="none" stroke="currentColor" strokeWidth="1.8">
          <path d="M15.5 13.2A6.2 6.2 0 0 1 10.8 4.5 7 7 0 1 0 19.5 13.2a6.2 6.2 0 0 1-4 0Z" strokeLinejoin="round" />
        </svg>
      </span>
    </button>
  );
}
