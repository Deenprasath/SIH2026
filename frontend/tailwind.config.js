/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        brand: {
          50: '#f0f7ff',
          100: '#e0effe',
          200: '#bae0fd',
          300: '#7cc5fb',
          400: '#36a6f7',
          500: '#0c87eb',
          600: '#016bc9',
          700: '#0255a2',
          800: '#064985',
          900: '#0b3d6f',
          950: '#07274a',
        },
        navy: {
          800: '#0f172a',
          850: '#0b1120',
          900: '#030712',
          950: '#02040a',
        },
        cyber: {
          emerald: '#10b981',
          blue: '#3b82f6',
          purple: '#8b5cf6',
          amber: '#f59e0b',
          rose: '#ef4444'
        }
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', '-apple-system', 'BlinkMacSystemFont', 'Segoe UI', 'Roboto', 'sans-serif'],
        mono: ['JetBrains Mono', 'Fira Code', 'monospace']
      },
      boxShadow: {
        'glass': '0 8px 32px 0 rgba(0, 0, 0, 0.08)',
        'glass-dark': '0 8px 32px 0 rgba(0, 0, 0, 0.37)',
        'cyber-glow': '0 0 20px -5px rgba(59, 130, 246, 0.5)',
        'cyber-green': '0 0 20px -5px rgba(16, 185, 129, 0.5)',
      }
    },
  },
  plugins: [],
}
