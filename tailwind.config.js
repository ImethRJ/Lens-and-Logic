/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        camera: {
          dark: '#0B0F17',
          card: '#151C2C',
          accent: '#F59E0B', // Warm Amber lens ring accent
          cyan: '#06B6D4',   // Electric Cyan focal point
          glass: 'rgba(21, 28, 44, 0.75)',
          border: 'rgba(255, 255, 255, 0.1)',
        }
      },
      fontFamily: {
        sans: ['Inter', 'sans-serif'],
      }
    },
  },
  plugins: [],
}
