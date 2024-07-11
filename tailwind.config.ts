import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    screens: {
      '3xl': {'max': '1600px'},
      '2xl': {'max': '1536px'},
      'xl': {'max': '1440px'},
      '3lg': {'max': '1367px'},
      '2lg': {'max': '1280px'},
      'lg': {'max': '1200px'},
      '3md': {'max': '1024px'},
      '2md': {'max': '991px'},
      'md': {'max': '768px'},
      '3sm': {'max': '640px'},
      '2sm': {'max': '520px'},
      'sm': {'max': '420px'},
      'xs': {'max': '360px'},
    },
    extend: {
      fontFamily: {
        "primary-reg": ['Geometria Regular', 'system-ui, -apple-system, BlinkMacSystemFont, sans-serif'],
        "primary-med": ['Geometria Medium', 'system-ui, -apple-system, BlinkMacSystemFont, sans-serif'],
        "primary-bold": ['Geometria Bold', 'system-ui, -apple-system, BlinkMacSystemFont, sans-serif'],
        "primary-heavy": ['Geometria Heavy', 'system-ui, -apple-system, BlinkMacSystemFont, sans-serif'],
        "primary-heavy-italic": ['Geometria HeavyItalic', 'system-ui, -apple-system, BlinkMacSystemFont, sans-serif'],
      },
      colors: {
        'bg': '#1C1A24',
        'primary': '#806CF5',
      },
    },
  },
  plugins: [],
};
export default config;
