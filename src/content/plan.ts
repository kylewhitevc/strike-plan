/**
 * The whole argument in one typed file.
 *
 * Rule this file is written under: an external claim about Strike carries a
 * source id and a date, or it is labelled a hypothesis. Nothing is softened.
 */

export const meta = {
  title: "Proof, not promises",
  for: "Jack Mallers, CEO, Strike",
  from: "Kyle White",
  date: "December 2026",
  stack: "TypeScript · React · hand-written CSS",
  repo: "github.com/kylewhitevc",
};

export const sources = {
  about: {
    label: "Strike — company history",
    url: "https://strike.me/about",
    date: "2026",
    note: "Founded 2019, launch dates by product and market",
  },
  home: {
    label: "Strike — home",
    url: "https://strike.me/",
    date: "2026",
    note: "100+ countries, 1M+ downloads, product timeline",
  },
  private: {
    label: "Strike — Private",
    url: "https://strike.me/private",
    date: "2026",
    note: "50 states, BitLicense, SOC 2, OTC and limits",
  },
  business: {
    label: "Strike — Business",
    url: "https://strike.me/business",
    date: "2026",
    note: "Treasury, payments, borrowing for businesses",
  },
  updates: {
    label: "Strike — product updates",
    url: "https://strike.me/updates/",
    date: "2026-10-26",
    note: "Worldwide APRs from 7.49%; refinance, limits, stacks",
  },
  docs: {
    label: "Strike — API documentation",
    url: "https://docs.strike.me/",
    date: "2026",
    note: "Payments, Lightning, OAuth, webhooks",
  },
  blog: {
    label: "Strike — Announcing buy bitcoin globally",
    url: "https://strike.me/blog/announcing-buy-bitcoin-globally",
    date: "2024-11-16",
    note: "Global rollout and Send Globally rails",
  },
  africa: {
    label: "Strike — Announcing Strike Africa",
    url: "https://strike.me/blog/announcing-strike-africa",
    date: "2024-02-27",
    note: "Seven markets at launch",
  },
  bm: {
    label: "Bitcoin Magazine — lending proof-of-reserves, $2.1B facility, merger proposal",
    url: "https://bitcoinmagazine.com/news/strike-ceo-jack-mallers-bitcoin-conference",
    date: "2026-04-30",
    note: "Mallers' remarks at the Bitcoin Conference, including the quote used here",
  },
  jobs: {
    label: "Strike — Software Engineer, Frontend",
    url: "https://job-boards.greenhouse.io/strike/jobs/4035929004",
    date: "2026",
    note: "TypeScript, ReactJS and CSS; Next.js and GraphQL as bonus",
  },
} as const;

export type SourceId = keyof typeof sources;

export type Stat = {
  value: string;
  label: string;
  source: SourceId[];
};

export const stats: Stat[] = [
  { value: "100+", label: "countries served", source: ["home"] },
  { value: "$2.1B", label: "credit facility announced", source: ["bm"] },
  { value: "7.49%", label: "lowest worldwide borrow APR", source: ["updates"] },
  { value: "50/50", label: "states, plus a New York BitLicense", source: ["private"] },
];

export type TimelineEntry = {
  date: string;
  event: string;
  detail: string;
  source: SourceId[];
};

export const timeline: TimelineEntry[] = [
  {
    date: "2019",
    event: "Founded",
    detail: "Bitcoin-only from the first decision, not the third.",
    source: ["about"],
  },
  {
    date: "01.2020",
    event: "Public launch",
    detail: "A payments app on Lightning and on-chain rails.",
    source: ["about"],
  },
  {
    date: "06.2021",
    event: "El Salvador",
    detail: "Expands the month bitcoin becomes legal tender there.",
    source: ["about"],
  },
  {
    date: "05.2023",
    event: "Global",
    detail: "65+ countries at once, to the people who need it most.",
    source: ["about", "blog"],
  },
  {
    date: "10.2023",
    event: "Strike Private",
    detail: "OTC, per-account limits, a named human on the phone.",
    source: ["about", "private"],
  },
  {
    date: "02.2024",
    event: "Strike Africa",
    detail: "Seven markets: Gabon, Côte d'Ivoire, Malawi, Nigeria, South Africa, Uganda, Zambia.",
    source: ["africa"],
  },
  {
    date: "03.2024",
    event: "Strike Business",
    detail: "Treasury, vendor payments, invoicing, multi-user.",
    source: ["about", "business"],
  },
  {
    date: "04.2024 → 06.2024",
    event: "Europe, then the UK",
    detail: "Two regulated launches in one quarter.",
    source: ["about"],
  },
  {
    date: "12.2024",
    event: "Bill Pay",
    detail: "Bitcoin into a landlord's bank account.",
    source: ["about"],
  },
  {
    date: "05.2025",
    event: "Bitcoin-backed loans",
    detail: "Liquidity without selling the thing you hold.",
    source: ["about"],
  },
  {
    date: "03.2026",
    event: "Line of credit · New York",
    detail: "A revolving product, and a BitLicense to sell it.",
    source: ["about", "private"],
  },
  {
    date: "04.2026",
    event: "Lending proof-of-reserves",
    detail: "Per-loan collateral in a segregated on-chain address, built with Tether.",
    source: ["bm"],
  },
  {
    date: "04.2026",
    event: "$2.1B facility · merger proposal",
    detail: "Tether Investments proposes combining Strike with Twenty-One Capital and Elektron Energy.",
    source: ["bm"],
  },
  {
    date: "10.2026",
    event: "Cadence",
    detail: "Refinance and consolidate, custom send limits, stacks, APRs from 7.49% worldwide.",
    source: ["updates"],
  },
];

