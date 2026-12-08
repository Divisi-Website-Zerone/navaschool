import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./src/**/*.{js,ts,jsx,tsx,mdx}"],
  theme: {
    extend: {
      colors: {
        lav: "#b3a1f2",
        lavDeep: "#a78eef",
        sky: "#93d2f0",
        sage: "#8cb573",
        cream: "#f4edde",
      },
      fontFamily: {
        sans: ["Poppins", "system-ui", "sans-serif"],
        hand: ["Caveat", "cursive"],
      },
      maxWidth: { page: "1680px" },
    },
  },
  plugins: [],
};

export default config;
