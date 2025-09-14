import { useEffect, useState } from "react";
import { BsSun, BsMoon } from "react-icons/bs";

function ThemeToggle() {
  const [darkMode, setDarkMode] = useState(false);

  // ✅ Load preference on mount
  useEffect(() => {
    const stored = localStorage.getItem("theme");
    if (stored === "dark") {
      setDarkMode(true);
      document.documentElement.classList.add("dark");
    }
  }, []);

  // ✅ Toggle theme
  const toggleTheme = () => {
    if (darkMode) {
      document.documentElement.classList.remove("dark");
      localStorage.setItem("theme", "light");
      setDarkMode(false);
    } else {
      document.documentElement.classList.add("dark");
      localStorage.setItem("theme", "dark");
      setDarkMode(true);
    }
  };

  return (
    <button
      onClick={toggleTheme}
      className="absolute top-4 right-4 bg-white dark:bg-gray-700 p-2 rounded-full shadow-md hover:scale-105 transition"
    >
      {darkMode ? (
        <BsSun className="text-yellow-400" size={20} />
      ) : (
        <BsMoon className="text-gray-800" size={20} />
      )}
    </button>
  );
}

export default ThemeToggle;
