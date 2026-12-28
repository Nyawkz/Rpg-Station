import { cp, mkdir, rm } from "node:fs/promises";
const root = new URL("../", import.meta.url);
const out = new URL("../dist/", import.meta.url);
await rm(out, { recursive: true, force: true });
await mkdir(out, { recursive: true });
for (const name of ["index.html","styles.css","app.js","manifest.json","sw.js","version.json","icon.svg",".nojekyll"]) {
  await cp(new URL(name, root), new URL(name, out));
}
console.log("RPG Station static bundle created in dist/");
