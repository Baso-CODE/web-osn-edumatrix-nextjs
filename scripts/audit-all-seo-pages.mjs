import { mkdirSync, readFileSync, writeFileSync } from "node:fs";

const DOMAIN = process.env.AUDIT_DOMAIN || "http://localhost:3000";
const SITE = "https://bimbeledumatrix.com";
const PREFIX = "/bimbel-osn-imo-jismo-iso-ksn-di-kota/";
const START = Number(process.env.AUDIT_START ?? 0);
const LIMIT = Number(process.env.AUDIT_LIMIT ?? 100);

if (
  !Number.isInteger(START) ||
  START < 0 ||
  !Number.isInteger(LIMIT) ||
  LIMIT < 1 ||
  LIMIT > 200
) {
  throw new Error(
    "AUDIT_START atau AUDIT_LIMIT tidak valid. Maksimum batch 200.",
  );
}

const xml = readFileSync("public/sitemap.xml", "utf8");
const urls = [...xml.matchAll(/<loc>\s*([^<]+?)\s*<\/loc>/g)]
  .map((match) => match[1].trim())
  .filter((url) => new URL(url).pathname.startsWith(PREFIX));

const batch = urls.slice(START, START + LIMIT);
const failures = [];
let passed = 0;

function normalizeUrl(value) {
  try {
    const url = new URL(value);
    return `${url.origin}${url.pathname.replace(/\/+$/, "") || "/"}`;
  } catch {
    return value;
  }
}

function getCanonical(html) {
  const tags = html.match(/<link\b[^>]*>/gi) ?? [];
  const canonicals = tags.filter((tag) => /\brel=["']canonical["']/i.test(tag));

  const canonical = canonicals[0]?.match(/\bhref=["']([^"']+)["']/i)?.[1] ?? "";

  return { canonical, count: canonicals.length };
}

async function inspect(url) {
  const pathname = new URL(url).pathname;

  try {
    const response = await fetch(`${DOMAIN}${pathname}`, {
      redirect: "follow",
      signal: AbortSignal.timeout(30000),
      headers: { Accept: "text/html" },
    });

    const html = await response.text();
    const errors = [];

    const title = html.match(/<title[^>]*>([\s\S]*?)<\/title>/i)?.[1] ?? "";
    const h1Count = (html.match(/<h1\b/gi) ?? []).length;
    const { canonical, count } = getCanonical(html);

    if (response.status !== 200) {
      errors.push(`HTTP ${response.status}`);
    }

    if (!title.trim()) {
      errors.push("Title missing");
    }

    if (h1Count !== 1) {
      errors.push(`H1 count: ${h1Count}`);
    }

    if (count !== 1) {
      errors.push(`Canonical count: ${count}`);
    }

    if (normalizeUrl(canonical) !== normalizeUrl(url)) {
      errors.push(`Canonical mismatch: ${canonical}`);
    }

    return errors.length
      ? {
          url,
          http: response.status,
          errors,
        }
      : null;
  } catch (error) {
    return {
      url,
      errors: [error.message],
    };
  }
}

console.log("\n=== SEO AUDIT BATCH ===");
console.log("Start:", START);
console.log("Limit:", LIMIT);
console.log("URL dalam batch:", batch.length);

for (let i = 0; i < batch.length; i++) {
  const failure = await inspect(batch[i]);

  if (failure) failures.push(failure);
  else passed++;

  if ((i + 1) % 25 === 0 || i === batch.length - 1) {
    console.log(`Checked: ${i + 1}/${batch.length}`);
  }
}

const report = {
  start: START,
  total: batch.length,
  passed,
  failed: failures.length,
  failures,
};

mkdirSync("scripts/audit-reports", { recursive: true });

const filename = `scripts/audit-reports/batch-${START}.json`;
writeFileSync(filename, JSON.stringify(report, null, 2));

console.log("\n=== BATCH SUMMARY ===");
console.log("Total:", report.total);
console.log("Passed:", report.passed);
console.log("Failed:", report.failed);
console.log("Report:", filename);

if (failures.length) {
  console.table(failures.slice(0, 10));
  process.exitCode = 1;
}
