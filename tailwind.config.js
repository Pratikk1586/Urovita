/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        brand: {
          blue: '#1D5FD6',
          blueDark: '#0F3E9E',
          navy: '#0A1B3D',
          skyTint: '#EAF2FC',
          surface: '#FFFFFF',
          textBody: '#5B6472',
          border: '#E7EEF8',
        }
      },
      fontFamily: {
        sans: ['Inter', 'Manrope', 'sans-serif'],
      },
      borderRadius: {
        '2xl': '16px',
        '3xl': '20px',
      },
      boxShadow: {
        'glass': '0 8px 30px rgba(20, 60, 140, 0.08)',
        'premium': '0 12px 40px rgba(10, 27, 61, 0.04)',
      }
    },
  },
  plugins: [],
}
