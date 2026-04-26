import { motion } from "framer-motion";
import { useState, useEffect } from "react";
import { FaRegMoon } from "react-icons/fa";
import { GoSun } from "react-icons/go";

export const ThemeToggle = () => {
  const [isDark, setIsDark] = useState(
    document.documentElement.classList.contains("dark"),
  );

  useEffect(() => {
    const root = window.document.documentElement;
    if (isDark) {
      root.classList.add("dark");
      localStorage.setItem("theme", "dark");
    } else {
      root.classList.remove("dark");
      localStorage.setItem("theme", "light");
    }
  }, [isDark]);

  return (
    <motion.button
      whileTap={{ scale: 0.9 }}
      onClick={() => setIsDark(!isDark)}
      className="p-2 ml-4 rounded-full bg-white dark:bg-secondary-900 "
    >
      {isDark ? <FaRegMoon /> : <GoSun />}
    </motion.button>
  );
};
