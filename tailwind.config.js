/** Build: npx tailwindcss@3 -i tailwind.input.css -o assets/site.css --minify */
module.exports = {
  content: ['./*.html'],
  theme: {
    extend: {
      colors: {
        paper: '#F4F6F1', sheet: '#FCFDFA', ink: '#0F2A1F', 'ink-soft': '#2F4A3D',
        line: '#D8E0D4', sky: '#6CC24A', 'sky-soft': '#B5E8A0', redink: '#B3343C', muted: '#5C6B62',
      },
      fontFamily: {
        serif: ['Newsreader', 'Georgia', 'serif'],
        sans: ['"Instrument Sans"', 'system-ui', 'sans-serif'],
      },
    },
  },
};
