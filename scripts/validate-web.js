#!/usr/bin/env node
"use strict";
const assert = require("node:assert/strict");
const fs = require("node:fs");
const vm = require("node:vm");
const path = require("node:path");
const root = path.resolve(__dirname, "..");
const htmlPath = path.join(root, "app/src/main/assets/www/index.html");
const html = fs.readFileSync(htmlPath, "utf8");
assert.match(html, /<html\s+lang=["']en["']/i, "document language must be declared");
assert.match(html, /<meta\s+name=["']viewport["']/i, "mobile viewport must be configured");
assert.match(html, /<title>FIRE India/i, "app title must be present");
for (const id of ["view", "bottomnav", "pop", "tour", "help"]) {
  assert.ok(html.includes('id="' + id + '"') || html.includes("id=" + id), "missing core UI mount: " + id);
}
for (const token of ["fire-india", "function req(", "function sim(", "function load(", "function healthMetrics(", "function goalMarkup(")]) {
  assert.ok(html.includes(token), "missing planner capability or persistence contract: " + token);
}
const tags = [...html.matchAll(/<script\b([^>]*)>([\s\S]*?)<\/script>/gi)];
assert.ok(tags.length >= 2, "expected bundled chart library and app script");
let inlineCount = 0;
for (const tag of tags) {
  const attrs = tag[1], body = tag[2];
  const src = attrs.match(/\bsrc=["']([^"']+)["']/i);
  if (src) {
    assert.ok(!/^https?:\/\//i.test(src[1]), "remote script is not allowed: " + src[1]);
    assert.ok(fs.existsSync(path.join(path.dirname(htmlPath), src[1])), "missing bundled script: " + src[1]);
  } else if (body.trim()) {
    new vm.Script(body, { filename: "index.html:inline-script-" + (++inlineCount) });
  }
}
assert.ok(inlineCount > 0, "app inline JavaScript was not found");
assert.ok(fs.existsSync(path.join(path.dirname(htmlPath), "fonts/manrope.woff2")), "bundled Manrope font is missing");
const appScripts = tags.filter(tag => !/\bsrc=/i.test(tag[1])).map(tag => tag[2]).join("\n");
assert.doesNotMatch(appScripts, /\b(?:fetch|XMLHttpRequest|WebSocket)\s*\(/, "planner must not make network requests");
assert.doesNotMatch(appScripts, /navigator\.sendBeacon\s*\(/, "planner must not beacon user data");
console.log("PASS: HTML shell, core mounts, persistence, inline JavaScript syntax, and offline asset checks.");
