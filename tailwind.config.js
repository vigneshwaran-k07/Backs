/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        // User-specified brand palette:
        brand: {
          dark: '#3B241C',       // Primary Dark Brown
          cream: '#F7EBD7',      // Background Cream
          golden: '#C69A55',     // Accent Golden
          chocolate: '#70452F',  // Rich Chocolate
          warmWhite: '#FFF9F0',  // Warm White
          coffee: '#A87952',     // Coffee
        },
        primary: {
          DEFAULT: '#3B241C',
          light: '#533429',
          dark: '#271712',
        },
        accent: {
          DEFAULT: '#C69A55',
          light: '#DAB577',
          dark: '#A67D38',
        },
      },
      fontFamily: {
        serif: ['"Playfair Display"', 'Georgia', 'serif'],
        sans: ['"Plus Jakarta Sans"', 'Inter', 'sans-serif'],
      },
      boxShadow: {
        'warm': '0 10px 30px -10px rgba(59, 36, 28, 0.15)',
        'warm-lg': '0 20px 40px -15px rgba(59, 36, 28, 0.22)',
        'golden': '0 10px 25px -5px rgba(198, 154, 85, 0.35)',
      }
    },
  },
  plugins: [],
}
