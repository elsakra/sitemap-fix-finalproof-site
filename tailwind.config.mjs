/** @type {import('tailwindcss').Config} */
export default {
  content: ['./src/**/*.{astro,html,js,jsx,md,mdx,svelte,ts,tsx,vue}'],
  theme: {
    extend: {
      colors: {
        primary: {
          50: '#e8f2f8',
          100: '#d1e5f1',
          500: '#4ade80',
          600: '#22c55e',
          900: '#1e3a5f'
        },
        accent: {
          500: '#4ade80',
          600: '#22c55e'
        }
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif']
      }
    },
  },
  plugins: [],
}