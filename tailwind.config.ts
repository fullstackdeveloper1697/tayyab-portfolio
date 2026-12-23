import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./app/**/*.{ts,tsx}", "./components/**/*.{ts,tsx}", "./lib/**/*.{ts,tsx}"],
  theme: {
    // Bootstrap breakpoints used by the reference site
    screens: { sm: "576px", md: "768px", lg: "992px", xl: "1200px", "2xl": "1440px", "3xl": "1600px" },
    extend: {
      colors: {
        primary: "#00DE51",
        // theme-aware colours (driven by CSS variables in globals.css)
        white: "rgb(var(--fg) / <alpha-value>)",
        "white-92": "rgb(var(--fg) / 0.92)",
        "white-72": "rgb(var(--fg) / 0.72)",
        "white-56": "rgb(var(--fg) / 0.56)",
        "white-40": "rgb(var(--fg) / 0.40)",
        "white-36": "rgb(var(--fg) / 0.36)",
        "white-8": "rgb(var(--fg) / 0.08)",
        "white-6": "rgb(var(--fg) / 0.06)",
        ink: "rgb(var(--bg) / <alpha-value>)",
        card: "rgb(var(--inner) / <alpha-value>)",
        line: "rgb(var(--fg) / 0.08)",
        snow: "#ffffff",
      },
      fontFamily: {
        sans: ['"Inter Variable"', "Inter", "system-ui", "sans-serif"],
        display: ['"Apfel Grotezk"', '"Familjen Grotesk"', '"Inter Variable"', "sans-serif"],
        serif: ['"EB Garamond"', "Georgia", "serif"],
      },
      letterSpacing: { tightest: "-0.04em", tighter2: "-0.02em" },
      boxShadow: {
        soft: "var(--shadow-soft)",
        pill: "var(--shadow-pill)",
      },
      keyframes: {
        marquee: { from: { transform: "translateX(0)" }, to: { transform: "translateX(-50%)" } },
        spin: { to: { transform: "rotate(360deg)" } },
        blink: { "50%": { opacity: "0" } },
        pulseDot: { "0%,100%": { boxShadow: "0 0 0 0 rgba(0,222,81,.5)" }, "50%": { boxShadow: "0 0 0 5px rgba(0,222,81,0)" } },
      },
      animation: {
        marquee: "marquee 28s linear infinite",
        "spin-slow": "spin 14s linear infinite",
        blink: "blink 1s step-end infinite",
        "pulse-dot": "pulseDot 2s ease-in-out infinite",
      },
    },
  },
  plugins: [],
};
export default config;
