import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        vera: {
          base: '#F9F8F6',     // YENİ ANA RENGİN (Kırık Beyaz)
          cream: '#EFECE3',    // Eski Krem (Ara bölümler için)
          blue: '#4A70A9',     // Ana Mavi
          lightBlue: '#8FABD4',// Açık Mavi
          black: '#000000',    // Siyah
          dark: '#1a1a1a',     // Koyu Gri
        }
      },
    },
  },
  plugins: [],
};
export default config;