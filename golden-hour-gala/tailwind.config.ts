import type { Config } from "tailwindcss";
const config: Config = {
  content: ["./app/**/*.{ts,tsx}", "./components/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        ivory: "#F8F0E5", pearl: "#FFFCF7", champ: "#DCC39F", gold: "#B99A6D", caramel: "#C58C69",
        dusty: "#D7AAA5", blush: "#E8C5BC", sage: "#A8B19A", sagedeep: "#78856F", mocha: "#88775D",
        charcoal: "#493E35", twilight: "#35465B",
        berry: "#2A3C57", rose: "#C98C73", ink: "#262B36", taupe: "#8B7A67", line: "#E6D6BF", warm: "#F6EEE0", navy: "#26364F", midnight: "#1B2638", apricot: "#F2C6A0", coral: "#E39A82", olive: "#6F7D52", mist: "#DCE5EA",
      },
      fontFamily: {
        amiri: ["var(--font-amiri)", "serif"],
        sans: ["var(--font-tajawal)", "sans-serif"],
        cormorant: ["var(--font-cormorant)", "serif"],
      },
    },
  },
  plugins: [],
};
export default config;
