/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        background: "#fcfcfd",
        surface: "#ffffff",
        "surface-muted": "#f8fafc",
        "surface-border": "#e2e8f0",
        "surface-border-strong": "#cbd5e1",
        primary: {
          DEFAULT: "#0f172a", // Deep Ink Slate
          hover: "#1e293b",
        },
        accent: {
          DEFAULT: "#2563eb", // Royal Cobalt
          hover: "#1d4ed8",
        },
        emerald: {
          DEFAULT: "#059669",
          hover: "#047857",
        },
        amber: {
          DEFAULT: "#d97706",
          hover: "#b45309",
        },
      },
      fontFamily: {
        sans: ['"Plus Jakarta Sans"', 'system-ui', 'sans-serif'],
        display: ['"Space Grotesk"', 'sans-serif'],
        mono: ['"JetBrains Mono"', 'monospace'],
      },
      boxShadow: {
        'subtle': '0 1px 3px 0 rgba(0, 0, 0, 0.04), 0 1px 2px -1px rgba(0, 0, 0, 0.02)',
        'card': '0 4px 16px -2px rgba(15, 23, 42, 0.05)',
        'elevated': '0 12px 32px -4px rgba(15, 23, 42, 0.08)',
      }
    },
  },
  plugins: [],
}
