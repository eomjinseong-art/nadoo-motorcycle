import fs from "node:fs";
import path from "node:path";

const root = path.resolve(import.meta.dirname, "..");
const creditPath = path.join(root, "data/images.json");
const credits = JSON.parse(fs.readFileSync(creditPath, "utf8"));

const jobs = [
  ["harley-sportster-s", "intitle:Sportster S Harley"],
  ["harley-nightster", "intitle:Nightster Harley"],
  ["harley-low-rider-s", "intitle:\"Low Rider S\" Harley"],
  ["harley-xr1200", "intitle:XR1200 Harley"],
  ["harley-street-glide", "intitle:\"Street Glide\" Harley -panel -emblem"],
  ["indian-chief", "intitle:\"Indian Chief\" motorcycle 2014 OR 2018 OR 2021 OR 2022 OR 2023"],
  ["indian-challenger", "intitle:Challenger Indian motorcycle"],
  ["indian-ftr", "intitle:\"Indian FTR\" -FTR750"],
  ["indian-springfield", "intitle:Springfield Indian motorcycle"],
  ["indian-scout", "intitle:\"Indian Scout\" 2015 OR 2018 OR 2020 OR 2024 OR 2025 -101"],
  ["triumph-speed-twin", "intitle:\"Speed Twin\" Triumph"],
  ["triumph-thruxton-rs", "intitle:Thruxton Triumph"],
  ["triumph-tiger-900", "intitle:\"Tiger 900\" Triumph"],
  ["triumph-rocket-3", "intitle:\"Rocket 3\" OR \"Rocket III\" Triumph"],
  ["triumph-scrambler-1200", "intitle:\"Scrambler 1200\" Triumph"],
  ["triumph-bonneville-t120", "intitle:\"Bonneville T120\" Triumph 2016 OR 2017 OR 2018 OR 2019 OR 2020 OR 2021 OR 2022"],
  ["ducati-streetfighter-v4", "intitle:Streetfighter Ducati"],
  ["ducati-multistrada-v4", "intitle:Multistrada Ducati"],
  ["ducati-scrambler", "intitle:Scrambler Ducati"],
  ["ducati-supersport", "intitle:SuperSport Ducati"],
  ["honda-cb750", "intitle:CB750 Honda"],
  ["honda-fireblade", "intitle:Fireblade OR CBR1000RR Honda"],
  ["honda-gold-wing", "intitle:\"Gold Wing\" OR Goldwing Honda"],
  ["honda-nc750x", "intitle:NC750X Honda"],
  ["suzuki-vstrom-800", "intitle:V-Strom Suzuki"],
  ["suzuki-sv650", "intitle:SV650 Suzuki"],
  ["suzuki-katana", "intitle:Katana Suzuki 2019 OR 2020 OR 2022"],
  ["kawasaki-ninja-400", "intitle:\"Ninja 400\" Kawasaki"],
  ["kawasaki-gpz900r", "intitle:GPZ900 OR \"Ninja 900\" Kawasaki"],
  ["kawasaki-z900", "intitle:\"Z900\" Kawasaki 2017 OR 2018 OR 2020 OR 2022"],
  ["bmw-r1300gs", "intitle:\"R 1300 GS\" OR R1300GS BMW"],
  ["bmw-k1600gtl", "intitle:\"K 1600\" BMW"],
  ["ktm-890-duke", "intitle:\"890 Duke\" OR \"790 Duke\" KTM"],
  ["ktm-1290-super-duke", "intitle:\"Super Duke\" KTM"],
  ["ktm-390-adventure", "intitle:\"390 Adventure\" KTM"],
  ["ktm-890-adventure", "intitle:\"Adventure\" KTM 790 OR 890 OR 1290"],
  ["ktm-rc390", "intitle:\"RC 390\" KTM"],
  ["re-meteor-350", "intitle:Meteor \"Royal Enfield\""],
  ["re-himalayan-450", "intitle:Himalayan \"Royal Enfield\""],
  ["re-interceptor-650", "intitle:Interceptor \"Royal Enfield\""],
  ["guzzi-v7", "intitle:\"V7\" \"Moto Guzzi\""],
  ["film-norton", "intitle:Norton motorcycle 500 OR ES2 OR \"Model 18\""],
];

const BAD = /panel|emblem|badge|logo|diagram|dashboard|cockpit|poster|screenshot|wordmark|engine bay|cutaway/i;

function strip(html = "") {
  return html.replace(/<[^>]+>/g, " ").replace(/&amp;/g, "&").replace(/\s+/g, " ").trim().slice(0, 180);
}

async function api(params) {
  const url = new URL("https://commons.wikimedia.org/w/api.php");
  for (const [key, value] of Object.entries(params)) url.searchParams.set(key, value);
  url.searchParams.set("format", "json");
  for (let attempt = 0; attempt < 6; attempt += 1) {
    const res = await fetch(url, {
      headers: { "User-Agent": "nadoo-motorcycle/1.0 (educational static archive)" },
    });
    if (res.status !== 429) {
      if (!res.ok) throw new Error(String(res.status));
      return res.json();
    }
    await new Promise((resolve) => setTimeout(resolve, 6000 * (attempt + 1)));
  }
  throw new Error("429");
}

function extOf(buf) {
  if (buf[0] === 0xff && buf[1] === 0xd8) return "jpg";
  if (buf[0] === 0x89 && buf[1] === 0x50) return "png";
  if (buf.slice(0, 4).toString() === "RIFF") return "webp";
  return "";
}

for (const [slug, query] of jobs) {
  try {
    const found = await api({
      action: "query",
      list: "search",
      srsearch: query,
      srnamespace: "6",
      srlimit: "12",
    });
    const hits = (found.query?.search || []).map((item) => item.title).filter((title) => !BAD.test(title));
    if (!hits.length) throw new Error("no hits");
    const info = await api({
      action: "query",
      titles: hits.slice(0, 6).join("|"),
      prop: "imageinfo",
      iiprop: "url|mime|extmetadata",
      iiurlwidth: "1280",
    });
    const pages = Object.values(info.query?.pages || {});
    let saved = false;
    for (const page of pages) {
      const image = page.imageinfo?.[0];
      if (!image || !/jpeg|png|webp/.test(image.mime || "")) continue;
      const src = image.thumburl || image.url;
      const res = await fetch(src, { headers: { "User-Agent": "nadoo-motorcycle/1.0" } });
      if (!res.ok) continue;
      const buf = Buffer.from(await res.arrayBuffer());
      const ext = extOf(buf);
      if (!ext || buf.length < 8000) continue;
      const rel = `/images/models/${slug}.${ext}`;
      fs.writeFileSync(path.join(root, "public", rel), buf);
      const title = (page.title || "").replace(/^File:/, "");
      const meta = image.extmetadata || {};
      credits[slug] = {
        slug,
        src: rel,
        page: `https://commons.wikimedia.org/wiki/File:${encodeURIComponent(title).replace(/%20/g, "_")}`,
        author: strip(meta.Artist?.value || ""),
        license: strip(meta.LicenseShortName?.value || ""),
        title,
      };
      saved = true;
      console.log("ok", slug, title);
      break;
    }
    if (!saved) throw new Error("no download");
  } catch (error) {
    console.error("fail", slug, error.message);
  }
  fs.writeFileSync(creditPath, JSON.stringify(credits, null, 2));
  await new Promise((resolve) => setTimeout(resolve, 1200));
}
