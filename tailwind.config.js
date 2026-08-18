/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        brand: {
          blue: '#1024a8',
          navy: '#0d1b6d',
          orange: '#ff4b24',
          ink: '#121829'
        }
      },
      boxShadow: {
        soft: '0 20px 60px rgba(16, 36, 168, 0.12)'
      }
    }
  },
  plugins: []
}
