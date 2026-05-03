/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./index.html",
    "./pages/**/*.{html,js}",
    "./components/**/*.{html,js}",
    "./src/**/*.{html,js}"
  ],
  theme: {
    extend: {
      colors: {
        // Primary Colors - Healthcare Authority Blue
        primary: {
          DEFAULT: "#1B365D", // Deep navy - Healthcare authority (blue-900)
          50: "#EFF3F8", // blue-50
          100: "#D9E4F0", // blue-100
          200: "#B3C9E1", // blue-200
          300: "#8DAED2", // blue-300
          400: "#6793C3", // blue-400
          500: "#4178B4", // blue-500
          600: "#2E5984", // Supporting hierarchy (blue-700)
          700: "#1B365D", // Primary brand color (blue-900)
          800: "#152A4A", // blue-950
          900: "#0F1E37", // blue-950
        },
        // Accent Colors - Healthcare Green
        accent: {
          DEFAULT: "#00A651", // Healthcare green - Success/ROI (green-600)
          50: "#E6F7EF", // green-50
          100: "#CCEFDF", // green-100
          200: "#99DFBF", // green-200
          300: "#66CF9F", // green-300
          400: "#33BF7F", // green-400
          500: "#00A651", // Primary accent (green-600)
          600: "#008541", // green-700
          700: "#006431", // green-800
          800: "#004321", // green-900
          900: "#002110", // green-950
        },
        // Neutral Colors - Executive Canvas
        background: "#FFFFFF", // Clean executive canvas (white)
        surface: "#F8FAFC", // Subtle section separation (slate-50)
        border: "#E2E8F0", // Form fields and card separation (slate-200)
        
        // Text Colors - Maximum Contrast
        text: {
          primary: "#1A202C", // Maximum scanning contrast (gray-900)
          secondary: "#4A5568", // Supporting without distraction (gray-600)
          tertiary: "#718096", // gray-500
        },
        
        // Semantic Colors
        success: "#00A651", // ROI highlights (green-600)
        warning: "#F59E0B", // Limited availability (amber-500)
        error: "#E53E3E", // Form validation (red-600)
        info: "#2E5984", // Information states (blue-700)
      },
      fontFamily: {
        sans: ['Inter', '-apple-system', 'BlinkMacSystemFont', 'Segoe UI', 'Roboto', 'sans-serif'],
        inter: ['Inter', 'sans-serif'],
      },
      fontSize: {
        'xs': ['0.75rem', { lineHeight: '1rem' }],
        'sm': ['0.875rem', { lineHeight: '1.25rem' }],
        'base': ['1rem', { lineHeight: '1.75rem' }],
        'lg': ['1.125rem', { lineHeight: '1.75rem' }],
        'xl': ['1.25rem', { lineHeight: '1.875rem' }],
        '2xl': ['1.5rem', { lineHeight: '2rem' }],
        '3xl': ['1.875rem', { lineHeight: '2.25rem' }],
        '4xl': ['2.25rem', { lineHeight: '2.5rem' }],
        '5xl': ['3rem', { lineHeight: '1.16' }],
        '6xl': ['3.75rem', { lineHeight: '1.1' }],
      },
      fontWeight: {
        normal: '400',
        medium: '500',
        semibold: '600',
        bold: '700',
      },
      boxShadow: {
        'sm': '0 1px 2px 0 rgba(0, 0, 0, 0.05)',
        'DEFAULT': '0 1px 3px 0 rgba(0, 0, 0, 0.1), 0 1px 2px 0 rgba(0, 0, 0, 0.06)',
        'md': '0 4px 6px -1px rgba(0, 0, 0, 0.1), 0 2px 4px -1px rgba(0, 0, 0, 0.06)',
        'lg': '0 10px 15px -3px rgba(0, 0, 0, 0.1), 0 4px 6px -2px rgba(0, 0, 0, 0.05)',
        'xl': '0 20px 25px -5px rgba(0, 0, 0, 0.1), 0 10px 10px -5px rgba(0, 0, 0, 0.04)',
        '2xl': '0 25px 50px -12px rgba(0, 0, 0, 0.25)',
        'inner': 'inset 0 2px 4px 0 rgba(0, 0, 0, 0.06)',
        'none': 'none',
      },
      borderRadius: {
        'none': '0',
        'sm': '0.25rem',
        'DEFAULT': '0.375rem',
        'md': '0.5rem',
        'lg': '0.75rem',
        'xl': '1rem',
        '2xl': '1.5rem',
        'full': '9999px',
      },
      transitionDuration: {
        '150': '150ms',
        '250': '250ms',
        '350': '350ms',
      },
      transitionTimingFunction: {
        'ease-in-out': 'cubic-bezier(0.4, 0, 0.2, 1)',
      },
      spacing: {
        '18': '4.5rem',
        '88': '22rem',
        '128': '32rem',
      },
      maxWidth: {
        '8xl': '88rem',
        '9xl': '96rem',
      },
      zIndex: {
        '60': '60',
        '70': '70',
        '80': '80',
        '90': '90',
        '100': '100',
      },
      animation: {
        'fade-in': 'fadeIn 0.5s ease-in-out',
        'slide-up': 'slideUp 0.6s ease-out',
        'counter': 'countUp 1.5s ease-out',
        'pulse-slow': 'pulse 3s cubic-bezier(0.4, 0, 0.6, 1) infinite',
      },
      keyframes: {
        fadeIn: {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
        slideUp: {
          '0%': { opacity: '0', transform: 'translateY(30px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        countUp: {
          '0%': { opacity: '0', transform: 'scale(0.8)' },
          '100%': { opacity: '1', transform: 'scale(1)' },
        },
      },
      backgroundImage: {
        'gradient-primary': 'linear-gradient(135deg, #1B365D 0%, #2E5984 100%)',
        'gradient-accent': 'linear-gradient(135deg, #008541 0%, #00A651 100%)',
      },
    },
  },
  plugins: [],
}