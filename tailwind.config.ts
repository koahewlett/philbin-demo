import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./app/**/*.{js,ts,jsx,tsx,mdx}", "./components/**/*.{js,ts,jsx,tsx,mdx}", "./lib/**/*.{js,ts,jsx,tsx,mdx}"],
  theme: {
    extend: {
      colors: {
        pantry: {
          orange: "#F97316",
          deep: "#C2410C",
          soft: "#FFF7ED",
          ink: "#1F2937",
          muted: "#6B7280",
          border: "#E5E7EB"
        }
      },
      boxShadow: { shelf: "0 18px 45px rgba(194, 65, 12, 0.12)" },
      borderRadius: { pantry: "1.4rem" }
    }
  },
  plugins: []
};
export default config;
