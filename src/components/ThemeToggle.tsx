"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { Moon, Sun } from "lucide-react";

export function ThemeToggle() {
  const [dark, setDark] = useState(false);

  useEffect(() => {
    const saved = localStorage.getItem("theme");
    if (saved === "dark") {
      document.documentElement.classList.add("dark");
      setDark(true);
    }
  }, []);

  function handleToggle() {
    const next = !dark;
    setDark(next);
    document.documentElement.classList.toggle("dark", next);
    localStorage.setItem("theme", next ? "dark" : "light");
  }

  return (
    <div className="flex items-center gap-3">
      <Link
        href="/biblioteca"
        className="text-sm font-medium text-[#1E3A8A] transition hover:underline dark:text-[#60A5FA]"
      >
        Biblioteca
      </Link>

      <button
        type="button"
        onClick={handleToggle}
        aria-label="Alternar tema"
        className="rounded-full border border-[#E5E2DC] bg-[#F3F1EC] p-2 text-[#1E3A8A] transition hover:border-[#1E3A8A] dark:border-[#2C2B29] dark:bg-[#1D1D1B] dark:text-[#60A5FA] dark:hover:border-[#60A5FA]"
      >
        {dark ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
      </button>
    </div>
  );
}
