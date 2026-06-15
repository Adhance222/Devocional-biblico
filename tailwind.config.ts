import type {Config} from 'tailwindcss';

export default {
  darkMode: ['class'],
  content: [
    './src/pages/**/*.{js,ts,jsx,tsx,mdx}',
    './src/components/**/*.{js,ts,jsx,tsx,mdx}',
    './src/app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      fontFamily: {
        headline: ["'Fredoka One'", 'cursive'],
        body: ["'Nunito'", 'sans-serif'],
        code: ['monospace'],
      },
      colors: {
        primary: {
          DEFAULT: '#E8920A',
          dark: '#C97A00',
          light: '#F5C842',
          foreground: '#FFFFFF',
        },
        secondary: '#D4600A',
        accent: {
          DEFAULT: '#C0392B',
          hover: '#A93226',
        },
        background: {
          DEFAULT: '#FDF3DC',
          alt: '#FAEAC0',
          dark: '#2C2510',
        },
        text: {
          DEFAULT: '#2D2200',
          muted: '#6B5A3E',
          onDark: '#FFFFFF',
        },
        border: 'hsl(var(--border))',
        input: 'hsl(var(--input))',
        ring: 'hsl(var(--ring))',
      },
      borderRadius: {
        lg: '12px',
        md: '6px',
        sm: '4px',
      },
      boxShadow: {
        card: '0 4px 20px rgba(30,26,16,0.40)',
        btn: '0 4px 16px rgba(192,57,43,0.45)',
      },
      keyframes: {
        'accordion-down': {
          from: { height: '0' },
          to: { height: 'var(--radix-accordion-content-height)' },
        },
        'accordion-up': {
          from: { height: 'var(--radix-accordion-content-height)' },
          to: { height: '0' },
        },
        'fade-in-up': {
          '0%': { opacity: '0', transform: 'translateY(10px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
      },
      animation: {
        'accordion-down': 'accordion-down 0.2s ease-out',
        'accordion-up': 'accordion-up 0.2s ease-out',
        'fade-in-up': 'fade-in-up 0.5s ease-out forwards',
      },
    },
  },
  plugins: [require('tailwindcss-animate')],
} satisfies Config;
