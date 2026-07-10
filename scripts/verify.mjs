import { access, readFile } from "node:fs/promises";
import { dirname, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const root = resolve(dirname(fileURLToPath(import.meta.url)), "..");
const leaders = JSON.parse(await readFile(resolve(root, "data/leaders.json"), "utf8"));
const required = [
  "id",
  "name",
  "nameZh",
  "lane",
  "layer",
  "proposedRole",
  "current",
  "biography",
  "contributions",
  "image",
  "imageSource",
  "profile",
  "sources",
];

if (leaders.length !== 8) throw new Error(`Expected 8 profiles, found ${leaders.length}`);
if (new Set(leaders.map(({ id }) => id)).size !== leaders.length) {
  throw new Error("Profile ids must be unique");
}

for (const leader of leaders) {
  for (const field of required) {
    if (!leader[field] || leader[field].length === 0) {
      throw new Error(`${leader.id}: missing ${field}`);
    }
  }
  if (!["broad", "narrow"].includes(leader.lane)) {
    throw new Error(`${leader.id}: invalid lane ${leader.lane}`);
  }
  if (!leader.image.startsWith("https://") || !leader.imageSource.startsWith("https://")) {
    throw new Error(`${leader.id}: image and source must use HTTPS`);
  }
  if (leader.contributions.length < 3) {
    throw new Error(`${leader.id}: at least three contributions are required`);
  }
  const profilePath = resolve(root, leader.profile);
  await access(profilePath);
  const profile = await readFile(profilePath, "utf8");
  const profileImage = leader.image.replaceAll("&", "&amp;");
  for (const marker of [leader.name, profileImage, "主要贡献", "生平"]) {
    if (!profile.includes(marker)) throw new Error(`${leader.id}: profile missing ${marker}`);
  }
}

const generated = await readFile(resolve(root, "docs/leaders.js"), "utf8");
if (!generated.includes(`window.LEADERS = ${JSON.stringify(leaders, null, 2)}`)) {
  throw new Error("docs/leaders.js is stale; run node scripts/sync-data.mjs");
}

console.log("Verified 8 sourced profiles, generated data, and profile pages.");
