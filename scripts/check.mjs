import fs from "node:fs";
import path from "node:path";

const root = path.resolve(import.meta.dirname, "..");
const text = ["data/models/part1.ts", "data/models/part2.ts", "data/models/part3.ts", "data/films.ts", "data/brands.ts", "data/guides.ts", "app", "components", "lib"]
  .map((item) => {
    const full = path.join(root, item);
    if (fs.statSync(full).isDirectory()) {
      return fs.readdirSync(full, { recursive: true }).map((name) => {
        const file = path.join(full, String(name));
        return fs.statSync(file).isFile() ? fs.readFileSync(file, "utf8") : "";
      }).join("\n");
    }
    return fs.readFileSync(full, "utf8");
  })
  .join("\n");

const banned = ["진성", "엄진성", "로빈", "엄소연"];
for (const word of banned) {
  if (text.includes(word)) {
    console.error("banned name found:", word);
    process.exitCode = 1;
  }
}

const modelText = ["part1", "part2", "part3"].map((name) => fs.readFileSync(path.join(root, `data/models/${name}.ts`), "utf8")).join("\n");
const slugs = [...modelText.matchAll(/slug:\s*"([^"]+)"/g)].map((match) => match[1]);
const dupes = slugs.filter((slug, index) => slugs.indexOf(slug) !== index);
if (dupes.length) {
  console.error("duplicate slugs", dupes);
  process.exitCode = 1;
}
const brands = [...fs.readFileSync(path.join(root, "data/brands.ts"), "utf8").matchAll(/slug:\s*"([^"]+)"/g)].map((match) => match[1]);
const brandRefs = [...modelText.matchAll(/brand:\s*"([^"]+)"/g)].map((match) => match[1]);
for (const brand of brandRefs) {
  if (!brands.includes(brand)) {
    console.error("unknown brand", brand);
    process.exitCode = 1;
  }
}

const credits = JSON.parse(fs.readFileSync(path.join(root, "data/images.json"), "utf8"));
const filmText = fs.readFileSync(path.join(root, "data/films.ts"), "utf8");
const imageSlugs = new Set([
  ...slugs,
  ...[...filmText.matchAll(/imageSlug:\s*"([^"]+)"/g)].map((match) => match[1]),
]);
let missing = 0;
for (const slug of imageSlugs) {
  const credit = credits[slug];
  if (!credit?.src) {
    console.error("missing image credit", slug);
    missing += 1;
    continue;
  }
  const file = path.join(root, "public", credit.src);
  if (!fs.existsSync(file) || fs.statSync(file).size < 8000) {
    console.error("image file bad", slug);
    missing += 1;
    continue;
  }
  const buf = fs.readFileSync(file);
  const jpeg = buf[0] === 0xff && buf[1] === 0xd8;
  const png = buf[0] === 0x89 && buf[1] === 0x50;
  const webp = buf.slice(0, 4).toString() === "RIFF";
  if (!jpeg && !png && !webp) {
    console.error("not an image", slug);
    missing += 1;
  }
}
console.log(`models=${slugs.length} brands=${brands.length} images=${imageSlugs.size} missing=${missing}`);
if (missing || process.exitCode) process.exit(1);
