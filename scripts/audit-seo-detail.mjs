const DOMAIN = process.env.AUDIT_DOMAIN || "http://localhost:3000";
const SITE = "https://bimbeledumatrix.com";
const PREFIX = "/bimbel-osn-imo-jismo-iso-ksn-di-kota";

const paths = [
  "/",
  `${PREFIX}/jakarta`,
  `${PREFIX}/jakarta/jakarta-selatan`,
  `${PREFIX}/jakarta/jakarta-selatan/tebet`,
  `${PREFIX}/jakarta/jakarta-selatan/tebet/tebet-barat`,
  `${PREFIX}/wilayah-palsu-xyz`,
];

function getTags(html, tag) {
  return [...html.matchAll(new RegExp(`<${tag}\\b[^>]*>`, "gi"))].map(
    (match) => match[0],
  );
}

function getAttr(tag, attr) {
  const match = tag.match(new RegExp(`\\b${attr}=["']([^"']*)["']`, "i"));
  return match?.[1] ?? "";
}

function normalizeUrl(value) {
  try {
    const url = new URL(value);
    return `${url.origin}${url.pathname.replace(/\/+$/, "") || "/"}`;
  } catch {
    return value;
  }
}

async function audit(pathname) {
  const response = await fetch(`${DOMAIN}${pathname}`, {
    redirect: "follow",
    signal: AbortSignal.timeout(30000),
  });

  const html = await response.text();
  const links = getTags(html, "link");
  const metas = getTags(html, "meta");

  const canonicalTags = links.filter(
    (tag) => getAttr(tag, "rel").toLowerCase() === "canonical",
  );
  const canonicals = canonicalTags.map((tag) => getAttr(tag, "href"));

  const descriptions = metas.filter(
    (tag) => getAttr(tag, "name").toLowerCase() === "description",
  );
  const robots = metas.filter(
    (tag) => getAttr(tag, "name").toLowerCase() === "robots",
  );

  const jsonLdMatches = [
    ...html.matchAll(
      /<script\b[^>]*type=["']application\/ld\+json["'][^>]*>([\s\S]*?)<\/script>/gi,
    ),
  ];

  const schemas = [];
  let invalidJsonLd = 0;

  for (const match of jsonLdMatches) {
    try {
      const data = JSON.parse(match[1]);
      const nodes = data["@graph"] ?? [data];
      for (const node of nodes) {
        if (node["@type"]) schemas.push(node["@type"]);
      }
    } catch {
      invalidJsonLd++;
    }
  }

  const expected = `${SITE}${pathname}`;
  const is404 = pathname.includes("wilayah-palsu-xyz");

  const canonicalValid =
    is404 ||
    (canonicals.length === 1 &&
      normalizeUrl(canonicals[0]) === normalizeUrl(expected));

  const statusValid = response.status === (is404 ? 404 : 200);
  const robotsContent = robots.map((tag) => getAttr(tag, "content"));
  const noindex = robotsContent.some((value) =>
    /(?:^|,|\s)noindex(?:,|\s|$)/i.test(value),
  );

  const pass =
    statusValid &&
    canonicalValid &&
    invalidJsonLd === 0 &&
    (is404 || (descriptions.length === 1 && !noindex));

  return {
    path: pathname,
    http: response.status,
    canonical: canonicals[0] ?? "-",
    canonicalCount: canonicals.length,
    canonicalValid,
    descriptions: descriptions.length,
    robots: robotsContent.join(" | ") || "-",
    schema: schemas.join(", ") || "-",
    invalidJsonLd,
    status: pass ? "PASS" : "FAILED",
  };
}

const results = [];

for (const path of paths) {
  try {
    results.push(await audit(path));
  } catch (error) {
    results.push({
      path,
      status: "FAILED",
      error: error.message,
    });
  }
}

console.log("\n=== SEO CANONICAL & SCHEMA AUDIT ===");

for (const item of results) {
  console.log(`\n${item.path}`);
  console.log("HTTP:", item.http);
  console.log("Canonical:", item.canonical);
  console.log("Canonical Count:", item.canonicalCount);
  console.log("Canonical Valid:", item.canonicalValid);
  console.log("Description Count:", item.descriptions);
  console.log("Robots:", item.robots);
  console.log("Schema:", item.schema);
  console.log("Invalid JSON-LD:", item.invalidJsonLd);
  console.log("Status:", item.status);
  if (item.error) console.log("Error:", item.error);
}

const failed = results.filter((item) => item.status !== "PASS");

console.log("\n=== SUMMARY ===");
console.log("Total:", results.length);
console.log("Passed:", results.length - failed.length);
console.log("Failed:", failed.length);

if (failed.length) process.exitCode = 1;
