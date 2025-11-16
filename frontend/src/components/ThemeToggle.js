import { useState, useEffect } from "react";
import { FaCloudMoon, FaCloudSun } from "react-icons/fa";

const ThemeToggle = () => {
  const [theme, setTheme] = useState(
    () => localStorage.getItem("theme") || "light"
  );

  useEffect(() => {
    const root = document.documentElement;
    if (theme === "dark") {
      root.classList.add("dark");
    } else {
      root.classList.remove("dark");
    }
    localStorage.setItem("theme", theme);
  }, [theme]);

  return (
    <div className="flex items-center gap-2 w-full justify-end">
      <button
        onClick={() => setTheme((t) => (t === "light" ? "dark" : "light"))}
        className="flex items-center gap-2 px-3 py-1 bg-white dark:bg-zinc-200 text-purple-900 dark:text-black rounded-md border border-purple-300 hover:opacity-90 transition"
      >
        {theme === "light" ? (
          <FaCloudMoon />
        ) : (
          <FaCloudSun className="text-lg" />
        )}
        {theme === "light" ? "Dark" : "Light"}
      </button>
    </div>
  );
};

export default ThemeToggle;
