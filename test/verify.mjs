#!/usr/bin/env node
/**
 * CI verification for tivrin-embed-widgets:
 * 1. Verifies all framework/platform example files exist and include rel="nofollow" compliance.
 * 2. Verifies zero visible UTM query strings and clean copy rules.
 * 3. Verifies live Employer Hiring SVG Badge returns HTTP 200 image/svg+xml on tivrin.com.
 */

import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(__dirname, "..");

const EXPECTED_FILES = [
  "examples/html/index.html",
  "examples/react/TivrinJobsWidget.tsx",
  "examples/nextjs/app/jobs-board/page.tsx",
  "examples/vue/TivrinJobsWidget.vue",
  "examples/svelte/TivrinJobsWidget.svelte",
  "examples/notion-webflow-framer/README.md",
  "README.md",
];

async function main() {
  for (const rel of EXPECTED_FILES) {
    const full = path.join(ROOT, rel);
    assert.ok(fs.existsSync(full), `Missing expected example file: ${rel}`);
    const content = fs.readFileSync(full, "utf8");
    assert.ok(content.includes("tivrin.com"), `${rel} must reference tivrin.com`);
    assert.ok(content.includes('rel="nofollow'), `${rel} must include rel="nofollow" compliance`);
    assert.ok(!/\?utm_/i.test(content), `${rel} must not contain visible UTM query strings`);
    assert.ok(!/free for job seekers/i.test(content), `${rel} copy-rule check`);
  }
  console.log(`PASS: ${EXPECTED_FILES.length}/${EXPECTED_FILES.length} embed templates verified (rel="nofollow" + clean links)`);

  // Verify live widget builder, embed script, iframe & SVG badge endpoints
  const liveChecks = [
    ["https://tivrin.com/widgets", "text/html"],
    ["https://tivrin.com/widgets/frame?topic=remote&theme=dark&limit=5", "text/html"],
    ["https://tivrin.com/api/widget/embed.js", "javascript"],
    ["https://tivrin.com/api/badge/hiring/accenture-53?theme=dark", "image/svg+xml"],
  ];
  for (const [url, expectedCt] of liveChecks) {
    const res = await fetch(url, {
      headers: { "User-Agent": "TivrinEmbedWidgetsCI/1.0" },
      signal: AbortSignal.timeout(15000),
    });
    assert.equal(res.status, 200, `Expected 200 on ${url}, got ${res.status}`);
    const ct = res.headers.get("content-type") || "";
    assert.ok(ct.includes(expectedCt), `Expected ${expectedCt} on ${url}, got ${ct}`);
    const body = await res.text();
    assert.ok(body.length > 100, `Expected non-empty body on ${url}`);
    if (expectedCt === "image/svg+xml") {
      assert.ok(body.includes("<svg"), "Valid SVG document returned");
    }
    console.log(`PASS: live ${url} returned HTTP 200 (${ct.split(";")[0]})`);
  }

  console.log("ALL WIDGET TEMPLATE CHECKS PASSED.");
}

main().catch((err) => {
  console.error("VERIFICATION FAILED:", err);
  process.exit(1);
});
