import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  darkMode: "class",
  theme: {
    extend: {
      // <----- OS CODE ----->
      colors: {
        px: {
          night: "#1b1030",
          plum: "#2d1b4e",
          plum2: "#3d2668",
          cream: "#fff4d6",
          coral: "#ff6b6b",
          gold: "#ffd166",
          mint: "#06d6a0",
          cyan: "#4cc9f0",
        },
      },
      fontFamily: {
        pixel: ["var(--font-pixel)", "monospace"],
        body: ["var(--font-body)", "monospace"],
      },
      // <----- GAME CODE ----->
      // fontFamily: {
      //   sans: ["var(--font-inter)", "sans-serif"],
      //   display: ["var(--font-space-grotesk)", "sans-serif"],
      // },
      // colors: {
      //   dark: {
      //     DEFAULT: "#000000",
      //     elevation: "#0A0A0A",
      //     surface: "#171717",
      //     card: "#121212",
      //   },
      // },
      animation: {
        "grid-fade": "gridFade 8s ease-in-out infinite alternate",
      },
      keyframes: {
        gridFade: {
          "0%": { opacity: "0.3" },
          "100%": { opacity: "0.7" },
        },
      },
    },
  },
  plugins: [],
};
export default config;
