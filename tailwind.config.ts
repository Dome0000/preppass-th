import type { Config } from 'tailwindcss';

const config: Config = {
  darkMode: 'class',
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      fontFamily: {
        sans: ['"IBM Plex Sans Thai"', '"Inter"', 'system-ui', 'sans-serif'],
        reading: ['"Sarabun"', '"IBM Plex Sans Thai"', '"Inter"', 'system-ui', 'sans-serif'],
        latin: ['"Inter"', '"IBM Plex Sans Thai"', 'system-ui', 'sans-serif'],
      },
      colors: {
        paper: 'rgb(var(--color-bg) / <alpha-value>)',
        surface: 'rgb(var(--color-surface) / <alpha-value>)',
        'surface-muted': 'rgb(var(--color-surface-muted) / <alpha-value>)',
        ink: 'rgb(var(--color-ink) / <alpha-value>)',
        'ink-muted': 'rgb(var(--color-ink-muted) / <alpha-value>)',
        border: 'rgb(var(--color-border) / <alpha-value>)',
        brand: {
          DEFAULT: 'rgb(var(--color-brand) / <alpha-value>)',
          hover: 'rgb(var(--color-brand-hover) / <alpha-value>)',
          solid: 'rgb(var(--color-brand-solid) / <alpha-value>)',
          'solid-hover': 'rgb(var(--color-brand-solid-hover) / <alpha-value>)',
          soft: 'rgb(var(--color-brand-soft) / <alpha-value>)',
        },
        exam: {
          tgat1: 'rgb(var(--color-exam-tgat1) / <alpha-value>)',
          tgat2: 'rgb(var(--color-exam-tgat2) / <alpha-value>)',
          tgat3: 'rgb(var(--color-exam-tgat3) / <alpha-value>)',
          tpat1: 'rgb(var(--color-exam-tpat1) / <alpha-value>)',
          tpat5: 'rgb(var(--color-exam-tpat5) / <alpha-value>)',
          'alevel-math1': 'rgb(var(--color-exam-alevel-math1) / <alpha-value>)',
          'alevel-eng': 'rgb(var(--color-exam-alevel-eng) / <alpha-value>)',
          'alevel-soc': 'rgb(var(--color-exam-alevel-soc) / <alpha-value>)',
          'alevel-thai': 'rgb(var(--color-exam-alevel-thai) / <alpha-value>)',
          'alevel-sci': 'rgb(var(--color-exam-alevel-sci) / <alpha-value>)',
          'alevel-chem': 'rgb(var(--color-exam-alevel-chem) / <alpha-value>)',
          'alevel-bio': 'rgb(var(--color-exam-alevel-bio) / <alpha-value>)',
        },
      },
    },
  },
  plugins: [],
};

export default config;
