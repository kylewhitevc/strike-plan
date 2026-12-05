#!/usr/bin/env node
/**
 * Publish the built site as a NIP-5A nsite: root manifest, kind 15128.
 *
 * The blobs must already be on the Blossom servers listed below (see README and
 * scripts/upload-blossom.mjs). This script hashes every file in the build, maps
 * it to a path tag, computes the aggregate hash, and publishes the manifest plus
 * the relay and Blossom hints that gateways read.
 *
 *   node scripts/publish-nsite.mjs dist .nsite-key
 */

import { createHash } from "node:crypto";
import { readdir, readFile } from "node:fs/promises";
import path from "node:path";
import { finalizeEvent, nip19, SimplePool } from "nostr-tools";

const dir = process.argv[2] ?? "dist";
const keyFile = process.argv[3] ?? ".nsite-key";

const SERVERS = ["https://nostr.download", "https://blossom.primal.net"];
const RELAYS = ["wss://nsite.run", "wss://relay.damus.io", "wss://nos.lol", "wss://relay.primal.net"];
const LOOKUPS = ["wss://purplepag.es", "wss://nos.lol"];

const nsec = (await readFile(keyFile, "utf8")).trim();
const { type, data: secret } = nip19.decode(nsec);
if (type !== "nsec") throw new Error(`${keyFile} does not hold an nsec`);

const files = [];
async function walk(rel) {
  for (const entry of await readdir(path.join(dir, rel), { withFileTypes: true })) {
    const next = rel ? path.join(rel, entry.name) : entry.name;
    if (entry.isDirectory()) await walk(next);
    else files.push(next);
  }
}
await walk("");

const tags = [];
const lines = [];
for (const rel of files.sort()) {
  const bytes = await readFile(path.join(dir, rel));
  const hash = createHash("sha256").update(bytes).digest("hex");
  const absolute = "/" + rel.split(path.sep).join("/");
  tags.push(["path", absolute, hash]);
  lines.push(`${hash} ${absolute}\n`);
}

lines.sort();
const aggregate = createHash("sha256").update(lines.join(""), "utf8").digest("hex");
tags.push(["x", aggregate, "aggregate"]);
for (const server of SERVERS) tags.push(["server", server]);
tags.push(["title", "Strike Hall - Macy's leaves in March"]);
tags.push([
  "description",
  "A maker floor, a room and a till in the Macy's box at Southern Park Mall: a proposal for Jack Mallers and Strike.",
]);
tags.push(["source", "https://github.com/kylewhitevc/strike-plan"]);

const now = Math.floor(Date.now() / 1000);
const events = [
  finalizeEvent({ kind: 10002, created_at: now, tags: RELAYS.map((r) => ["r", r]), content: "" }, secret),
  finalizeEvent({ kind: 10063, created_at: now, tags: SERVERS.map((s) => ["server", s]), content: "" }, secret),
  finalizeEvent({ kind: 15128, created_at: now, tags, content: "" }, secret),
];

const pool = new SimplePool();
const all = [...new Set(LOOKUPS.concat(RELAYS))];
try {
  for (const event of events) {
    const results = await Promise.allSettled(pool.publish(all, event));
    const accepted = results.filter((r) => r.status === "fulfilled").length;
    console.log(`kind ${event.kind}  ${event.id.slice(0, 16)}…  accepted by ${accepted}/${results.length} relays`);
  }
  console.log(`aggregate ${aggregate}`);
  console.log(`gateway   https://${nip19.npubEncode(events[2].pubkey)}.nsite.run/`);
} finally {
  pool.close(all);
}
