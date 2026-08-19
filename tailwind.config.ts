import type { Config } from "tailwindcss";

/**
 * Ghost Tree Livestock Supply — brand theme.
 *
 * Palette direction: western, premium, rugged. Black/charcoal, warm tan,
 * muted rust, cream, and natural ranch tones. Adjust the hex values below to
 * fine-tune the brand; every page and component reads from these tokens.
 */
const config: Config = {
  content: [
    "./app/**/*.{ts,tsx}",
    "./components/**/*.{ts,tsx}",
    "./data/**/*.{ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        // Core neutrals
        charcoal: {
          DEFAULT: "#1c1a17", // near-black warm charcoal
          800: "#26231f",
          700: "#33302b",
          600: "#4a4640",
        },
        cream: {
          DEFAULT: "#f6f1e7", // primary light background
          200: "#efe7d6",
        },
        // Warm tan / sand
        tan: {
          DEFAULT: "#c9a97e",
          light: "#ddc6a4",
          dark: "#a8875c",
        },
        // Brand gold (accent / calls to action). Token is still named `rust`
        // so existing class names keep working — only the values are gold.
        rust: {
          DEFAULT: "#c8a02e", // rich gold — button fills, badges, chips
          light: "#e3c15a", // bright gold — accents on dark/charcoal
          dark: "#8a6a12", // deep old gold — text on light backgrounds, hovers
        },
        // Natural ranch greens / earth
        sage: {
          DEFAULT: "#6b7256",
          dark: "#4f5540",
        },
      },
      fontFamily: {
        // Display: strong western-leaning slab; Body: clean humanist sans.
        // Loaded via next/font in app/layout.tsx as CSS variables.
        display: ["var(--font-display)", "Georgia", "serif"],
        sans: ["var(--font-body)", "system-ui", "sans-serif"],
      },
      maxWidth: {
        content: "80rem",
      },
      boxShadow: {
        card: "0 1px 2px rgba(28,26,23,0.06), 0 8px 24px -12px rgba(28,26,23,0.25)",
      },
    },
  },
  plugins: [],
};

export default config;
