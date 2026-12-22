// Verifies the shape of the static export in ./out (GitHub Pages compatibility).
import { existsSync, readdirSync, readFileSync, statSync } from "node:fs";
import { join, relative } from "node:path";

const out = join(process.cwd(), "out");
const errors = [];
const expect = (cond, msg) => {
  if (!cond) errors.push(msg);
};

expect(existsSync(out), "out/ does not exist (run npm run build)");
if (errors.length) fail();

function* walk(dir) {
  for (const n of readdirSync(dir)) {
    const p = join(dir, n);
    if (statSync(p).isDirectory()) yield* walk(p);
    else yield p;
  }
}

const files = [...walk(out)].map((f) => relative(out, f));
const html = files.filter((f) => f.endsWith(".html"));

// Pages expected in the export. Add entries as routes are implemented.
const routes = ["work", "expertise", "experience", "about"];
const ORIGIN = "https://the-ahmad-dev.github.io";
const expectedHtml = [
  "index.html",
  "404.html",
  "404/index.html",
  "_not-found/index.html",
  ...routes.map((r) => `${r}/index.html`),
];
for (const e of expectedHtml) expect(html.includes(e), `missing ${e}`);
for (const h of html) expect(expectedHtml.includes(h), `unexpected page in export: ${h}`);

expect(existsSync(join(out, ".nojekyll")), "missing .nojekyll");
expect(files.some((f) => f.startsWith("_next/static/")), "missing _next/static assets");
// Only the four section pages may exist below the root.
for (const f of files) {
  const m = f.match(/^(work|expertise|experience|about)\/(.+)\/index\.html$/);
  if (m) errors.push(`unexpected nested route in export: ${f}`);
}

const index = readFileSync(join(out, "index.html"), "utf8");
expect(/<html[^>]*lang="en"/.test(index), "index.html: missing lang");
expect(/<title>[^<]+<\/title>/.test(index), "index.html: missing title");
expect(/<meta name="description"/.test(index), "index.html: missing description");
expect(index.includes('setAttribute("data-theme"'), "index.html: theme init script missing");
expect(/<main id="main"/.test(index), "index.html: missing main landmark");
expect((index.match(/<h1[ >]/g) ?? []).length === 1, "index.html: expected exactly one h1");
expect(!/_next\/image/.test(index), "index.html: next/image optimiser URL present");


