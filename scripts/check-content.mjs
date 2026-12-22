// Scans source and the static export for content that must never be published.
// Generic patterns only.
import { readdirSync, readFileSync, statSync, existsSync } from "node:fs";
import { extname, join, relative } from "node:path";

const root = process.cwd();
const sourceDirs = ["app", "components", "content", "lib", "styles", "public"];
const textExt = new Set([".ts", ".tsx", ".css", ".md", ".json", ".svg", ".txt", ".html", ".mjs", ".js"]);

const rules = [
  { id: "ownership", re: /\b(my own (app|project)|personal project|side project)\b/i },
  { id: "claim", re: /\b(production-grade|enterprise-grade|scalable|guarantee[sd]?|100% secure)\b|\bcannot be (bypassed|hacked)\b|\btests? (all )?pass(ed|ing)?\b/i },
  { id: "absolute-path", re: /\/home\/[a-z0-9_-]+\/|[A-Z]:\\Users\\/i },
];
// Percentages are only meaningful as claims in public content files.
const contentOnly = [{ id: "percent-figure", re: /\d\s?%/ }];

const allowedUrl = [
  "https://github.com/the-ahmad-dev",
  "https://wa.me/923015306761",
  "https://www.linkedin.com/in/ahmdalli",
  "https://the-ahmad-dev.github.io",
  "https://www.w3.org/",
  "http://www.w3.org/",
  "https://schema.org",
];

const findings = [];

function* walk(dir) {
  if (!existsSync(dir)) return;
  for (const name of readdirSync(dir)) {
    const p = join(dir, name);
    const s = statSync(p);
    if (s.isDirectory()) yield* walk(p);
    else yield p;
  }
}

function scan(file, rulesToUse) {
  if (!textExt.has(extname(file))) return;
  const lines = readFileSync(file, "utf8").split("\n");
  lines.forEach((line, i) => {
    for (const r of rulesToUse) {
      if (r.re.test(line)) findings.push(`${relative(root, file)}:${i + 1} [${r.id}]`);
    }
  });
}

for (const d of sourceDirs) {
  for (const f of walk(join(root, d))) {
    scan(f, d === "content" ? [...rules, ...contentOnly] : rules);
  }
}

const out = join(root, "out");
if (existsSync(out)) {
  for (const f of walk(out)) {
    if (f.endsWith(".map")) findings.push(`${relative(root, f)} [source-map-in-export]`);
    if (extname(f) === ".html" || extname(f) === ".txt") {
      scan(f, rules.filter((r) => r.id !== "claim"));
      const text = readFileSync(f, "utf8");
      for (const m of text.matchAll(/https?:\/\/[^"'\s<>)\\]+/g)) {
        if (!allowedUrl.some((u) => m[0].startsWith(u))) {
          findings.push(`${relative(root, f)} [unlisted-url] ${m[0]}`);
        }
      }
    }
  }
}

if (findings.length) {
  console.error(`check-content: ${findings.length} finding(s)`);
  for (const f of findings) console.error("  " + f);
  process.exit(1);
}
console.log("check-content: no findings");
