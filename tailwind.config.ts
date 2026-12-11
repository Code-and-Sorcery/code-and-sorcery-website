import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./content/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    container: {
      center: true,
      padding: "1.5rem",
      screens: { "2xl": "1200px" },
    },
    extend: {
      colors: {
        ink: {
          DEFAULT: "hsl(var(--ink))",
          sunken: "hsl(var(--ink-sunken))",
          raised: "hsl(var(--ink-raised))",
        },
        fg: {
          DEFAULT: "hsl(var(--fg))",
          dim: "hsl(var(--fg-dim))",
          faint: "hsl(var(--fg-faint))",
        },
        interactive: "hsl(var(--interactive))",
        "interactive-border": "hsl(var(--interactive-border))",
        "action-fill": "hsl(var(--action-fill))",
        "action-text": "hsl(var(--action-text))",
        "active-panel": "hsl(var(--active-panel))",
        ember: "hsl(var(--ember))",
        "ember-bright": "hsl(var(--ember-bright))",
        arcane: "hsl(var(--arcane))",
        success: "hsl(var(--success))",
        line: {
          DEFAULT: "hsl(var(--line))",
          strong: "hsl(var(--line-strong))",
        },
        /* Fills and rings that lift an element off the page. The alpha lives
           inside the custom property, since the two themes raise with opposite
           colours and cannot share one opacity. */
        veil: "hsl(var(--veil))",
        panel: {
          DEFAULT: "hsl(var(--panel))",
          strong: "hsl(var(--panel-strong))",
        },
        edge: {
          DEFAULT: "hsl(var(--edge))",
          strong: "hsl(var(--edge-strong))",
        },
      },
      fontFamily: {
        sans: ["var(--font-geist-sans)", "system-ui", "sans-serif"],
        mono: ["var(--font-geist-mono)", "ui-monospace", "monospace"],
        /* The studio's name only — the dice app's logotype face. */
        wordmark: ["var(--font-manrope)", "var(--font-geist-sans)", "sans-serif"],
      },
      letterSpacing: {
        display: "-0.035em",
      },
      borderRadius: {
        lg: "var(--radius)",
        md: "calc(var(--radius) - 4px)",
        sm: "calc(var(--radius) - 8px)",
      },
      boxShadow: {
        glow: "0 0 0 1px hsl(var(--line-strong)), 0 24px 60px -30px hsl(var(--ember) / 0.35)",
        lift: "0 30px 80px -40px hsl(var(--shade))",
      },
      keyframes: {
        "aurora-drift": {
          "0%, 100%": { transform: "translate3d(-4%, -2%, 0) scale(1)" },
          "50%": { transform: "translate3d(4%, 3%, 0) scale(1.12)" },
        },
        "pulse-dot": {
          "0%, 100%": { opacity: "1", transform: "scale(1)" },
          "50%": { opacity: "0.35", transform: "scale(0.82)" },
        },
        "rise-in": {
          from: { opacity: "0", transform: "translate3d(0, 14px, 0)" },
          to: { opacity: "1", transform: "none" },
        },
        shimmer: {
          "0%": { backgroundPosition: "200% 50%" },
          "100%": { backgroundPosition: "-200% 50%" },
        },
        "scroll-hint": {
          "0%, 100%": { opacity: "0.25", transform: "translateY(0)" },
          "50%": { opacity: "1", transform: "translateY(5px)" },
        },
      },
      animation: {
        "aurora-drift": "aurora-drift 26s ease-in-out infinite",
        "pulse-dot": "pulse-dot 2.4s ease-in-out infinite",
        "rise-in": "rise-in 0.7s cubic-bezier(0.22, 1, 0.36, 1) both",
        shimmer: "shimmer 6s linear infinite",
        "scroll-hint": "scroll-hint 2s ease-in-out infinite",
      },
    },
  },
  plugins: [],
};

export default config;
