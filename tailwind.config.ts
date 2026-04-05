import type { Config } from "tailwindcss";

const config: Config = {
  // Tailwind v4 needs these paths to know where to look for class names.
  // Without it, Tailwind may scan too broadly and slow down PostCSS builds.
  content: ["./src/**/*.{js,ts,jsx,tsx,mdx}"],
  theme: {
    extend: {},
  },
  plugins: [],
};

export default config;

