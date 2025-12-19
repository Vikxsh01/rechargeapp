/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,jsx}",
  ],
  darkMode: 'class',
  theme: {
    extend: {
      // ============================================
      // COLOR SYSTEM (Jio-inspired, Web-Optimized)
      // ============================================
      colors: {
        brand: {
          primary: "#F97316",
          dark: "#C2410C",
          'primary-dark': "#C2410C",
          light: "#FFF7ED",
          'primary-light': "#FFF7ED",
          accent: "#FB923C",
          'accent-light': "#FFEDD5",
        },
        // Status Colors
        success: {
          DEFAULT: "#16A34A",
          light: "#D1FAE5",
          dark: "#15803D",
        },
        warning: {
          DEFAULT: "#F59E0B",
          light: "#FEF3C7",
          dark: "#D97706",
        },
        danger: {
          DEFAULT: "#DC2626",
          light: "#FEE2E2",
          dark: "#B91C1C",
        },
        // Grayscale (desktop-friendly)
        gray: {
          50: "#F9FAFB",
          100: "#F3F4F6",
          200: "#E5E7EB",
          300: "#D1D5DB",
          400: "#9CA3AF",
          500: "#6B7280",
          600: "#4B5563",
          700: "#374151",
          800: "#1F2937",
          900: "#111827",
          950: "#030712",
        },
      },
      
      // ============================================
      // GRADIENT TOKENS
      // ============================================
      backgroundImage: {
        'gradient-orange': 'linear-gradient(to right, #F97316, #FB923C)',
        'gradient-orange-light': 'linear-gradient(to right, #FB923C, #FBBF24)',
        'gradient-primary': 'linear-gradient(135deg, #F97316 0%, #C2410C 100%)',
        'gradient-header': 'linear-gradient(135deg, #F97316 0%, #EA580C 100%)',
        'gradient-card-hover': 'linear-gradient(135deg, rgba(249, 115, 22, 0.05) 0%, rgba(251, 146, 60, 0.05) 100%)',
      },
      
      // ============================================
      // TYPOGRAPHY SYSTEM (Desktop-first)
      // ============================================
      fontSize: {
        'h1': ['42px', { lineHeight: '1.2', letterSpacing: '-0.02em', fontWeight: '700' }],
        'h2': ['32px', { lineHeight: '1.2', letterSpacing: '-0.01em', fontWeight: '700' }],
        'h3': ['28px', { lineHeight: '1.2', letterSpacing: '-0.01em', fontWeight: '600' }],
        'h4': ['24px', { lineHeight: '1.3', letterSpacing: '0', fontWeight: '600' }],
        'body-lg': ['18px', { lineHeight: '1.5', letterSpacing: '0', fontWeight: '400' }],
        'body': ['16px', { lineHeight: '1.5', letterSpacing: '0', fontWeight: '400' }],
        'caption': ['14px', { lineHeight: '1.5', letterSpacing: '0', fontWeight: '400' }],
        'small': ['12px', { lineHeight: '1.4', letterSpacing: '0.01em', fontWeight: '400' }],
      },
      fontFamily: {
        sans: [
          '-apple-system',
          'BlinkMacSystemFont',
          '"Segoe UI"',
          'Roboto',
          '"Helvetica Neue"',
          'Arial',
          'sans-serif',
        ],
      },
      fontWeight: {
        normal: '400',
        medium: '500',
        semibold: '600',
        bold: '700',
      },
      
      // ============================================
      // SPACING & LAYOUT RULES (Desktop Grid System)
      // ============================================
      spacing: {
        'space-sm': '8px',
        'space-md': '16px',
        'space-lg': '24px',
        'space-xl': '32px',
        'space-2xl': '48px',
        'space-3xl': '64px',
      },
      container: {
        center: true,
        padding: {
          DEFAULT: '1.5rem',
          sm: '2rem',
          lg: '2rem',
          xl: '2rem',
          '2xl': '3rem',
        },
        screens: {
          sm: '640px',
          md: '768px',
          lg: '1024px',
          xl: '1280px',
          '2xl': '1440px',
        },
      },
      
      // ============================================
      // BORDER RADIUS
      // ============================================
      borderRadius: {
        'xs': '0.25rem',
        'sm': '0.375rem',
        'md': '0.5rem',
        'lg': '0.75rem',
        'xl': '1rem',
        '2xl': '1.25rem',
        '3xl': '1.5rem',
        'full': '9999px',
      },
      
      // ============================================
      // SHADOWS (Card, Glass, Depth)
      // ============================================
      boxShadow: {
        // Primary card shadow
        'card': '0 4px 20px rgba(0, 0, 0, 0.08)',
        'card-hover': '0 6px 24px rgba(0, 0, 0, 0.12)',
        'card-lg': '0 10px 40px rgba(0, 0, 0, 0.1)',
        // Soft shadows
        'soft': '0 2px 8px rgba(0, 0, 0, 0.04)',
        'soft-lg': '0 4px 16px rgba(0, 0, 0, 0.06)',
        // Modal shadows
        'modal': '0 20px 60px rgba(0, 0, 0, 0.15)',
        'modal-lg': '0 25px 80px rgba(0, 0, 0, 0.2)',
        // Header/Sticky shadows
        'header': '0 2px 12px rgba(0, 0, 0, 0.06)',
        // Button shadows
        'button': '0 2px 8px rgba(249, 115, 22, 0.2)',
        'button-hover': '0 4px 12px rgba(249, 115, 22, 0.3)',
        // Inner shadow
        'inner': 'inset 0 2px 4px rgba(0, 0, 0, 0.06)',
      },
      
      // ============================================
      // BACKDROP BLUR (Glass Effects)
      // ============================================
      backdropBlur: {
        'xs': '2px',
        'sm': '4px',
        'md': '8px',
        'lg': '12px',
        'xl': '16px',
      },
      
      // ============================================
      // TRANSITIONS & ANIMATIONS
      // ============================================
      transitionDuration: {
        'fast': '150ms',
        'normal': '200ms',
        'slow': '300ms',
        'slower': '500ms',
      },
      transitionTimingFunction: {
        'smooth': 'cubic-bezier(0.4, 0, 0.2, 1)',
        'bounce-in': 'cubic-bezier(0.68, -0.55, 0.265, 1.55)',
        'ease-spring': 'cubic-bezier(0.175, 0.885, 0.32, 1.275)',
      },
      
      // ============================================
      // Z-INDEX SCALE
      // ============================================
      zIndex: {
        'dropdown': '1000',
        'sticky': '1020',
        'fixed': '1030',
        'modal-backdrop': '1040',
        'modal': '1050',
        'popover': '1060',
        'tooltip': '1070',
      },
    },
  },
  plugins: [],
}
