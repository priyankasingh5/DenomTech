/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      
       fontFamily: {
      rubik: ["Rubik", "sans-serif"],
      syne: ["Syne", "sans-serif"],
      poppins: ["Poppins", "sans-serif"],
      inter: ["Inter", "sans-serif"],
      montserrat: ["Montserrat", "sans-serif"],
      nunito: ["Nunito", "sans-serif"],
      roboto: ["Roboto", "sans-serif"],
      opensans: ["Open Sans", "sans-serif"],
      worksans: ["Work Sans", "sans-serif"],
      manrope: ["Manrope", "sans-serif"],
      raleway: ["Raleway", "sans-serif"],
      playfair: ["Playfair Display", "serif"],
      oswald: ["Oswald", "sans-serif"],
      dmsans: ["DM Sans", "sans-serif"],
      josefin: ["Josefin Sans", "sans-serif"],
      bebas: ["Bebas Neue", "sans-serif"],
      merriweather: ["Merriweather", "serif"],
      cabin: ["Cabin", "sans-serif"],
      sourcesans: ["Source Sans Pro", "sans-serif"],
      spacegrotesk: ["Space Grotesk", "sans-serif"],
       inter: ["Inter", "sans-serif"],
    },
    
    textShadow: {
        custom: "-300px 0px 100px white",
      },
    
    },
  },
  plugins: [],
}
