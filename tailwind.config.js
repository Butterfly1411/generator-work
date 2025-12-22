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
        'warm-2xl': '0 30px 60px rgba(30, 41, 59, 0.20)',
        'creative': '0 10px 30px -5px rgba(236, 72, 153, 0.3)',
        'creative-lg': '0 20px 50px -10px rgba(236, 72, 153, 0.4)',
        'glow-primary': '0 0 20px rgba(249, 115, 22, 0.3)',
        'glow-purple': '0 0 30px rgba(168, 85, 247, 0.4)',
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
        "fade-in-up": {
          "0%": {
            opacity: "0",
            transform: "translateY(20px)",
          },
          "100%": {
            opacity: "1",
            transform: "translateY(0)",
          },
        },
        "fade-in-down": {
          "0%": {
            opacity: "0",
            transform: "translateY(-20px)",
          },
          "100%": {
            opacity: "1",
            transform: "translateY(0)",
          },
        },
        "fade-in": {
          "0%": {
            opacity: "0",
          },
          "100%": {
            opacity: "1",
          },
        },
        "slide-in-right": {
          "0%": {
            transform: "translateX(100%)",
            opacity: "0",
          },
          "100%": {
            transform: "translateX(0)",
            opacity: "1",
          },
        },
        "slide-in-left": {
          "0%": {
            transform: "translateX(-100%)",
            opacity: "0",
          },
          "100%": {
            transform: "translateX(0)",
            opacity: "1",
          },
        },
        "scale-in": {
          "0%": {
            transform: "scale(0.95)",
            opacity: "0",
          },
          "100%": {
            transform: "scale(1)",
            opacity: "1",
          },
        },
        "bounce-subtle": {
          "0%, 100%": {
            transform: "translateY(0)",
          },
          "50%": {
            transform: "translateY(-10px)",
          },
        },
        "shimmer": {
          "0%": {
            backgroundPosition: "-1000px 0",
          },
          "100%": {
            backgroundPosition: "1000px 0",
          },
        },
        "pulse-glow": {
          "0%, 100%": {
            opacity: "1",
            transform: "scale(1)",
          },
          "50%": {
            opacity: "0.8",
            transform: "scale(1.05)",
          },
        },
        "float": {
          "0%, 100%": {
            transform: "translateY(0px)",
          },
          "50%": {
            transform: "translateY(-20px)",
          },
        },
      },
      animation: {
        "accordion-down": "accordion-down 0.2s ease-out",
        "accordion-up": "accordion-up 0.2s ease-out",
        "fade-in-up": "fade-in-up 0.6s ease-out",
        "fade-in-down": "fade-in-down 0.6s ease-out",
        "fade-in": "fade-in 0.5s ease-in",
        "slide-in-right": "slide-in-right 0.7s ease-out",
        "slide-in-left": "slide-in-left 0.7s ease-out",
        "scale-in": "scale-in 0.5s ease-out",
        "bounce-subtle": "bounce-subtle 2s ease-in-out infinite",
        "shimmer": "shimmer 2s linear infinite",
        "pulse-glow": "pulse-glow 3s ease-in-out infinite",
        "float": "float 6s ease-in-out infinite",
      },
      backgroundImage: {
        'gradient-radial': 'radial-gradient(var(--tw-gradient-stops))',
        'gradient-conic': 'conic-gradient(from 180deg at 50% 50%, var(--tw-gradient-stops))',
        'shimmer-gradient': 'linear-gradient(90deg, transparent, rgba(255,255,255,0.1), transparent)',
      },
    },
  },
  plugins: [],
}