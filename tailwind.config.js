/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        // Palette officielle Logo GBS Conseil & Courtage d'Assurance
        gbs: {
          gold: {
            DEFAULT: "#BE975D",
            light: "#DFBA7B",
            lighter: "#F5EAD6",
            dark: "#9B783E",
            darker: "#7A5B28",
          },
          anthracite: {
            DEFAULT: "#1E1E1E",
            light: "#343434",
            dark: "#141414",
            darker: "#0C0C0C",
          },
          navy: {
            DEFAULT: "#111E2E",
            dark: "#0B131E",
            light: "#1C314B",
          },
          cream: "#FAF9F6",
          sand: "#F4F1EA",
        },
        // Mapping rétro-compatible complet
        brand: {
          dark: "#141414",
          navy: "#111E2E",
          slate: "#343434",
          emerald: "#15803D",
          amber: "#BE975D",
          amberHover: "#9B783E",
          pearl: "#FAF9F6",
        },
      },
      fontFamily: {
        sans: ["var(--font-inter)", "'Inter'", "system-ui", "-apple-system", "sans-serif"],
        heading: ["var(--font-plus-jakarta)", "'Plus Jakarta Sans'", "system-ui", "-apple-system", "sans-serif"],
      },
      backgroundImage: {
        "gold-gradient": "linear-gradient(135deg, #BE975D 0%, #DFBA7B 50%, #9B783E 100%)",
        "gold-gradient-hover": "linear-gradient(135deg, #DFBA7B 0%, #BE975D 50%, #7A5B28 100%)",
        "dark-gradient": "linear-gradient(180deg, #181818 0%, #111E2E 100%)",
      },
    },
  },
  plugins: [],
};
