// src/hooks/useTheme.js

import { useEffect } from "react";
import useThemeStore from "@/store/themeStore";

export default function useTheme() {
  const {
    theme,
    setTheme,
    toggleTheme,
  } = useThemeStore();

  /* ==========================
     APPLY THEME
  ========================== */

  useEffect(() => {
    const root =
      document.documentElement;

    root.classList.remove(
      "light",
      "dark"
    );

    if (theme === "system") {
      const prefersDark =
        window.matchMedia(
          "(prefers-color-scheme: dark)"
        ).matches;

      root.classList.add(
        prefersDark
          ? "dark"
          : "light"
      );
    } else {
      root.classList.add(theme);
    }
  }, [theme]);

  /* ==========================
     SYSTEM THEME LISTENER
  ========================== */

  useEffect(() => {
    if (theme !== "system")
      return;

    const mediaQuery =
      window.matchMedia(
        "(prefers-color-scheme: dark)"
      );

    const handleChange =
      (event) => {
        const root =
          document.documentElement;

        root.classList.remove(
          "light",
          "dark"
        );

        root.classList.add(
          event.matches
            ? "dark"
            : "light"
        );
      };

    mediaQuery.addEventListener(
      "change",
      handleChange
    );

    return () => {
      mediaQuery.removeEventListener(
        "change",
        handleChange
      );
    };
  }, [theme]);

  return {
    theme,
    setTheme,
    toggleTheme,

    isDark:
      theme === "dark",

    isLight:
      theme === "light",

    isSystem:
      theme === "system",
  };
}