/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ['./src/**/*.{js,jsx,ts,tsx}'],
  theme: {
    extend: {
      colors: {
        primary: {
          100: '#608030',
          200: '#FBFBFB',
          300: '#D1D1D1',
          400: '#F3F3F3',
          500: '#BDBDBD',
          600: '#101828',
          700: '#3E4F25',
          800: '#0A0A0A',
          900: '#F6F9C8',
        },
        secondary: {
          100: '#656565',
          200: '#292929',
          300: '#364423',
          400: '#475467',
          500: '#DCDCDC',
          600: '#FCF6F0',
          700: '#18210E',
          800: '#989898',
          900: '#F5F9EC',
        },
        tertiary: {
          100: '#7C7C7C',
          200: '#3D3D3D',
          300: '#EFEFEF',
          400: '#555555',
          500: '#1A240F',
          600: '#454545',
        },
      },
      backgroundImage: {
        projectManagerBg: "url('../src/assets/home/projectMangerBG.svg')",
        homeBG: "url('../src/assets/home/homeBG.svg')",
        heroBG: "url('../src/assets/heroBg.svg')",
        heroGif: "url('../src/assets/gif/grain compressed.gif')",
        // heroBG: "url('../src/assets/homeBG.svg')",
      },
    },
  },
  plugins: [],
};
