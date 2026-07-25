import { useEffect } from "react";
import { Moon, Sun } from "lucide-react";
import useThemeStore from "@/store/themeStore";

const ThemeToggle = () => {
  const activeTheme = useThemeStore((state) => state.activeTheme);
  const toggleTheme = useThemeStore((state) => state.toggleTheme);
  const initializeTheme = useThemeStore((state) => state.initializeTheme);

  useEffect(() => {
    initializeTheme();
  }, [initializeTheme]);

  const isDark = activeTheme === "dark";

  return (
    <button
      type="button"
      aria-label="Toggle Theme"
      title="Toggle Theme"
      onClick={toggleTheme}
      className="
        relative
        inline-flex
        h-10
        w-10
        items-center
        justify-center
        rounded-xl
        border
        border-slate-200
        dark:border-slate-800
        bg-white
        dark:bg-slate-950
        text-slate-600
        dark:text-slate-400
        shadow-sm
        transition-all
        duration-300
        hover:border-slate-300
        dark:hover:border-slate-700
        hover:text-slate-900
        dark:hover:text-slate-100
        focus-visible:outline-none
        focus-visible:ring-2
        focus-visible:ring-primary/50
        active:scale-95
      "
    >
      {/* Icon Transition Group with Rotation Effect */}
      <div className="relative h-5 w-5">
        <Sun 
          className={`
            absolute h-5 w-5 transition-all duration-500 ease-in-out
            ${isDark ? "rotate-0 scale-100 opacity-100" : "-rotate-90 scale-0 opacity-0"}
          `} 
        />
        <Moon 
          className={`
            absolute h-5 w-5 transition-all duration-500 ease-in-out
            ${isDark ? "rotate-90 scale-0 opacity-0" : "rotate-0 scale-100 opacity-100"}
          `} 
        />
      </div>
    </button>
  );
};

export default ThemeToggle;