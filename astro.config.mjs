// VEON demo: a single static page published in a sub-folder (GitHub Pages), so every asset path is relative.
// CSS is inlined and the page script is inline (src/scripts/main.js), so the build has no absolute /_astro/ URLs.
import { defineConfig } from "astro/config";

export default defineConfig({
  build: { inlineStylesheets: "always", format: "file" },
  compressHTML: true,
  devToolbar: { enabled: false },
});