// Per-page checks: one h1, unique title and description, valid anchors, approved external links.
{
  const approved = [
    "https://github.com/the-ahmad-dev",
    "https://www.linkedin.com/in/ahmdalli",
    "mailto:ahmd.ali.sabir@gmail.com",
    "tel:+923015306761",
    "https://wa.me/923015306761",
  ];
  const homeIds = new Set([...index.matchAll(/\sid="([^"]+)"/g)].map((m) => m[1]));
  const pageFiles = ["index.html", ...routes.map((r) => `${r}/index.html`)];
  const titles = new Map();
  for (const h of pageFiles) {
    const text = readFileSync(join(out, h), "utf8");
    const ids = new Set([...text.matchAll(/\sid="([^"]+)"/g)].map((m) => m[1]));
    expect((text.match(/<h1[ >]/g) ?? []).length === 1, `${h}: expected exactly one h1`);
    const title = text.match(/<title>([^<]+)<\/title>/)?.[1];
    expect(Boolean(title), `${h}: missing title`);
    if (title) {
      if (titles.has(title)) errors.push(`${h}: duplicate title (also ${titles.get(title)})`);
      titles.set(title, h);
    }
    expect(/<meta name="description" content="[^"]{20,}"/.test(text), `${h}: missing or short description`);
    expect(/<link rel="canonical" href="https:\/\/the-ahmad-dev\.github\.io\//.test(text) || h === "index.html", `${h}: missing canonical`);
    expect(/<main id="main"/.test(text), `${h}: missing main landmark`);
    expect(/aria-label="Primary"/.test(text), `${h}: missing primary nav`);
    for (const m of text.matchAll(/href="(\/?)#([^"]*)"/g)) {
      const id = m[2];
      const slash = m[1];
      if (id === "") errors.push(`${h}: empty href="#"`);
      else if (slash === "/" ? !homeIds.has(id) : !ids.has(id)) errors.push(`${h}: anchor #${id} has no matching id`);
    }
    for (const m of text.matchAll(/href="((?:https?:|mailto:|tel:)[^"]+)"/g)) {
      if (!approved.includes(m[1]) && !m[1].startsWith("https://the-ahmad-dev.github.io/")) {
        errors.push(`${h}: unapproved link ${m[1]}`);
      }
    }
    expect(!/<a [^>]*href=""/.test(text), `${h}: empty href`);
  }
}


// ---- SEO and discoverability -------------------------------------------------------------
{
  const pageFiles = ["index.html", ...routes.map((r) => `${r}/index.html`)];
  const expectedUrls = [`${ORIGIN}/`, ...routes.map((r) => `${ORIGIN}/${r}/`)];

  // sitemap.xml lists exactly the five public content pages.
  const sitemap = existsSync(join(out, "sitemap.xml")) ? readFileSync(join(out, "sitemap.xml"), "utf8") : "";
  const locs = [...sitemap.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1]);
  expect(JSON.stringify([...locs].sort()) === JSON.stringify([...expectedUrls].sort()), `sitemap.xml must list exactly: ${expectedUrls.join(", ")} (found ${locs.join(", ") || "none"})`);

  // robots.txt allows crawling and points at the sitemap.
  const robots = existsSync(join(out, "robots.txt")) ? readFileSync(join(out, "robots.txt"), "utf8") : "";
  expect(/User-Agent: \*/i.test(robots) && /Allow: \//.test(robots) && !/Disallow: \/\s*$/m.test(robots), "robots.txt must allow crawling");
  expect(robots.includes(`Sitemap: ${ORIGIN}/sitemap.xml`), "robots.txt must reference the sitemap");

  // Icons and manifest.
  for (const f of ["favicon.ico", "icon.svg", "apple-icon.png", "icon-192.png", "icon-512.png", "manifest.webmanifest"]) {
    expect(existsSync(join(out, f)), `missing ${f}`);
  }

  const png = (file) => {
    const b = readFileSync(file);
    const ok = b.subarray(1, 4).toString() === "PNG";
    return ok ? { w: b.readUInt32BE(16), h: b.readUInt32BE(20) } : null;
  };

  for (const h of pageFiles) {
    const text = readFileSync(join(out, h), "utf8");
    const route = h === "index.html" ? "" : h.replace("index.html", "");
    const url = `${ORIGIN}/${route}`;
    const meta = (attr, name) => text.match(new RegExp(`<meta ${attr}="${name}" content="([^"]*)"`))?.[1];

    expect(text.includes(`<link rel="canonical" href="${url}"`), `${h}: canonical must be ${url}`);
    expect(meta("property", "og:url") === url, `${h}: og:url must be ${url}`);
    expect(meta("property", "og:type") === "website", `${h}: og:type`);
    expect(Boolean(meta("property", "og:title")) && Boolean(meta("property", "og:description")), `${h}: missing og title/description`);
    expect(meta("name", "twitter:card") === "summary_large_image", `${h}: twitter:card must be summary_large_image`);
    expect(meta("name", "twitter:title") && meta("name", "twitter:description"), `${h}: missing twitter title/description`);
    const title = text.match(/<title>([^<]+)<\/title>/)?.[1] ?? "";
    const desc = meta("name", "description") ?? "";
    expect(title.length >= 10 && title.length <= 80, `${h}: title length ${title.length}`);
    expect(desc.length >= 50 && desc.length <= 170, `${h}: description length ${desc.length}`);

    for (const attr of ["og:image", "twitter:image"]) {
      const img = meta(attr.startsWith("og") ? "property" : "name", attr);
      if (!img) { errors.push(`${h}: missing ${attr}`); continue; }
      if (!img.startsWith(`${ORIGIN}/`)) { errors.push(`${h}: ${attr} must be on ${ORIGIN}`); continue; }
      const file = join(out, img.slice(ORIGIN.length + 1).split("?")[0]);
      const dim = existsSync(file) ? png(file) : null;
      expect(dim && dim.w === 1200 && dim.h === 630, `${h}: ${attr} must resolve to a 1200x630 PNG (${img})`);
    }
    expect(Boolean(meta("property", "og:image:alt")), `${h}: missing og:image:alt`);

    // Structured data: valid JSON, schema.org context, absolute URLs on the production origin.
    const blocks = [...text.matchAll(/<script type="application\/ld\+json">([^<]*)<\/script>/g)].map((m) => m[1]);
    expect(blocks.length >= (h === "index.html" ? 1 : 1), `${h}: expected JSON-LD`);
    const types = [];
    for (const raw of blocks) {
      let data;
      try { data = JSON.parse(raw); } catch { errors.push(`${h}: invalid JSON-LD`); continue; }
      expect(data["@context"] === "https://schema.org", `${h}: JSON-LD @context`);
      const nodes = data["@graph"] ?? [data];
      for (const n of nodes) {
        types.push(n["@type"]);
        expect(!("worksFor" in n), `${h}: JSON-LD must not include worksFor`);
        for (const u of JSON.stringify(n).matchAll(/"(?:url|item|@id)":"(https?:[^"]+)"/g)) {
          if (!u[1].startsWith(ORIGIN) && !approvedUrl(u[1])) errors.push(`${h}: JSON-LD URL off-origin ${u[1]}`);
        }
        if (n["@type"] === "Person") {
          expect(n.name === "Ahmad Ali" && n.jobTitle && n.email && Array.isArray(n.sameAs) && n.alumniOf?.name === "University of the Punjab", `${h}: Person fields`);
        }
      }
    }
    if (h === "index.html") expect(types.includes("Person") && types.includes("WebSite"), "index.html: needs Person and WebSite JSON-LD");
    if (h === "about/index.html") expect(types.includes("ProfilePage") && types.includes("Person"), "about: needs ProfilePage and Person");
    if (h !== "index.html") expect(types.includes("BreadcrumbList"), `${h}: needs BreadcrumbList`);

    // Heading hierarchy never skips a level.
    const levels = [...text.matchAll(/<h([1-6])[ >]/g)].map((m) => Number(m[1]));
    let prev = 0;
    for (const l of levels) {
      if (prev && l > prev + 1) errors.push(`${h}: heading level jumps from h${prev} to h${l}`);
      prev = l;
    }
    // Landmarks.
    expect(/<header/.test(text) && /<footer/.test(text) && /<main id="main"/.test(text), `${h}: landmarks`);
    expect(/<meta name="viewport"/.test(text), `${h}: viewport meta`);
    // No third-party scripts, trackers or cookies.
    for (const m of text.matchAll(/<script[^>]+src="([^"]+)"/g)) {
      if (!m[1].startsWith("/_next/")) errors.push(`${h}: external script ${m[1]}`);
    }
    expect(!/googletagmanager|google-analytics|gtag\(|fbq\(|plausible|segment\.com|hotjar|clarity\.ms/i.test(text), `${h}: tracking code found`);
  }

  // No cookie writes or tracking hooks in shipped JavaScript.
  for (const f of files.filter((f) => f.startsWith("_next/static/") && f.endsWith(".js"))) {
    const js = readFileSync(join(out, f), "utf8");
    if (/document\.cookie\s*=/.test(js)) errors.push(`${f}: writes document.cookie`);
    if (/googletagmanager|google-analytics|gtag\(|fbq\(/i.test(js)) errors.push(`${f}: tracking code`);
  }
}
function approvedUrl(u) {
  return ["https://github.com/the-ahmad-dev", "https://www.linkedin.com/in/ahmdalli", "mailto:", "tel:", "https://wa.me/923015306761"].some((a) => u.startsWith(a));
}

// Internal links must resolve to files in the export.
for (const h of html) {
  const text = readFileSync(join(out, h), "utf8");
  for (const m of text.matchAll(/href="(\/[^"#?]*)/g)) {
    const target = m[1];
    if (target.startsWith("/_next/") || target.startsWith("//")) continue;
    const candidate = target.endsWith("/") ? join(target, "index.html") : target;
    if (!existsSync(join(out, candidate)) && !existsSync(join(out, target))) {
      errors.push(`${h}: broken internal link ${target}`);
    }
  }
}

function fail() {
  console.error("verify-export failed:");
  for (const e of errors) console.error("  " + e);
  process.exit(1);
}
if (errors.length) fail();
console.log(`verify-export: ok (${html.length} pages, ${files.length} files)`);
