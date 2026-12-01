/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: {
          50: '#f0f7ff',
          100: '#e0effe',
          200: '#bae0fd',
          300: '#7ac7fc',
          400: '#36aaf8',
          500: '#0c8ee9', // Primary blue
          600: '#0270c3',
          700: '#0159a0',
          800: '#064b85',
          900: '#0a406f',
          950: '#072a4a',
        },
        secondary: {
          50: '#fefbe8',
          100: '#fff8c2',
          200: '#ffef88',
          300: '#ffe14d',
          400: '#ffcf25',
          500: '#f4b800', // Primary gold
          600: '#d99000',
          700: '#b46a04',
          800: '#94520b',
          900: '#7a430e',
          950: '#472200',
        },
        slate: {
          50: '#f8fafc',
          100: '#f1f5f9',
          200: '#e2e8f0',
          300: '#cbd5e1',
          400: '#94a3b8',
          500: '#64748b',
          600: '#475569',
          700: '#334155',
          800: '#1e293b',
          900: '#0f172a',
          950: '#020617',
        },
        gray: {
          50: '#f9fafb',
          100: '#f3f4f6',
          200: '#e5e7eb',
          300: '#d1d5db',
          400: '#9ca3af',
          500: '#6b7280',
          600: '#4b5563',
          700: '#374151',
          800: '#1f2937',
          900: '#111827',
          950: '#030712',
        },
      },
      fontFamily: {
        sans: ['Inter', 'sans-serif'],
      },
    },
  },
  presets: [
    {
      theme: {
        extend: {
          colors: {
            gray: {
              50: '#f9fafb',
              100: '#f3f4f6',
              200: '#e5e7eb',
              300: '#d1d5db',
              400: '#9ca3af',
              500: '#6b7280',
              600: '#4b5563',
              700: '#374151',
              800: '#1f2937',
              900: '#111827',
              950: '#030712',
            }
          }
        }
      }
    }
  ],
  plugins: [],
} 