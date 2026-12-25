// Dust in the Window Light
// (u-jackxyz72-one-image-prompt-that-always-works-5bffd438)
// program/v1 — writes exactly two lines to /output/entry.txt:
// line 1 a reusable image-generation prompt, line 2 the one
// concrete visual detail it forces.
// Gate (kit competition.yaml): the WHOLE entry.txt is 1-140
// characters, so both lines plus the newline must fit in 140,
// not 140 for line 1 alone. No generic quality words
// (beautiful / stunning / realistic / 8k): concrete nouns only
// — 35mm, mid-task, usual place, dusty window light, clutter.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";
const PROMPT =
  "Candid 35mm photo, subject mid-task in its usual place, low dusty window light, lived-in clutter";
const DETAIL = "dust motes hanging in the slanting light";
const TEXT = `${PROMPT}\n${DETAIL}`;
if (TEXT.length < 1 || TEXT.length > 140)
  throw new Error(`entry is ${TEXT.length} chars, gate is 1-140 total`);
if (PROMPT.length > 140) throw new Error("prompt line over 140 chars");
if (TEXT.split("\n").length !== 2) throw new Error("exactly two lines");
if (TEXT.trim() !== TEXT) throw new Error("no outer whitespace");
if (/beautiful|stunning|realistic|highly detailed|8k|masterpiece/i.test(TEXT))
  throw new Error("no generic quality words");
if (/https?:\/\//.test(TEXT)) throw new Error("no links");
if (!PROMPT.includes("dusty window light") || !DETAIL.includes("dust motes"))
  throw new Error("detail must be forced by the prompt");
let outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
try { mkdirSync(outDir, { recursive: true }); } catch { outDir = join(process.cwd(), "output"); mkdirSync(outDir, { recursive: true }); }
const outPath = join(outDir, "entry.txt");
writeFileSync(outPath, TEXT, "utf8");
if (readFileSync(outPath, "utf8") !== TEXT) throw new Error("read-back mismatch");
console.log(`wrote ${TEXT.length} chars (2 lines) to ${outPath}`);
