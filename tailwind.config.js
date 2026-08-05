export default {
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  darkMode: "class",
  theme: {
    extend: {
      colors: {
        vault: {
          navy: "#07111f",
          ink: "#0f172a",
          emerald: "#10b981",
          cyan: "#06b6d4",
          indigo: "#4f46e5",
          mist: "#f5f7fb",
        },
      },
      boxShadow: {
        soft: "0 18px 45px rgba(15, 23, 42, 0.10)",
        glow: "0 16px 42px rgba(16, 185, 129, 0.20)",
      },
    },
  },
  plugins: [],
};
