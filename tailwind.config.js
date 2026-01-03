/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        nexus: {
          navy: '#0A1128',
          deepNavy: '#001F54',
          neon: '#00F0FF',
          neonPurple: '#B24BF3',
          neonPink: '#FF2E97',
          success: '#00FF88',
          warning: '#FFB800',
          danger: '#FF3366',
        },
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
      },
      backgroundImage: {
        'neural-gradient': 'linear-gradient(135deg, #0A1128 0%, #001F54 100%)',
        'nexus-gradient': 'linear-gradient(135deg, #00F0FF 0%, #B24BF3 50%, #FF2E97 100%)',
      },
      boxShadow: {
        'neon': '0 0 20px rgba(0, 240, 255, 0.5)',
        'neon-purple': '0 0 20px rgba(178, 75, 243, 0.5)',
        'glass': '0 8px 32px 0 rgba(0, 240, 255, 0.1)',
      },
      backdropBlur: {
        xs: '2px',
      },
    },
  },
  plugins: [],
}
