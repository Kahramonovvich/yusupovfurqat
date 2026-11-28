/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./src/**/*.{js,jsx,ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        'green': '#0EE6B7',
        'cyan': '#0EE6B7',
        'purple-brand': '#7000FF',
        'dark': '#070A0F',
        'dark-surface': '#0D1117',
      },
      fontSize: {
        h1: ['64px', { fontWeight: '800', lineHeight: '1.1' }],
        h3: ['36px', { fontWeight: '700', lineHeight: '1.2' }],
        responsH3: ['22px', { fontWeight: '600', lineHeight: '1.3' }],
        display: ['80px', { fontWeight: '800', lineHeight: '1' }],
      },
      fontFamily: {
        sans: ['Inter', 'Poppins', 'sans-serif'],
        mono: ['"Fira Code"', 'monospace'],
        firasans: ['"Fira Sans"', 'sans-serif'],
      },
      animation: {
        'float': 'float 6s ease-in-out infinite',
        'pulse-slow': 'pulse 4s ease-in-out infinite',
        'gradient-shift': 'gradientShift 8s ease infinite',
        'glow-pulse': 'glowPulse 2s ease-in-out infinite alternate',
        'cursor-blink': 'blink 1s step-end infinite',
      },
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-20px)' },
        },
        gradientShift: {
          '0%, 100%': { backgroundPosition: '0% 50%' },
          '50%': { backgroundPosition: '100% 50%' },
        },
        glowPulse: {
          '0%': { boxShadow: '0 0 20px rgba(14, 230, 183, 0.3)' },
          '100%': { boxShadow: '0 0 50px rgba(14, 230, 183, 0.7)' },
        },
        blink: {
          '0%, 100%': { opacity: '1' },
          '50%': { opacity: '0' },
        },
      },
    },
  },
  plugins: [],
}
