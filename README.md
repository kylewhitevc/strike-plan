# Strike Hall

A proposal for Jack Mallers and Strike: take the 186,703 sq ft Macy's box at
Southern Park Mall when the lease ends in March 2027, put eight local makers on
the floor, put a camera in front of the benches, and put every sale through
Strike — or buy the whole mall from Kohan for $21.5 million, under what they
paid, and stop paying rent to anyone.

The page is the work sample, so it follows its own rule: every number carries a
tag — `sourced` to a public record, `quoted` from an offering file or broker
listing, or `assumed` by the author — and the bar along the bottom counts them at
render from the same file the page reads.

Prepared by Kyle White, December 2026.

Live: https://npub1gqk60zh2mu5d7vzzqhuspxpghp8e8m9hrkmdm6x6ldwq0ufde4ssyplzph.nsite.run/

## What is on the page

1. **The file** — the acquisition numbers, from the recorded transfer to the
   tax arrears, including the box that is not for sale (Dillard's, Cafaro's).
2. **The buy** — a price board: open at $18.5M, sign at $21.5M, walk above
   $23.0M, every rung under Kohan's $24.1M basis. Then the $6.7M the price does
   not include, the $28.2M all-in, a 12.2% yield with the box dark, and the six
   terms.
3. **The operators** — who signs what: Kohan sells, Cafaro runs the property
   from half an hour away, the anchors stay, the makers pay rent, the studio
   stays in-house, Strike takes the rail.
4. **The idea** — floor, room, till.
5. **The floor** — an SVG lease plan of eight units, a forty-seat room, an edit
   bay and the till, plus the unit list.
6. **The shows** — four formats, each shot on the floor it is about.
7. **The IRL layer** — Meta's local-events app, its five surfaces, and why a
   venue with a Tuesday schedule is the supply half of an app built to get
   people out of the house.
8. **The three tenets** — bitcoin, open source, humanity: the mechanism, the
   proof, and the test each one has to pass in this building.
9. **The power** — Macy's leaves and the amps stay: a kilowatt-hour priced at
   12.82 cents as retail load, 4.6 cents as hash and $2.86 as GPU time, and why
   the miner is what makes the added capacity bankable.
10. **The till** — an interactive receipt: one $88 hoodie, 91,286 sats, split
   78/12/10 and settled in 1.4 seconds. Synthetic, and labeled as such.
11. **The numbers** — a 3,200 sq ft pilot: $345,200 out, $246,400 in, a $98,800
    gap, and the math for why the full box closes it.
12. **The lessons** — the four ways this idea has already died elsewhere.
13. **The gates** — four dated checkpoints, starting with the mortgage balance,
    each written to be failed.
14. **The ask** — twenty minutes, $150,000, first right on the box, and the
    building at $21.5M if the pilot holds.

## Stack

TypeScript, React and hand-written CSS — the stack named in Strike's frontend
posting (`jobs` in `src/content/sources.ts`). Vite builds it to static files.

```bash
npm install
npm run dev        # local preview
npm run build      # typecheck (strict) then build to dist/
```

All copy, sources and numbers live in [`src/content/`](src/content), split by
section behind `plan.ts`, which re-exports all of it. Editing those files
changes the page and the honesty counter together, and a new entry in
`sources.ts` shows up in the appendix.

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
node scripts/upload-blossom.mjs dist .nsite-key https://nostr.download,https://blossom.primal.net
npm run publish:nsite
```

`scripts/upload-blossom.mjs` is a small BUD-02 uploader: it signs a kind `24242`
event per file and `PUT`s the bytes, so the blobs land on both servers and either
one can serve them. `nsite-cli` hangs against these servers, which is why the
upload is done here.

`scripts/publish-nsite.mjs` hashes the build, writes the `path` tags, computes
the aggregate `x` hash and publishes the manifest with the relay and Blossom
hints gateways need. `nsite-cli` alone publishes the older v1 manifest
(kind `34128`), which current gateways no longer resolve — that is why the
manifest is written here.

Publish the blobs **before** the manifest. The manifest is what gateways read
first: point it at hashes that are not on a server yet and the site 502s until
they are.

## What is synthetic

The receipt (stock `SP-000128`) is sample data: no real sale, merchant or
settlement appears. "Ring it up" replays a scripted sequence in the browser; it
does not call Strike. The sats amount is fixed against the quoted rate on the
page, not fetched live.

The unit economics are a plan, not a done deal: rent is the broker's asking
rate, and build-out, staffing, sales and event revenue are the author's
assumptions. The `assumed` tags say so individually.
