// src/store/themeStore.js

import { create } from "zustand";
import { persist } from "zustand/middleware";

const getSystemTheme = () => {
  if (typeof window === "undefined") {
    return "light";
  }

  return window.matchMedia("(prefers-color-scheme: dark)").matches
    ? "dark"
    : "light";
};

const applyTheme = (theme) => {
  if (typeof document === "undefined") {
    return "light";
  }

  const root = document.documentElement;

  const activeTheme =
    theme === "system" ? getSystemTheme() : theme;

  root.classList.remove("light", "dark");
  root.classList.add(activeTheme);

  root.style.colorScheme = activeTheme;

  return activeTheme;
};

const useThemeStore = create(
  persist(
    (set, get) => ({
      theme: "system",
      activeTheme: "light",

      setTheme: (theme) => {
        const activeTheme = applyTheme(theme);

        set({
          theme,
          activeTheme,
        });
      },

      toggleTheme: () => {
        const currentTheme = get().theme;

        const currentActiveTheme =
          currentTheme === "system"
            ? getSystemTheme()
            : currentTheme;

        const nextTheme =
          currentActiveTheme === "dark"
            ? "light"
            : "dark";

        const activeTheme = applyTheme(nextTheme);

        set({
          theme: nextTheme,
          activeTheme,
        });
      },

      initializeTheme: () => {
        const savedTheme = get().theme || "system";

        const activeTheme = applyTheme(savedTheme);

        set({
          activeTheme,
        });
      },
    }),
    {
      name: "theme-storage",

      onRehydrateStorage: () => (state) => {
        state?.initializeTheme?.();
      },
    }
  )
);

export default useThemeStore;