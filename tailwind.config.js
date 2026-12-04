import colors from 'tailwindcss/colors';

// The site's highlight colour (hover and click on links and project boxes).
const accent = colors.violet;
// How strong it is: 50 (palest), 100, 200, ... 900, 950 (darkest). Clicking uses the next step darker.
const strength = 100;

const shades = [50, 100, 200, 300, 400, 500, 600, 700, 800, 900, 950];
const clickStrength = shades[Math.min(shades.indexOf(strength) + 1, shades.length - 1)];

/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        accent: {
          hover: accent[strength],
          click: accent[clickStrength],
        },
      },
    },
  },
  plugins: [],
};
