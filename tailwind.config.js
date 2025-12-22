/** @type {import('tailwindcss').Config} */
module.exports = {
  darkMode: ["class"],
  content: [
    './pages/**/*.{ts,tsx}',
    './components/**/*.{ts,tsx}',
    './app/**/*.{ts,tsx}',
    './src/**/*.{ts,tsx}',
  ],
  prefix: "",
  theme: {
    container: {
      center: true,
      padding: "2rem",
      screens: {
        "2xl": "1400px",
      },
    },
    extend: {
      colors: {
        border: "var(--color-border)", /*slate-200*/
        input: "var(--color-input)", /*slate-200*/
        ring: "var(--color-ring)", /*orange-500*/
        background: "var(--color-background)", /*gray-50*/
        foreground: "var(--color-foreground)", /*slate-800*/
        primary: {
          DEFAULT: "var(--color-primary)", /*slate-800*/
          foreground: "var(--color-primary-foreground)", /*white*/
        },
        secondary: {
          DEFAULT: "var(--color-secondary)", /*slate-600*/
          foreground: "var(--color-secondary-foreground)", /*white*/
        },
        destructive: {
          DEFAULT: "var(--color-destructive)", /*red-600*/
          foreground: "var(--color-destructive-foreground)", /*white*/
        },
        muted: {
          DEFAULT: "var(--color-muted)", /*slate-100*/
          foreground: "var(--color-muted-foreground)", /*slate-500*/
        },
        accent: {
          DEFAULT: "var(--color-accent)", /*orange-500*/
          foreground: "var(--color-accent-foreground)", /*white*/
        },
        popover: {
          DEFAULT: "var(--color-popover)", /*white*/
          foreground: "var(--color-popover-foreground)", /*slate-700*/
        },
        card: {
          DEFAULT: "var(--color-card)", /*white*/
          foreground: "var(--color-card-foreground)", /*slate-700*/
        },
        success: {
          DEFAULT: "var(--color-success)", /*emerald-600*/
          foreground: "var(--color-success-foreground)", /*white*/
        },
        warning: {
          DEFAULT: "var(--color-warning)", /*amber-600*/
          foreground: "var(--color-warning-foreground)", /*white*/
        },
        error: {
          DEFAULT: "var(--color-error)", /*red-600*/
          foreground: "var(--color-error-foreground)", /*white*/
        },
      },
      borderRadius: {
        lg: "var(--radius-lg)", /*18px*/
        md: "var(--radius-md)", /*12px*/
        sm: "var(--radius-sm)", /*6px*/
        xl: "var(--radius-xl)", /*24px*/
      },
      fontFamily: {
        heading: ['Outfit', 'sans-serif'],
        body: ['Source Sans 3', 'sans-serif'],
        caption: ['Inter', 'sans-serif'],
        mono: ['JetBrains Mono', 'monospace'],
      },
      fontSize: {
        'heading-1': ['2.25rem', { lineHeight: '1.2', fontWeight: '700' }],
        'heading-2': ['1.875rem', { lineHeight: '1.25', fontWeight: '600' }],
        'heading-3': ['1.5rem', { lineHeight: '1.3', fontWeight: '600' }],
        'heading-4': ['1.25rem', { lineHeight: '1.4', fontWeight: '500' }],
        'heading-5': ['1.125rem', { lineHeight: '1.5', fontWeight: '500' }],
        'body': ['1rem', { lineHeight: '1.6', fontWeight: '400' }],
        'caption': ['0.875rem', { lineHeight: '1.4', fontWeight: '400', letterSpacing: '0.025em' }],
      },
      boxShadow: {
        'warm-sm': '0 1px 3px rgba(30, 41, 59, 0.08)',
        'warm-md': '0 4px 12px rgba(30, 41, 59, 0.10)',
        'warm-lg': '0 8px 25px rgba(30, 41, 59, 0.12)',
        'warm-xl': '0 20px 40px rgba(30, 41, 59, 0.15)',
      },
      transitionTimingFunction: {
        'smooth': 'cubic-bezier(0.25, 0.46, 0.45, 0.94)',
      },
      spacing: {
        '18': '4.5rem',
        '88': '22rem',
      },
      keyframes: {
        "accordion-down": {
          from: { height: "0" },
          to: { height: "var(--radix-accordion-content-height)" },
        },
        "accordion-up": {
          from: { height: "var(--radix-accordion-content-height)" },
          to: { height: "0" },
        },
      },
      animation: {
        "accordion-down": "accordion-down 0.2s ease-out",
        "accordion-up": "accordion-up 0.2s ease-out",
      },
    },
  },
  plugins: [],
}