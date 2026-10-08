/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        cream: '#FAF7F2',
        ink: '#1F2933',
        pine: {
          DEFAULT: '#1B4332',
          light: '#2D6A4F',
        },
        leaf: {
          DEFAULT: '#52B788',
          light: '#74C69D',
          soft: '#D8F3DC',
        },
        amber: {
          DEFAULT: '#F4A259',
          deep: '#E76F51',
        },
      },
      fontFamily: {
        sans: ['"Plus Jakarta Sans"', 'system-ui', 'sans-serif'],
      },
      boxShadow: {
        soft: '0 20px 50px -20px rgba(27, 67, 50, 0.25)',
        card: '0 10px 30px -12px rgba(27, 67, 50, 0.18)',
      },
    },
  },
  plugins: [],
}
