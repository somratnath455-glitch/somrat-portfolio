/** @type {import('tailwindcss').Config} */
// Custom colour tokens avoid collisions with Tailwind built-ins like "base".
module.exports = {
  content: [
    "./app/**/*.{js,jsx}",
    "./components/**/*.{js,jsx}",
    "./lib/**/*.{js,jsx}"
  ],
  theme: {
    extend: {
      colors: {
        obsidian: "#090d16",
        telemetrySurface: "#111827",
        telemetryElevated: "#172033",
        cyanPulse: "#22d3ee",
        indigoSignal: "#818cf8",
        inkPrimary: "#f1f5f9",
        inkMuted: "#94a3b8",
        lineSubtle: "#1e293b"
      },
      fontFamily: {
        sans: ["ui-sans-serif", "system-ui", "-apple-system", "BlinkMacSystemFont", "Segoe UI", "Roboto", "sans-serif"],
        mono: ["ui-monospace", "SFMono-Regular", "Menlo", "Monaco", "Consolas", "monospace"]
      },
      boxShadow: {
        telemetry: "0 16px 40px -16px rgba(2, 6, 23, 0.85)",
        telemetryGlow: "0 20px 48px -12px rgba(34, 211, 238, 0.22)"
      }
    }
  },
  plugins: []
};
