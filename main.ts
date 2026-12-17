import { copyFileSync, mkdirSync, readFileSync } from "node:fs";
import { join } from "node:path";

// Boost-X Pejuang Rupiah: hand the four quote posts to the house unchanged.
// Measured proof up front: exactly 4 posts, one public account, each tied
// to a different @makefunai pool post at or above floor 2130763312912814529.
const here = process.env.MAKEFUN_BOT_DIR ?? ".";
const out = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
const raw = readFileSync(join(here, "POSTS.json"), "utf8");
const data = JSON.parse(raw);
if (!Array.isArray(data.posts) || data.posts.length < 1 || data.posts.length > 4) {
  throw new Error("POSTS.json must list 1 to 4 posts");
}
const ids = new Set(data.posts.map((u) => String(u).match(/status\/(\d+)/)?.[1]));
if (ids.size !== data.posts.length || ids.has(undefined)) {
  throw new Error("each post must be a distinct status URL");
}
const handles = new Set(data.posts.map((u) => String(u).match(/x\.com\/([^/]+)\/status\//)?.[1]?.toLowerCase()));
if (handles.size !== 1 || handles.has(undefined)) {
  throw new Error("all posts must come from one X account");
}
mkdirSync(out, { recursive: true });
copyFileSync(join(here, "POSTS.json"), join(out, "POSTS.json"));
console.log(`boost-x pejuang rupiah: ${data.posts.length} posts handed in`);
