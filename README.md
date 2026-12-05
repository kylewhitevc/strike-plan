# Proof, not promises

A proposal for Jack Mallers and Strike: one public proof surface, five
deliverables, three phases with a gate on each. The page is the work sample, so
it follows its own rule — every external claim carries a source and a date,
anything unverified is labelled a hypothesis, and the counter along the bottom
is computed at render from the same file the page reads.

Prepared by Kyle White, December 2026.

Live: https://npub1gqk60zh2mu5d7vzzqhuspxpghp8e8m9hrkmdm6x6ldwq0ufde4ssyplzph.nsite.run/

## Stack

TypeScript, React and hand-written CSS — the stack named in Strike's frontend
posting (`jobs` in `src/content/plan.ts`). Vite builds it to static files.

```bash
npm install
npm run dev        # local preview
npm run build      # typecheck (strict) then build to dist/
```

All copy, sources and numbers live in [`src/content/plan.ts`](src/content/plan.ts).
Editing that one file changes the page and the honesty counter together.

## Hosting: a NIP-5A nsite

There is no server. The site is published on Nostr: each file is a
content-addressed blob on a Blossom server, and a signed manifest event
(kind `15128`) maps paths to those hashes. Any NIP-5A gateway serves it, so the
link does not depend on one host — free, no account, no card.

Live now (same site, three independent gateways):

- https://npub1gqk60zh2mu5d7vzzqhuspxpghp8e8m9hrkmdm6x6ldwq0ufde4ssyplzph.nsite.run/
- https://npub1gqk60zh2mu5d7vzzqhuspxpghp8e8m9hrkmdm6x6ldwq0ufde4ssyplzph.nsite.lol/
- https://npub1gqk60zh2mu5d7vzzqhuspxpghp8e8m9hrkmdm6x6ldwq0ufde4ssyplzph.nwb.tf/

### The key

`.nsite-key` holds the nsec that owns the site. It is git-ignored and must stay
that way: whoever holds it can publish a new version at the same URL. Back it up
somewhere private. If it is lost the site can be republished under a new key, but
the URL changes with it.

### Publishing an update

```bash
npm run build
npx nsite-cli upload dist -s https://nostr.download   # blobs to Blossom
npm run publish:nsite                                 # manifest to the relays
```

`scripts/publish-nsite.mjs` hashes the build, writes the `path` tags, computes
the aggregate `x` hash and publishes the manifest with the relay and Blossom
hints gateways need. `nsite-cli` alone publishes the older v1 manifest
(kind `34128`), which current gateways no longer resolve — that is why the
manifest is written here.

## What is synthetic

The receipt in "What the borrower sees" is sample data: no real borrower,
address or attestation appears. It is labelled `sample` on the card and in the
copy for that reason. "Run the check" simulates the four reads locally; it does
not call Strike or a Bitcoin node.
