import type { Config } from "tailwindcss";
const config: Config = {
  content: ["./app/**/*.{ts,tsx}", "./components/**/*.{ts,tsx}"],
  theme: {
    extend: {
      fontFamily: { sans: ["var(--font-sans)", "sans-serif"], serif: ["var(--font-serif)", "serif"] },
      colors: { ink: "#28231F", cream: "#FAF8F5", sand: "#F0E9E1", cocoa: "#382B2A", gold: "#E8C8A5", clay: "#A17A60", rose: "#936D67" },
    },
  },
  plugins: [],
};
export default config;
