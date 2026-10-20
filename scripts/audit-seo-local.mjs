const DOMAIN = process.env.AUDIT_DOMAIN || "http://localhost:3000";
const PREFIX = "/bimbel-osn-imo-jismo-iso-ksn-di-kota";

const paths = [
  "/",
  `${PREFIX}/jakarta`,
  `${PREFIX}/jakarta/jakarta-selatan`,
  `${PREFIX}/jakarta/jakarta-selatan/tebet`,
  `${PREFIX}/jakarta/jakarta-selatan/tebet/tebet-barat`,
  `${PREFIX}/wilayah-palsu-xyz`,
];

const results = [];

for (const pathname of paths) {
  try {
    const response = await fetch(`${DOMAIN}${pathname}`);
    const html = await response.text();
    const title = html.match(/<title[^>]*>([\s\S]*?)<\/title>/i)?.[1] ?? "";
    const description =
      html.match(
        /<meta\s+[^>]*name=["']description["'][^>]*content=["']([^"']*)/i,
      )?.[1] ?? "";
    const h1Count = (html.match(/<h1\b/gi) ?? []).length;
    const canonicals = [
      ...html.matchAll(/<link\b[^>]*rel=["']canonical["'][^>]*>/gi),
    ].map((match) => match[0]);
    const jsonLdCount = (
      html.match(/type=["']application\/ld\+json["']/gi) ?? []
    ).length;

    const expectedStatus = pathname.includes("wilayah-palsu-xyz") ? 404 : 200;
    const statusOk = response.status === expectedStatus;
    const metadataOk =
      expectedStatus === 404 ||
      (title.length > 0 &&
        description.length > 0 &&
        h1Count === 1 &&
        canonicals.length === 1);

    results.push({
      pathname,
      http: response.status,
      titleLength: title.length,
      descriptionLength: description.length,
      h1: h1Count,
      canonical: canonicals.length,
      jsonLd: jsonLdCount,
      status: statusOk && metadataOk ? "PASS" : "FAILED",
    });
  } catch (error) {
    results.push({
      pathname,
      status: "FAILED",
      error: error.message,
    });
  }
}

console.log("\n=== LOCAL SEO AUDIT ===");
console.table(results);

const failed = results.filter((item) => item.status === "FAILED");
console.log("Total:", results.length);
console.log("Passed:", results.length - failed.length);
console.log("Failed:", failed.length);

if (failed.length) process.exitCode = 1;
