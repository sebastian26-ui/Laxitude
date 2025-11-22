import type { Config } from "tailwindcss";
import tailwindcssAnimate from "tailwindcss-animate";

const config: Config = {
  darkMode: ["class"],
  content: ["./index.html", "./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        brand: {
          50: "#eef4ff",
          100: "#dbe6ff",
          200: "#bfcfff",
          500: "#4e60ff",
          600: "#3248ea",
          900: "#12174b"
        }
      },
      fontFamily: {
        sans: ['"Inter"', "system-ui", "sans-serif"]
      },
      boxShadow: {
        card: "0 20px 45px rgba(15, 23, 42, 0.08)"
      }
    }
  },
  plugins: [tailwindcssAnimate]
};

export default config;

