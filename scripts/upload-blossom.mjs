#!/usr/bin/env node
/**
 * Upload the build's files to one or more Blossom servers, with BUD-02 auth.
 *
 * nsite-cli hangs against the servers this site uses, so the blobs go up here
 * and `publish-nsite.mjs` writes the manifest. Every file is public and
 * content-addressed: the server stores it under its sha256 and any gateway can
 * fetch it back from the hint in the manifest.
 *
 *   node scripts/upload-blossom.mjs dist .nsite-key https://nostr.download
 *
 * Prints one line per file per server: 200 uploaded, 409 already there, else the
 * status and the server's reason.
 */

import { createHash } from "node:crypto";
import { readdir, readFile } from "node:fs/promises";
import path from "node:path";
import { finalizeEvent, nip19 } from "nostr-tools";

const dir = process.argv[2] ?? "dist";
const keyFile = process.argv[3] ?? ".nsite-key";
const servers = (process.argv[4] ?? "https://nostr.download")
  .split(",")
  .map((s) => s.trim().replace(/\/+$/, ""))
  .filter(Boolean);

const TYPES = {
  ".html": "text/html; charset=utf-8",
  ".js": "text/javascript; charset=utf-8",
  ".css": "text/css; charset=utf-8",
  ".json": "application/json",
  ".svg": "image/svg+xml",
  ".png": "image/png",
  ".jpg": "image/jpeg",
  ".webp": "image/webp",
  ".ico": "image/x-icon",
  ".woff2": "font/woff2",
  ".txt": "text/plain; charset=utf-8",
};

const nsec = (await readFile(keyFile, "utf8")).trim();
const decoded = nip19.decode(nsec);
if (decoded.type !== "nsec") throw new Error(`${keyFile} does not hold an nsec`);
const secret = decoded.data;

const files = [];
async function walk(rel) {
  for (const entry of await readdir(path.join(dir, rel), { withFileTypes: true })) {
    const next = rel ? path.join(rel, entry.name) : entry.name;
    if (entry.isDirectory()) await walk(next);
    else files.push(next);
  }
}
await walk("");

/** BUD-02: a short-lived kind 24242 event, base64 in the Authorization header. */
function authorization(hash) {
  const now = Math.floor(Date.now() / 1000);
  const event = finalizeEvent(
    {
      kind: 24242,
      created_at: now,
      tags: [
        ["t", "upload"],
        ["x", hash],
        ["expiration", String(now + 300)],
      ],
      content: "Upload " + hash,
    },
    secret,
  );
  return "Nostr " + Buffer.from(JSON.stringify(event), "utf8").toString("base64");
}

async function put(server, rel, bytes, hash) {
  const type = TYPES[path.extname(rel).toLowerCase()] ?? "application/octet-stream";
  const res = await fetch(`${server}/upload`, {
    method: "PUT",
    headers: { Authorization: authorization(hash), "Content-Type": type },
    body: bytes,
    signal: AbortSignal.timeout(30_000),
  });

  if (res.ok) return { status: res.status, note: "uploaded" };

  const already = await fetch(`${server}/${hash}`, {
    method: "HEAD",
    signal: AbortSignal.timeout(15_000),
  }).catch(() => null);
  if (already?.ok) return { status: already.status, note: "already there" };

  const reason = (await res.text().catch(() => "")).slice(0, 120).replace(/\s+/g, " ");
  return { status: res.status, note: reason || res.statusText };
}

const tally = new Map(servers.map((s) => [s, { ok: 0, fail: 0 }]));

for (const rel of files.sort()) {
  const bytes = await readFile(path.join(dir, rel));
  const hash = createHash("sha256").update(bytes).digest("hex");
  const absolute = "/" + rel.split(path.sep).join("/");

  for (const server of servers) {
    const row = tally.get(server);
    try {
      const { status, note } = await put(server, rel, bytes, hash);
      const good = status === 200 || status === 201 || note === "already there";
      if (good) row.ok += 1;
      else row.fail += 1;
      console.log(`${good ? "ok  " : "FAIL"} ${status}  ${absolute.padEnd(34)} ${server}  ${note}`);
    } catch (error) {
      row.fail += 1;
      console.log(`FAIL ---  ${absolute.padEnd(34)} ${server}  ${error.message}`);
    }
  }
}

console.log("");
for (const [server, row] of tally) {
  console.log(`${server}: ${row.ok} ok, ${row.fail} failed, of ${files.length} files`);
}
