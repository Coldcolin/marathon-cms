import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

// Standalone Vite config -- no Replit-specific plugins or path assumptions,
// so this frontend can be built and hosted anywhere.
export default defineConfig({
  plugins: [react()],
  server: {
    host: "0.0.0.0",
    port: Number(process.env.PORT) || 5173,
  },
  preview: {
    host: "0.0.0.0",
    port: Number(process.env.PORT) || 4173,
  },
});
