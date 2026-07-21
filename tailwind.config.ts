import type { Config } from "tailwindcss";

// premium_dark — dark navy base, violet/blue premium accents.
// Locked after user validation (see generated/build.lock.json).
const config: Config = {
  content: ["./app/**/*.{ts,tsx}", "./components/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        bg: "#121521",
        surface: "#0f0f17",
        "surface-2": "#15151f",
        line: "rgba(124,124,160,0.18)",
        primary: "#7c3aed",
        "primary-2": "#8b5cf6",
        accent: "#3b82f6",
        muted: "#9aa0b4",
      },
      backgroundImage: {
        "premium-radial":
          "radial-gradient(1200px 600px at 50% -10%, rgba(124,58,237,0.28), transparent 60%), radial-gradient(900px 500px at 85% 5%, rgba(59,130,246,0.18), transparent 55%)",
        "primary-gradient": "linear-gradient(135deg, #7c3aed 0%, #3b82f6 100%)",
        "text-gradient": "linear-gradient(135deg, #c4b5fd 0%, #93c5fd 100%)",
      },
      boxShadow: {
        glow: "0 0 0 1px rgba(124,58,237,0.25), 0 20px 60px -20px rgba(124,58,237,0.45)",
      },
    },
  },
  plugins: [],
};

export default config;
