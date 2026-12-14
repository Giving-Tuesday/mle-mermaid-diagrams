#!/usr/bin/env node
import { execSync } from "node:child_process";
import { readdirSync, mkdirSync, copyFileSync, rmSync, existsSync } from "node:fs";
import { join, basename } from "node:path";

const SRC_DIR = "src";
const OUT_DIR = "output";
const CONFIG = "mermaid-config.json";
const MMDC = join("node_modules", ".bin", "mmdc");

const action = process.argv[2] || "all";

function ensureOutDir() {
  if (!existsSync(OUT_DIR)) mkdirSync(OUT_DIR, { recursive: true });
}

function getMmdFiles() {
  return readdirSync(SRC_DIR).filter((f) => f.endsWith(".mmd"));
}

function run(cmd) {
  console.log(`  ${cmd}`);
  execSync(cmd, { stdio: "inherit" });
}

function buildSvg() {
  for (const file of getMmdFiles()) {
    const name = basename(file, ".mmd");
    const input = join(SRC_DIR, file);
    const output = join(OUT_DIR, `${name}.svg`);
    console.log(`SVG: ${name}`);
    run(`"${MMDC}" -i "${input}" -o "${output}" -c "${CONFIG}" -b transparent`);
  }
}

function buildPng() {
  for (const file of getMmdFiles()) {
    const name = basename(file, ".mmd");
    const input = join(SRC_DIR, file);
    const output = join(OUT_DIR, `${name}.png`);
    console.log(`PNG: ${name}`);
    run(`"${MMDC}" -i "${input}" -o "${output}" -c "${CONFIG}" -b white --size 1200`);
  }
}

function copyVenn() {
  const src = join(SRC_DIR, "venn-mle-system.svg");
  const dest = join(OUT_DIR, "venn-mle-system.svg");
  if (existsSync(src)) {
    copyFileSync(src, dest);
    console.log("Copied venn-mle-system.svg");
  }
}

function clean() {
  if (existsSync(OUT_DIR)) {
    rmSync(OUT_DIR, { recursive: true, force: true });
    console.log("Cleaned output/");
  }
}

switch (action) {
  case "all":
    ensureOutDir();
    buildSvg();
    buildPng();
    copyVenn();
    break;
  case "svg":
    ensureOutDir();
    buildSvg();
    copyVenn();
    break;
  case "png":
    ensureOutDir();
    buildPng();
    break;
  case "clean":
    clean();
    break;
  default:
    console.error(`Unknown action: ${action}\nUsage: node build.mjs [all|svg|png|clean]`);
    process.exit(1);
}
