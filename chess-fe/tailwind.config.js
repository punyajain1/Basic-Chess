/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors:{
        gray:{
          890:"#302f2a",
          990:"#272523"
        },
        green:{
          450:"#779457"
        },
        white:{
          220:"#eaecd1"
        }
      }
    },
  },
  plugins: [],
}