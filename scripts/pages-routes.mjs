// GitHub Pages has no SPA fallback: copy index.html into each route folder
// (so /premades/ etc. load directly) and to 404.html for anything else.
import { copyFileSync, mkdirSync, readFileSync, writeFileSync } from "node:fs";
const routes = ["premades", "custom-designs", "custom-printing", "t-shirts", "animation", "quote", "order"];
for (const r of routes) { mkdirSync(`dist/${r}`, { recursive: true }); 
  // each route gets its own og:url so shared links preview with the right address
  const html = readFileSync("dist/index.html", "utf8").replace('content="https://mylarmonkey.com/"', `content="https://mylarmonkey.com/${r}"`);
  writeFileSync(`dist/${r}/index.html`, html); }
copyFileSync("dist/index.html", "dist/404.html");
console.log("route pages written:", routes.join(", "), "+ 404.html");
