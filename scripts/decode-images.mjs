// Images are stored in the repo as base64 text (assets/images-b64/*.webp.b64)
// so the full source, including photography, travels through text-only
// snapshot pushes. This script materialises public/images/*.webp before
// dev/build. Provenance for every image: docs/image-sources.md.
import { existsSync, mkdirSync, readFileSync, readdirSync, writeFileSync } from "node:fs";
import path from "node:path";

const root = process.cwd();
const srcDir = path.join(root, "assets", "images-b64");
const outDir = path.join(root, "public", "images");
mkdirSync(outDir, { recursive: true });

let written = 0;
for (const file of readdirSync(srcDir).filter((f) => f.endsWith(".webp.b64"))) {
  const out = path.join(outDir, file.replace(/\.b64$/, ""));
  const bytes = Buffer.from(readFileSync(path.join(srcDir, file), "utf8"), "base64");
  if (!existsSync(out) || !readFileSync(out).equals(bytes)) {
    writeFileSync(out, bytes);
    written++;
  }
}
console.log(`decode-images: ${written} image(s) written to public/images`);