export const turn = {
  label: "The turn",
  heading: "April 2026 changed what proof is for.",
  quote: {
    text: "We want you to trust us and know that we are who we say we are.",
    who: "Jack Mallers",
    when: "30 April 2026",
    source: "bm" as SourceId,
  },
  body: [
    "Three things were announced in one afternoon: a lending proof-of-reserves that puts each loan's collateral in a distinct, segregated on-chain address; a volatility-proof loan structure built with Tether; and a $2.1 billion credit facility. The same day, Tether Investments proposed merging Strike with Twenty-One Capital and Elektron Energy.",
    "Two of those are about capital. The third is about being believed by people who will never open your app: counterparties, auditors, and — if the combination proceeds — investors who price trust before they price product.",
    "That is not a lending problem. It is a rendering problem, and it is unfinished.",
  ],
};

export type Gap = {
  n: string;
  title: string;
  status: "fact" | "hypothesis";
  statusLabel: string;
  body: string;
  cost: string;
  test: string;
  source: SourceId[];
};

export const gaps: Gap[] = [
  {
    n: "01",
    title: "The proof has no page.",
    status: "hypothesis",
    statusLabel: "Partly unverified",
    body: "Announced and shipped: per-loan, segregated, on-chain collateral proof. Not verifiable from outside: whether a borrower can retrieve it today without asking a person at Strike. I looked for a public URL, a JSON endpoint, or an embed and found none.",
    cost: "Every proof that needs a support agent is a promise with extra steps.",
    test: "Week one: one borrower produces their proof alone, on a phone. Their screen is the spec.",
    source: ["bm"],
  },
  {
    n: "02",
    title: "The audience changed.",
    status: "fact",
    statusLabel: "Follows from 04.2026",
    body: "Proof-of-reserves was built for borrowers. After the merger proposal the audience also includes counterparties, auditors, and public-market investors, none of whom will install an app to check a number. A financial institution is asked for evidence in a browser tab, once, by a stranger.",
    cost: "A capital-markets story told inside an app store is a story half-heard.",
    test: "One URL. No login. One screen. Mobile first. A forwarded link that survives the forward.",
    source: ["bm"],
  },
  {
    n: "03",
    title: "The machine has no door.",
    status: "hypothesis",
    statusLabel: "Opportunity",
    body: "The API documents payments, Lightning, OAuth and webhooks well. It does not document an attestation object, so a fund's treasury system cannot check collateral on a schedule. It can only ask a human for a screenshot.",
    cost: "Manual verification does not scale past the first ten counterparties.",
    test: "An outside developer builds a collateral check from the docs in under an hour, unassisted.",
    source: ["docs"],
  },
];

export type Deliverable = { n: string; title: string; body: string };

export const build = {
  label: "The build",
  heading: "Strike Proof: five deliverables.",
  dek: "One public surface, at strike.me/proof/{id}, that a stranger can check without an account, a PDF, or a favour.",
  items: [
    {
      n: "01",
      title: "The receipt",
      body: "Collateral address, attested balance, attestation hash, attestation time, and the scope the borrower consented to. Nothing else on the page.",
    },
    {
      n: "02",
      title: "The independent read",
      body: "The balance is fetched at render time from a public Bitcoin source, not from Strike's database. When the two disagree, the page says so in red. A page that can only pass is not proof.",
    },
    {
      n: "03",
      title: "The share",
      body: "An OG card and a copy button. A proof you cannot forward is a rumour. The card carries the address prefix, the hash prefix and the timestamp, so the screenshot is worth something.",
    },
    {
      n: "04",
      title: "The machine surface",
      body: "GET /proof/{id}.json returns the same numbers, signed. It reads from the same function as the page, so the two cannot drift apart.",
    },
    {
      n: "05",
      title: "The door in the product",
      body: "A Proof row in Lending and a line in every statement, so the borrower meets it where they already are instead of discovering it later.",
    },
  ] as Deliverable[],
  nonGoals: [
    "No custody change",
    "No new attestation provider",
    "No claim about the balance sheet",
    "No new chain",
  ],
};

