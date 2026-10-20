import { readFileSync } from "node:fs";

const DOMAIN = process.env.AUDIT_DOMAIN || "http://localhost:3000";
const PREFIX = "/bimbel-osn-imo-jismo-iso-ksn-di-kota/";
const SITE = "https://bimbeledumatrix.com";

const xml = readFileSync("public/sitemap.xml", "utf8");
const urls = [...xml.matchAll(/<loc>\s*([^<]+?)\s*<\/loc>/g)].map((match) =>
  match[1].trim(),
);

const expected = new Set(
  urls.map((url) => {
    const parsed = new URL(url);
    return parsed.pathname.replace(/\/+$/, "") || "/";
  }),
);

const samples = [
  `${PREFIX}jakarta`,
  `${PREFIX}jakarta/jakarta-selatan`,
  `${PREFIX}jakarta/jakarta-selatan/tebet`,
  `${PREFIX}jakarta/jakarta-selatan/tebet/tebet-barat`,
  `${PREFIX}tarakan`,
  `${PREFIX}tarakan/tana-tidung%20KU`,
  `${PREFIX}bandung/bandung/kiaracondong`,
];

const results = [];

for (const pathname of samples) {
  try {
    const response = await fetch(`${DOMAIN}${pathname}`, {
      signal: AbortSignal.timeout(30000),
    });
    const html = await response.text();

    const hrefs = [...html.matchAll(/<a\b[^>]*href=["']([^"']+)["']/gi)].map(
      (match) => match[1],
    );

    const internal = hrefs.filter(
      (href) => href.startsWith(PREFIX) || href.startsWith(`${SITE}${PREFIX}`),
    );

    const invalid = internal.filter((href) => {
      const pathname = new URL(href, SITE).pathname;
      return !expected.has(pathname.replace(/\/+$/, ""));
    });

    results.push({
      pathname,
      http: response.status,
      links: internal.length,
      invalid: invalid.length,
      examples: invalid.slice(0, 3).join(" | "),
      status:
        response.status === 200 && invalid.length === 0 ? "PASS" : "FAILED",
    });
  } catch (error) {
    results.push({
      pathname,
      status: "FAILED",
      error: error.message,
    });
  }
}

console.log("\n=== INTERNAL LINKS AUDIT ===");
console.table(results);

const failed = results.filter((item) => item.status === "FAILED");
console.log("Total:", results.length);
console.log("Passed:", results.length - failed.length);
console.log("Failed:", failed.length);

if (failed.length) process.exitCode = 1;
