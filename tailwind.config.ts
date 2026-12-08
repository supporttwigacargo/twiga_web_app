import type { Config } from "tailwindcss";

const config: Config = {
  darkMode: ["class"],
  content: ["./app/**/*.{ts,tsx}", "./components/**/*.{ts,tsx}", "./lib/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        brand: {
          // Taken from the Twiga Star Cargo logo: navy #223A72 and red #E81C24.
          primary: "#223A72",
          secondary: "#E81C24",
          accent: "#152750",
          background: "#F7F9FC",
          taupe: "#DCE4F3",
          sand: "#8EA2CC",
          muted: "#5A6478",
        },
      },
      boxShadow: {
        premium: "0 24px 70px rgba(34, 58, 114, 0.18)",
        lift: "0 18px 40px -12px rgba(34, 58, 114, 0.28)",
      },
    },
  },
  plugins: [],
};

export default config;
