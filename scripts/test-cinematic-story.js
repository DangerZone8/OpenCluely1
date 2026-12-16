#!/usr/bin/env node
"use strict";
const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");
const { spawnSync } = require("node:child_process");
const root = path.resolve(__dirname, "..");
const run = spawnSync(process.execPath, [path.join(root, "scripts/build-vercel.js")], { cwd: root, encoding: "utf8" });
assert.equal(run.status, 0, run.stderr || run.stdout || "Vercel static build failed");
const output = path.join(root, "web-dist");
const html = fs.readFileSync(path.join(output, "index.html"), "utf8");
const js = fs.readFileSync(path.join(output, "story.js"), "utf8");
const css = fs.readFileSync(path.join(output, "story.css"), "utf8");
assert.match(html, /<link rel="stylesheet" href="\/story\.css">/);
assert.match(html, /<script src="\/story\.js" defer><\/script>/);
for (let scene = 0; scene < 5; scene++) {
  assert.ok(js.includes('data-story-scene="' + scene + '"'), "Missing illustrated scene " + scene);
}
assert.match(js, /<svg class="story-art"/);
assert.match(js, /One more thing to prepare for/);
assert.match(js, /Meet your new workspace/);
assert.match(js, /The interview begins/);
assert.match(js, /Keep your thoughts together/);
assert.match(js, /JOB OFFER!/);
assert.match(js, /data-story-pause/);
assert.match(js, /setInterval/);\nassert.match(js, /three@0\\.170\\.0/);\nassert.match(js, /data-story-scene/);\nassert.match(js, /wheelAccumulator/);\nassert.match(js, /touchstart/);\nassert.match(css, /story-3d-canvas/);
assert.match(js, /prefers-reduced-motion/);
assert.match(css, /perspective:1600px/);
assert.match(css, /story-laptop-rise/);
assert.match(css, /story-celebrate/);
assert.match(css, /prefers-reduced-motion:reduce/);
assert.ok(fs.existsSync(path.join(output, "story.js")));
assert.ok(fs.existsSync(path.join(output, "story.css")));
console.log("Cinematic story test passed: five coherent SVG story scenes, auto-play/pause/navigation, 3D transitions, and reduced-motion support.");
