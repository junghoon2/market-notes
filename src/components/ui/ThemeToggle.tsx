"use client";

import { useEffect, useSyncExternalStore } from "react";

type Theme = "light" | "dark" | "system";

function subscribeTheme(onChange: () => void) {
  window.addEventListener("storage", onChange);
  window.addEventListener("themechange", onChange);
  return () => {
    window.removeEventListener("storage", onChange);
    window.removeEventListener("themechange", onChange);
  };
}

function readTheme(): Theme {
  const saved = localStorage.getItem("theme");
  return saved === "light" || saved === "dark" ? saved : "system";
}

/** 다크모드 토글 버튼 컴포넌트 */
export default function ThemeToggle() {
  const theme = useSyncExternalStore(subscribeTheme, readTheme, () => null);

  useEffect(() => {
    if (!theme) return;
    const media = window.matchMedia("(prefers-color-scheme: dark)");
    function applyTheme() {
      document.documentElement.classList.toggle(
        "dark",
        theme === "dark" || (theme === "system" && media.matches)
      );
    }

    applyTheme();
    if (theme !== "system") return;
    media.addEventListener("change", applyTheme);
    return () => media.removeEventListener("change", applyTheme);
  }, [theme]);

  function toggleTheme() {
    // light → dark → system 순환
    const next: Theme =
      theme === "light" ? "dark" : theme === "dark" ? "system" : "light";
    localStorage.setItem("theme", next);
    window.dispatchEvent(new Event("themechange"));
  }

  // 서버 렌더링 시 빈 버튼 표시 (hydration mismatch 방지)
  if (!theme) {
    return (
      <button className="flex h-9 w-9 items-center justify-center rounded-md" aria-label="테마 변경" />
    );
  }

  const icon = theme === "light" ? "☀️" : theme === "dark" ? "🌙" : "💻";
  const label = theme === "light" ? "밝게" : theme === "dark" ? "어둡게" : "자동";

  return (
    <button
      onClick={toggleTheme}
      className="flex h-9 items-center gap-1.5 rounded-md px-3 text-sm font-medium text-zinc-600 transition-colors hover:bg-zinc-100 dark:text-zinc-400 dark:hover:bg-zinc-800"
      aria-label="테마 변경"
      title={`현재: ${label} — 클릭하면 변경`}
    >
      <span>{icon}</span>
      <span>{label}</span>
    </button>
  );
}
