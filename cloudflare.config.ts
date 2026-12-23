import { defineConfig } from "cf/config";

export default defineConfig({
  worker: {
    name: "arjunrao-blog",
    compatibilityDate: "2026-12-23",
    domains: ["blog.arjunrao.dev"],
    assets: { htmlHandling: "auto-trailing-slash" },
  },
});
