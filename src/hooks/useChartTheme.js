// src/hooks/useChartTheme.js

import useThemeStore from "@/store/themeStore";

const useChartTheme = () => {
  const activeTheme = useThemeStore((state) => state.activeTheme);

  return {
    activeTheme,

    colors: {
      background: "hsl(var(--background))",
      card: "hsl(var(--card))",
      foreground: "hsl(var(--foreground))",
      mutedForeground: "hsl(var(--muted-foreground))",
      border: "hsl(var(--border))",
      primary: "hsl(var(--primary))",
      secondary: "hsl(var(--secondary))",
      destructive: "hsl(var(--destructive))",
    },
  };
};

export default useChartTheme;