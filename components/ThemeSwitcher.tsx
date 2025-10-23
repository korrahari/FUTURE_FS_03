"use client";
import { useState, useEffect } from "react";

const themes = [
  { name: "Light", value: "light" },
  { name: "Dark", value: "dark" },
  { name: "Aurora", value: "aurora" }
];

export default function ThemeSwitcher() {
  const [theme, setTheme] = useState("aurora");

  useEffect(() => {
    document.documentElement.classList.remove("light", "dark", "aurora");
    document.documentElement.classList.add(theme);
  }, [theme]);

  return (
    <div className="fixed top-8 right-8 z-50 flex items-center space-x-2 bg-white/80 dark:bg-gray-900/80 aurora:bg-gradient-to-r aurora:from-pink-500 aurora:to-blue-500 px-4 py-2 rounded-full shadow-lg border border-gray-300 dark:border-gray-700 aurora:border-pink-400">
      <span className="font-semibold text-sm text-gray-700 dark:text-gray-200 aurora:text-white">Theme:</span>
      {themes.map((t) => (
        <button
          key={t.value}
          className={`px-3 py-1 rounded-full font-medium text-xs transition-colors duration-200
            ${theme === t.value ?
              (t.value === "aurora" ? "bg-gradient-to-r from-pink-500 to-blue-500 text-white" : "bg-gray-800 text-white") :
              "bg-gray-200 text-gray-700 dark:bg-gray-700 dark:text-gray-200 aurora:bg-white aurora:text-pink-500"
            }`}
          onClick={() => setTheme(t.value)}
        >
          {t.name}
        </button>
      ))}
    </div>
  );
}
