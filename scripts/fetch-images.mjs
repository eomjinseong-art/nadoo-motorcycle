import fs from "node:fs";
import path from "node:path";

const root = path.resolve(import.meta.dirname, "..");
const outDir = path.join(root, "public/images/models");
const creditPath = path.join(root, "data/images.json");
fs.mkdirSync(outDir, { recursive: true });

const files = [
  "data/models/part1.ts",
  "data/models/part2.ts",
  "data/models/part3.ts",
  "data/models/part4.ts",
  "data/models/part5.ts",
  "data/models/part6.ts",
  "data/models/part7.ts",
  "data/models/part8.ts",
  "data/films.ts",
];

function pairsFrom(file) {
  const text = fs.readFileSync(path.join(root, file), "utf8");
  const blocks = text.split(/\n  \{/).slice(1);
  const jobs = [];
  for (const block of blocks) {
    const slug = block.match(/slug:\s*"([^"]+)"/)?.[1];
    const imageSlug = block.match(/imageSlug:\s*"([^"]+)"/)?.[1];
    const query = block.match(/imageQuery:\s*"([^"]+)"/)?.[1];
    const nameEn = block.match(/nameEn:\s*"([^"]+)"/)?.[1] || "";
    const id = imageSlug || slug;
    if (id && query) jobs.push({ slug: id, query, nameEn: imageSlug ? "" : nameEn });
  }
  return jobs;
}

const jobs = [];
const seen = new Set();
for (const file of files) {
  for (const job of pairsFrom(file)) {
    if (seen.has(job.slug)) continue;
    seen.add(job.slug);
    jobs.push(job);
  }
}

function strip(html = "") {
  return html
    .replace(/<[^>]+>/g, " ")
    .replace(/&nbsp;/g, " ")
    .replace(/&amp;/g, "&")
    .replace(/\s+/g, " ")
    .trim()
    .slice(0, 180);
}

async function search(query) {
  const url = new URL("https://commons.wikimedia.org/w/api.php");
  url.searchParams.set("action", "query");
  url.searchParams.set("generator", "search");
  url.searchParams.set("gsrsearch", query);
  url.searchParams.set("gsrnamespace", "6");
  url.searchParams.set("gsrlimit", "10");
  url.searchParams.set("prop", "imageinfo");
  url.searchParams.set("iiprop", "url|mime|size|extmetadata");
  url.searchParams.set("iiurlwidth", "1280");
  url.searchParams.set("format", "json");
  let res;
  for (let attempt = 0; attempt < 6; attempt += 1) {
    res = await fetch(url, {
      headers: {
        "User-Agent": "nadoo-motorcycle/1.0 (educational static archive; images cached locally)",
        "Accept": "application/json",
      },
    });
    if (res.status !== 429) break;
    await new Promise((resolve) => setTimeout(resolve, 8000 * (attempt + 1)));
  }
  if (!res.ok) throw new Error(`search ${res.status} ${query}`);
  const data = await res.json();
  const pages = Object.values(data.query?.pages ?? {});
  return pages
    .map((page) => {
      const info = page.imageinfo?.[0];
      if (!info) return null;
      if (!/jpeg|png|webp/.test(info.mime || "")) return null;
      const title = page.title || "";
      if (/logo|icon|diagram|map|flag|coat of arms|svg|gif|poster|screenshot|wordmark/i.test(title)) return null;
      const src = info.thumburl || info.url;
      const width = info.thumbwidth || info.width || 0;
      if (!src || width < 480) return null;
      const meta = info.extmetadata || {};
      const file = title.replace(/^File:/, "");
      return {
        src,
        page: `https://commons.wikimedia.org/wiki/File:${encodeURIComponent(file).replace(/%20/g, "_")}`,
        author: strip(meta.Artist?.value || ""),
        license: strip(meta.LicenseShortName?.value || ""),
        title: file,
      };
    })
    .filter(Boolean);
}

function norm(value) {
  return value.toLowerCase().replace(/[^a-z0-9]+/g, " ").trim();
}

function acceptable(title, job) {
  const hay = norm(title);
  if (/emblem|badge|logo|diagram|cutaway|poster|screenshot|wordmark/.test(hay)) return false;
  const compactHay = hay.replace(/ /g, "");
  const phrase = norm(job.nameEn || "");
  if (phrase) {
    const compact = phrase.replace(/ /g, "");
    const idx = compactHay.indexOf(compact);
    if (idx < 0) return false;
    const next = compactHay[idx + compact.length] || "";
    return !/[a-z]/.test(next);
  }
  const words = norm(job.query).split(" ").filter((word) => word.length > 3);
  return words.filter((word) => hay.includes(word)).length >= 2;
}

function extOf(buf, fallback) {
  if (buf[0] === 0xff && buf[1] === 0xd8) return "jpg";
  if (buf[0] === 0x89 && buf[1] === 0x50) return "png";
  if (buf.slice(0, 4).toString() === "RIFF") return "webp";
  return fallback;
}

async function download(candidate) {
  const res = await fetch(candidate.src, {
    headers: { "User-Agent": "nadoo-motorcycle/1.0 (static archive)" },
  });
  if (!res.ok) throw new Error(String(res.status));
  const buf = Buffer.from(await res.arrayBuffer());
  if (buf.length < 8000) throw new Error("too small");
  return buf;
}

const credits = fs.existsSync(creditPath) ? JSON.parse(fs.readFileSync(creditPath, "utf8")) : {};
let ok = 0;
let fail = 0;

for (const job of jobs) {
  if (credits[job.slug]?.src && fs.existsSync(path.join(root, "public", credits[job.slug].src))) {
    ok += 1;
    continue;
  }
  try {
    const candidates = (await search(job.query)).filter((candidate) => acceptable(candidate.title, job));
    if (!candidates.length) throw new Error("no candidates");
    let saved = false;
    for (const candidate of candidates.slice(0, 4)) {
      try {
        const buf = await download(candidate);
        const ext = extOf(buf, "jpg");
        const rel = `/images/models/${job.slug}.${ext}`;
        fs.writeFileSync(path.join(root, "public", rel), buf);
        credits[job.slug] = { slug: job.slug, src: rel, ...candidate, srcFile: rel };
        credits[job.slug].src = rel;
        saved = true;
        break;
      } catch {
        /* try next candidate */
      }
    }
    if (!saved) throw new Error("downloads failed");
    ok += 1;
    console.log("ok", job.slug);
  } catch (error) {
    fail += 1;
    console.error("fail", job.slug, error.message);
  }
  fs.writeFileSync(creditPath, JSON.stringify(credits, null, 2));
  await new Promise((resolve) => setTimeout(resolve, 1500));
}

console.log(`done ok=${ok} fail=${fail} total=${jobs.length}`);
if (fail) process.exitCode = 1;
