/** @type {import('tailwindcss').Config} */
export default {
  // This array was missing in your file! It tells Tailwind where your code lives.
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      colors: {
        glass: {
          border: "rgba(255, 255, 255, 0.2)",
          surface: "rgba(255, 255, 255, 0.1)",
          highlight: "rgba(255, 255, 255, 0.5)",
        },
      },
      animation: {
        float: "float 6s ease-in-out infinite",
        "spin-slow": "spin 8s linear infinite",
        orbit: "spin 3s linear infinite",
      },
      keyframes: {
        float: {
          "0%, 100%": { transform: "translateY(0)" },
          "50%": { transform: "translateY(-20px)" },
        },
      },
    },
  },
  plugins: [],
};
