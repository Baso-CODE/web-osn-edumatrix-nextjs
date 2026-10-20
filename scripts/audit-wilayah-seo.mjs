import { readFileSync } from "node:fs";

const PREFIX = "/bimbel-osn-imo-jismo-iso-ksn-di-kota/";

function readData(file) {
  const source = readFileSync(file, "utf8");
  return [...source.matchAll(/\{([^{}]+)\}/g)]
    .map((match) => {
      const body = match[1];
      const getString = (field) =>
        body.match(new RegExp(`\\b${field}:\\s*["']([^"']+)["']`))?.[1];
      const getNumber = (field) => {
        const value = body.match(new RegExp(`\\b${field}:\\s*(\\d+)`))?.[1];
        return value === undefined ? undefined : Number(value);
      };

      return {
        id: getNumber("id"),
        slug: getString("slug"),
        kota_id: getNumber("kota_id"),
        kota_kabupaten_id: getNumber("kota_kabupaten_id"),
        kecamatan_id: getNumber("kecamatan_id"),
      };
    })
    .filter((item) => item.slug && item.id !== undefined);
}

const kota = readData("app/lib/data/kotaDummy.data.ts");
const kabupaten = readData("app/lib/data/kabupatenDummy.data.ts");
const kecamatan = readData("app/lib/data/kecamatanDummy.data.ts");
const kelurahan = readData("app/lib/data/kelurahanDummy.data.ts");

const kotaBySlug = new Map(kota.map((item) => [item.slug, item]));
const kabupatenByParent = new Map(
  kabupaten.map((item) => [`${item.kota_id}/${item.slug}`, item]),
);
const kecamatanByParent = new Map(
  kecamatan.map((item) => [`${item.kota_kabupaten_id}/${item.slug}`, item]),
);
const kelurahanByParent = new Map(
  kelurahan.map((item) => [`${item.kecamatan_id}/${item.slug}`, item]),
);

const sitemap = readFileSync("public/sitemap.xml", "utf8");
const urls = [...sitemap.matchAll(/<loc>\s*([^<]+?)\s*<\/loc>/g)].map((match) =>
  match[1].trim(),
);

const summary = {
  kota: { total: 0, valid: 0 },
  kabupaten: { total: 0, valid: 0 },
  kecamatan: { total: 0, valid: 0 },
  kelurahan: { total: 0, valid: 0 },
};

const invalid = [];

for (const raw of urls) {
  const pathname = new URL(raw).pathname;
  if (!pathname.startsWith(PREFIX)) continue;

  let parts;
  try {
    parts = pathname
      .slice(PREFIX.length)
      .split("/")
      .filter(Boolean)
      .map((part) => decodeURIComponent(part));
  } catch {
    invalid.push({ url: raw, reason: "Invalid URL encoding" });
    continue;
  }

  const [kotaSlug, kabupatenSlug, kecamatanSlug, kelurahanSlug] = parts;
  const type = ["", "kota", "kabupaten", "kecamatan", "kelurahan"][
    parts.length
  ];
  if (!type) continue;

  summary[type].total++;

  const kotaData = kotaBySlug.get(kotaSlug);
  const kabupatenData =
    kotaData && kabupatenByParent.get(`${kotaData.id}/${kabupatenSlug}`);
  const kecamatanData =
    kabupatenData &&
    kecamatanByParent.get(`${kabupatenData.id}/${kecamatanSlug}`);
  const kelurahanData =
    kecamatanData &&
    kelurahanByParent.get(`${kecamatanData.id}/${kelurahanSlug}`);

  const valid =
    parts.length === 1
      ? !!kotaData
      : parts.length === 2
        ? !!kabupatenData
        : parts.length === 3
          ? !!kecamatanData
          : !!kelurahanData;

  if (valid) summary[type].valid++;
  else
    invalid.push({
      type,
      url: raw,
      reason: "Slug atau relasi wilayah tidak cocok",
    });
}

console.log("\n=== AUDIT HIERARKI WILAYAH SEO ===");
console.table(
  Object.entries(summary).map(([type, data]) => ({
    type,
    total: data.total,
    valid: data.valid,
    invalid: data.total - data.valid,
  })),
);

console.log("\nTotal invalid:", invalid.length);
console.table(invalid.slice(0, 30));

if (invalid.length) process.exitCode = 1;