export const demo = {
  label: "Working sample",
  heading: "What the borrower sees.",
  dek: "A rendering of the receipt, built to be read in one screen. Data below is synthetic: no real borrower, address or attestation appears on this page.",
  receipt: {
    id: "LP-2026-0042",
    address: "bc1q9k4m2v7x0zl3hq8t6wdn5rfs2aecpgu3j8h0yq",
    attested: "1.84210000 BTC",
    onchain: "1.84210000 BTC",
    hash: "9f3c41d7a8b2e6054d9c1f7a3b8e2d60c4a91f7e58b3d20a6c7e94f1b0d8a71d",
    attestedAt: "2026-12-05 18:04:11 UTC",
    checkedAt: "2026-12-05 21:58:04 UTC",
    signer: "strike-lending · key 04:7A",
    scope: "Collateral address and balance only",
  },
  script: [
    "GET  /proof/LP-2026-0042.json            200   118 ms",
    "read attestation 9f3c…a71d              signed  strike-lending",
    "GET  mempool.space/api/address/bc1q…     200   402 ms",
    "compare  attested 1.84210000 · chain 1.84210000",
  ],
  pass: "PASS — a stranger can verify this without asking us.",
};

export type Phase = {
  n: string;
  window: string;
  title: string;
  deliver: string;
  gate: string;
  metric: string;
};

export const phases: Phase[] = [
  {
    n: "01",
    window: "Days 1–14",
    title: "One receipt, read-only, behind a flag",
    deliver:
      "/proof/{id} for one live cohort. One borrower and one lending-ops person walk it, with me watching and saying nothing.",
    gate: "A stranger answers “is the collateral there?” on one screen, alone. If they cannot, I fix the screen, not the copy.",
    metric: "Collateral questions routed to lending ops for that cohort: zero.",
  },
  {
    n: "02",
    window: "Days 15–45",
    title: "Public, and boring",
    deliver:
      "The public page, the JSON, the embed badge, a consent model signed off by legal, and designed states for stale, pending and mismatched data.",
    gate: "The JSON is byte-identical to the page, and a developer outside Strike builds a check from the docs in under an hour.",
    metric: "External unassisted checks per week: 3 and rising.",
  },
  {
    n: "03",
    window: "Days 46–90",
    title: "A cadence, not a launch",
    deliver:
      "Attestation publishing becomes a pipeline step instead of a person. OG cards, the statement line, an on-call runbook for red states.",
    gate: "A full week passes with no human touching the publish, and the page never shows stale data as fresh.",
    metric: "Attested loans with a live receipt: 100%. Attestation to public page: under 5 minutes.",
  },
];

export const needs = {
  heading: "What it needs",
  body: "Four things, none of them headcount.",
  items: [
    "A read-only node or indexer endpoint for balance reads",
    "One lending-ops partner, one hour a week",
    "A legal review window on consent and disclosure",
    "One design review pass before the public flag flips",
  ],
  cost: "One engineer, twelve weeks. No custody change, no new vendor, no new chain.",
};

export type Mechanism = {
  n: string;
  title: string;
  rule: string;
  here: string;
  from: string;
};

export const mechanisms: Mechanism[] = [
  {
    n: "01",
    title: "Evidence ledger",
    rule: "Every number carries a source and a date. Unsourced gets deleted, never softened.",
    here: "External claims on this page: counted at render, each one linked to a source below. The counter is computed from the data, so it cannot flatter me.",
    from: "Startup Index — an open index with a published scoring method",
  },
  {
    n: "02",
    title: "Gates that run",
    rule: "A ship needs a command that passes now. A gate that exists only in a document is an opinion.",
    here: "Each phase above has one pass condition written as a sentence a stranger could judge, and one number that answers it.",
    from: "Startup Index Models — a card passes only when every number is cited; an invented number fails",
  },
  {
    n: "03",
    title: "Design gate",
    rule: "The tells get failed, not debated: template palette, gradient hero, emoji headline.",
    here: "No gradient wash, no stock hero, no card carousel. Type, rules and spacing do the work, and the money colour appears four times.",
    from: "A frontend-design skill and gate I wrote so small models stop producing the same page",
  },
  {
    n: "04",
    title: "Run ledger",
    rule: "Every run is logged, newest first, with what changed and what it cost. If it is not in the log, it did not happen.",
    here: "The app I want to ship logs every attestation read and every red state, so a trust surface can be audited like a ledger.",
    from: "The lab tooling behind the models project — one entry point, every run recorded",
  },
];

export const ask = {
  label: "The ask",
  heading: "Three ways in, smallest first.",
  items: [
    {
      key: "A",
      title: "Twenty minutes",
      body: "Walk this page. Kill the weakest idea on it. It should be cheap to kill, and I would rather you kill it than nod at it.",
    },
    {
      key: "B",
      title: "One week, one cohort",
      body: "I ship the read-only receipt behind a flag. You keep the code either way: TypeScript, in your repo, MIT.",
    },
    {
      key: "C",
      title: "Ninety days",
      body: "The three phases as written, one metric each, reviewed every second Friday. If a gate fails twice, the phase is mine to cut.",
    },
  ],
  contact: "Reply in the thread this link arrived in, or open an issue on",
};

export const unverified = [
  "Whether a borrower can retrieve their lending attestation today without contacting Strike.",
  "Whether the attestation is published per loan, per cohort, or only on request.",
  "Whether any attestation object exists in the public API.",
];

export const footer = {
  note: "Built with TypeScript, React and hand-written CSS — the stack named in Strike's frontend posting. Every number on this page is cited below or labelled a hypothesis. The receipt above is synthetic data.",
  source: "jobs" as SourceId,
};
