import React from "react";
import { useApp } from "../context/AppContext";
import { Sun, Moon } from "lucide-react";

export const ThemeToggle: React.FC = () => {
  const { theme, toggleTheme } = useApp();

  return (
    <button
      onClick={toggleTheme}
      id="theme-toggle"
      className="p-2 rounded-xl bg-gray-100 hover:bg-gray-200 dark:bg-slate-800 dark:hover:bg-slate-700 text-gray-800 dark:text-gray-100 transition-all duration-300 relative overflow-hidden group border border-gray-200 dark:border-slate-700"
      aria-label="Toggle Theme"
    >
      <div className="flex items-center justify-center relative w-5 h-5">
        {theme === "light" ? (
          <Moon className="w-5 h-5 text-indigo-600 transition-transform duration-300 rotate-0 scale-100" />
        ) : (
          <Sun className="w-5 h-5 text-amber-400 transition-transform duration-300 rotate-180 scale-100" />
        )}
      </div>
    </button>
  );
};
