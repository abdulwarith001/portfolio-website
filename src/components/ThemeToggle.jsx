import React, { useState } from "react";
import { Lightbulb, Moon } from "lucide-react";

const ThemeToggle = () => {
  const [isDark, setIsDark] = useState(() => {
    if (typeof document !== "undefined") {
      return document.documentElement.classList.contains("dark");
    }
    return true;
  });
  const [bloomMode, setBloomMode] = useState(null); // "light" | "dark" | null

  const handleToggle = () => {
    const nextDark = !isDark;
    setIsDark(nextDark);
    setBloomMode(nextDark ? "dark" : "light");

    if (nextDark) {
      document.documentElement.classList.add("dark");
      try {
        localStorage.setItem("theme", "dark");
      } catch {
        // ignore storage restrictions
      }
    } else {
      document.documentElement.classList.remove("dark");
      try {
        localStorage.setItem("theme", "light");
      } catch {
        // ignore storage restrictions
      }
    }

    setTimeout(() => setBloomMode(null), 500);
  };

  return (
    <>
      {/* Gentle diffused ambient glow from top-right (zero harsh edge) */}
      {bloomMode && (
        <div
          aria-hidden="true"
          className={`pointer-events-none fixed inset-0 z-30 transition-opacity duration-500 ease-out ${
            bloomMode === "light"
              ? "bg-[radial-gradient(circle_at_top_right,rgba(251,191,36,0.12),transparent_65%)]"
              : "bg-[radial-gradient(circle_at_top_right,rgba(30,41,59,0.18),transparent_65%)]"
          }`}
        />
      )}

      <button
        type="button"
        onClick={handleToggle}
        aria-label={isDark ? "Turn on light mode" : "Switch to night mode"}
        title={isDark ? "Turn on the light" : "Switch to night"}
        className={`group absolute right-4 top-4 md:fixed md:right-6 md:top-6 z-40 w-10 h-10 rounded-full flex items-center justify-center backdrop-blur-md border transition-all duration-300 active:scale-90 ${
          isDark
            ? "bg-neutral-900/85 border-neutral-800 text-neutral-300 hover:text-amber-300 hover:border-amber-400/50 hover:shadow-[0_0_18px_rgba(251,191,36,0.2)]"
            : "bg-white/85 border-neutral-200 text-neutral-700 hover:text-neutral-950 hover:border-neutral-400 hover:shadow-[0_0_14px_rgba(0,0,0,0.08)]"
        }`}
      >
        {isDark ? (
          <Lightbulb
            size={16}
            className="transition-all duration-300 group-hover:scale-110 group-hover:drop-shadow-[0_0_6px_rgba(251,191,36,0.7)]"
          />
        ) : (
          <Moon
            size={16}
            className="transition-all duration-300 group-hover:-rotate-12 group-hover:scale-110"
          />
        )}
      </button>
    </>
  );
};

export default ThemeToggle;
