/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./app/**/*.{ts,tsx}", "./components/**/*.{ts,tsx}", "./lib/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        navy: {
          950: "#060f24",
          900: "#0b1b3a",
          800: "#122a55",
          700: "#1b3a70",
          100: "#e6ecf7",
        },
        mint: {
          600: "#0b8a63",
          500: "#0e9f6e",
          200: "#a7e8cf",
          100: "#d9f5e9",
          50: "#effaf5",
        },
        ink: {
          900: "#111827",
          700: "#374151",
          500: "#6b7280",
          300: "#d1d5db",
          100: "#f1f3f6",
        },
      },
      fontFamily: {
        sans: [
          "-apple-system",
          "BlinkMacSystemFont",
          "Apple SD Gothic Neo",
          "Pretendard",
          "Noto Sans KR",
          "Malgun Gothic",
          "맑은 고딕",
          "system-ui",
          "sans-serif",
        ],
      },
    },
  },
  plugins: [],
};
