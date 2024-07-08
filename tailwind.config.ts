import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        "primary-reg": ['Geometria Regular', 'system-ui, -apple-system, BlinkMacSystemFont, sans-serif'],
        "primary-med": ['Geometria Medium', 'system-ui, -apple-system, BlinkMacSystemFont, sans-serif'],
        "primary-bold": ['Geometria Bold', 'system-ui, -apple-system, BlinkMacSystemFont, sans-serif'],
        "primary-heavy": ['Geometria Heavy', 'system-ui, -apple-system, BlinkMacSystemFont, sans-serif'],
        "primary-heavy-italic": ['Geometria HeavyItalic', 'system-ui, -apple-system, BlinkMacSystemFont, sans-serif'],
      },
    },
  },
  plugins: [],
};
export default config;
