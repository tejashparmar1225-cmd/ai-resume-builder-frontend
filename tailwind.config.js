/** @type {import('tailwindcss').Config} */
export default {
  darkMode: ["class"],
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      colors: {
        border: "hsl(var(--border))",
        input: "hsl(var(--input))",
        ring: "hsl(var(--ring))",
        background: "hsl(var(--background))",
        foreground: "hsl(var(--foreground))",
        
        // 🟥 Added Destructive Color Config to fix the crash
        destructive: {
          DEFAULT: "#ef4444", // Clean semantic red (Tailwind red-500)
          hover: "#dc2626",   // Slightly darker red for button states (red-600)
          foreground: "#ffffff",
        },

        primary: {
          DEFAULT: "#6366f1", // Modern Indigo
          hover: "#4f46e5",
          foreground: "#ffffff",
        },
        secondary: {
          DEFAULT: "#a855f7", // Electric Purple (AI Accent)
          hover: "#9333ea",
          foreground: "#ffffff",
        },
        muted: {
          DEFAULT: "#f1f5f9",
          dark: "#1e293b",
          foreground: "#64748b",
        },
        accent: {
          DEFAULT: "#f8fafc",
          dark: "#0f172a",
          foreground: "#0f172a",
        },
        card: {
          DEFAULT: "#ffffff",
          dark: "#13131a",
          foreground: "#0f172a",
        },
      },
      borderRadius: {
        xl: "1rem",
        lg: "0.75rem",
        md: "0.5rem",
        sm: "0.25rem",
      },
      boxShadow: {
        'premium': '0 4px 20px -2px rgba(15, 23, 42, 0.05), 0 2px 12px -1px rgba(15, 23, 42, 0.03)',
        'glow': '0 0 20px -3px rgba(99, 102, 241, 0.15)',
      },
    },
  },
  plugins: [],
}