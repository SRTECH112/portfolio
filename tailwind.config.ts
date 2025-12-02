import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/content/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        background: "var(--background)",
        foreground: "var(--foreground)",
        primary: {
          DEFAULT: "#A855F7",
          soft: "#8B5CF6",
        },
        muted: "#0A0A0A",
      },
      borderRadius: {
        xl: "1.5rem",
        "2xl": "1.75rem",
        "3xl": "2.25rem",
      },
      boxShadow: {
        "soft-glow": "0 0 40px rgba(168, 85, 247, 0.65)",
      },
      backgroundImage: {
        "hero-radial":
          "radial-gradient(circle at top, rgba(168,85,247,0.38), transparent 55%), radial-gradient(circle at bottom, rgba(10,10,10,0.96), #020617)",
      },
    },
  },
  plugins: [],
};
export default config;
