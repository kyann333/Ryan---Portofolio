import type { Config } from 'tailwindcss'

const config: Config = {
  content: [
    './src/pages/**/*.{js,ts,jsx,tsx,mdx}',
    './src/components/**/*.{js,ts,jsx,tsx,mdx}',
    './src/app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  // Safelist opacity-modifier classes that are assembled dynamically
  // (e.g. via template strings or className concatenation in JSX)
  safelist: [
    // Navy opacity variants
    { pattern: /^bg-navy\/(5|8|10|15|20|30|40|50|60|70|80|90)$/ },
    { pattern: /^text-navy\/(5|8|10|15|20|30|40|50|60|70|80|90)$/ },
    { pattern: /^border-navy\/(10|15|20|30|40)$/ },
    // Espresso opacity variants
    { pattern: /^bg-espresso\/(5|8|10|15|20|30|40|50|60|70|80|90)$/ },
    { pattern: /^text-espresso\/(5|8|10|15|20|30|40|50|60|70|80|90)$/ },
    { pattern: /^border-espresso\/(8|10|15|20|30|40)$/ },
    // Cream opacity variants
    { pattern: /^bg-cream\/(5|8|10|15|20|25|30|40|50|60|70|80|90)$/ },
    { pattern: /^text-cream\/(30|40|50|60|70|80|90)$/ },
    { pattern: /^border-cream\/(10|15|20|30)$/ },
    // Charcoal opacity
    { pattern: /^bg-charcoal\/(30|40|50|60|70|80|90)$/ },
    { pattern: /^text-charcoal\/(30|35|40|45|50|55|60|65|70|80|90)$/ },
  ],
  theme: {
    extend: {
      colors: {
        // Photo-led editorial palette
        cream: {
          DEFAULT: 'rgb(var(--surface-base-rgb) / <alpha-value>)',
          dark: 'rgb(var(--surface-inset-rgb) / <alpha-value>)',
        },
        charcoal: 'rgb(var(--text-primary-rgb) / <alpha-value>)',
        'text-secondary': 'rgb(var(--text-secondary-rgb) / <alpha-value>)',
        'surface-raised': '#FBF8F1',
        'line-subtle': 'rgba(39, 35, 30, <alpha-value>)',
        'image-mat': 'var(--image-mat)',
        terracotta: 'rgb(var(--accent-primary-rgb) / <alpha-value>)',
        navy: {
          DEFAULT: 'rgb(var(--accent-primary-rgb) / <alpha-value>)',
          light: '#C17A5D',
        },
        espresso: {
          DEFAULT: 'rgb(var(--text-secondary-rgb) / <alpha-value>)',
          light: '#8A7B67',
        },
        'espresso-light': '#8A7B67',
        olive: 'rgb(var(--accent-support-rgb) / <alpha-value>)',
        'hero-dusk': 'var(--hero-dusk-sky)',
        'hero-night': 'var(--hero-night-sky)',
        'hero-night-glow': 'var(--hero-night-glow)',
        'hero-night-rim': 'var(--hero-night-rim)',
      },
      fontFamily: {
        editorial: ['var(--font-editorial)', 'Georgia', 'serif'],
        ui: ['var(--font-sans)', 'system-ui', 'sans-serif'],
        mono: ['var(--font-mono)', 'Consolas', 'monospace'],
      },
      boxShadow: {
        'warm-sm': '0 2px 8px rgba(39,35,30,.06)',
        'warm-md': '0 8px 24px rgba(39,35,30,.12)',
        'warm-lg': '0 14px 36px rgba(39,35,30,.16)',
        'warm-xl': '0 20px 48px rgba(39,35,30,.18)',
      },
      borderRadius: {
        'xl': '0.75rem',
        '2xl': '1rem',
        '3xl': '1.5rem',
      },
      animation: {
        'fade-in': 'fadeIn 0.5s ease-in-out',
        'slide-up': 'slideUp 0.4s ease-out',
        'pulse-soft': 'pulseSoft 2s ease-in-out infinite',
      },
      keyframes: {
        fadeIn: {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
        slideUp: {
          '0%': { opacity: '0', transform: 'translateY(16px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        pulseSoft: {
          '0%, 100%': { opacity: '1' },
          '50%': { opacity: '0.6' },
        },
      },
      backgroundImage: {
        'grain': "url(\"data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noise'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noise)' opacity='0.03'/%3E%3C/svg%3E\")",
      },
    },
  },
  plugins: [],
}

export default config
