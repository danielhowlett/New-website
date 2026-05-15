import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import { fileURLToPath, URL } from "node:url";

import { cloudflare } from "@cloudflare/vite-plugin";

export default defineConfig({
  plugins: [react(), cloudflare()],
  resolve: {
    alias: { "@": fileURLToPath(new URL("./src", import.meta.url)) },
  },
  server: {
    host: true, // bind to 0.0.0.0 for Replit
    port: 5173,
    // 👇 allow your dynamic Replit host(s)
    allowedHosts: [
      "localhost",
      "127.0.0.1",
      // your exact current host:
      "2dc2fe30-d1d8-4ae0-b890-6fb4fcd790f3-00-ueicvcdap794.spock.replit.dev",
      // wildcards so future Replit URLs work too:
      ".replit.dev",
      ".repl.co",
      "spock.replit.dev",
      // custom domain:
      "pixel-lift.com",
    ],
    // HMR over HTTPS proxy in Replit
    hmr: { clientPort: 443 },
  },
});