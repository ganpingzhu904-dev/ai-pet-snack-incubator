import type { Config } from 'tailwindcss'

export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        canvas: '#f5f1e8',
        ink: '#24312c',
        sage: {
          50: '#f1f5ef',
          100: '#e1eadc',
          200: '#c8d8c2',
          300: '#a9bea1',
          400: '#86a47e',
          500: '#668260',
          600: '#526d4d',
          700: '#3f563c',
        },
        clay: {
          50: '#fdf5ef',
          100: '#f7e3d5',
          200: '#efd0b9',
          300: '#e4a579',
          400: '#d68a5c',
          500: '#c96f43',
          600: '#a95634',
        },
      },
      boxShadow: {
        card: '0 18px 50px -30px rgba(67, 74, 61, 0.35)',
        float: '0 24px 70px -30px rgba(67, 74, 61, 0.45)',
      },
      fontFamily: {
        sans: ['Inter', 'PingFang SC', 'Microsoft YaHei', 'system-ui', 'sans-serif'],
      },
    },
  },
  plugins: [],
} satisfies Config
