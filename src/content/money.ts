/** The till, the year-one numbers, the lessons, the gates, the ask. */

import type { SourceId, Tag } from "./sources";

export const till = {
  label: "The till",
  heading: "One sale, six ways, one second.",
  dek: "A hoodie leaves the rack. The terminal quotes dollars and sats, the maker is paid before the customer reaches the door, and the receipt is public. This is the only part of the pitch Strike actually has to build.",
  receipt: {
    id: "SP-000128",
    unit: "U5 · Palio",
    item: "Game-day hoodie, size L",
    usd: "$88.00",
    rate: "$96,400 / BTC at 14:02:07",
    sats: "91,286 sats",
    maker: "$68.64 · 71,203 sats, paid instantly",
    hall: "$10.56 · 10,955 sats, hall share",
    tax: "$8.80 · 9,128 sats, Ohio sales tax",
    rail: "$0.00 · Lightning, no card interchange",
    settled: "1.4 s",
  },
  script: [
    "scan  SP-000128                      hoodie · $88.00",
    "quote 96,400.00 USD/BTC              91,286 sats",
    "split maker 78% · hall 12% · tax 10%",
    "pay   maker@strike                    71,203 sats sent",
  ],
  pass: "SETTLED in 1.4s — the maker has the money before the bag is folded.",
};

export type LineItem = {
  line: string;
  amount: string;
  tag: Tag;
  note: string;
};

export const economics = {
  label: "The numbers",
  heading: "$345,000 buys a year of it.",
  dek: "A 3,200 sq ft inline pilot, priced honestly. The rent is a broker quote, the build and the payroll are my assumptions, and the first gate exists to prove two of them wrong.",
  costs: [
    { line: "Rent, 3,200 sq ft at $12.00 NNN", amount: "$38,400", tag: "quoted", note: "LoopNet asking rate on mall shop space" },
    { line: "NNN, taxes, insurance, CAM", amount: "$12,800", tag: "assumed", note: "$4.00 a foot; the CAM reconciliation is not published" },
    { line: "Build-out, 3,200 sq ft at $45", amount: "$144,000", tag: "assumed", note: "Fixtures, lighting, floor, no structural work" },
    { line: "Studio and till hardware", amount: "$35,000", tag: "assumed", note: "Three cameras, switcher, mics, one Strike terminal" },
    { line: "Staff, 1.5 FTE", amount: "$75,000", tag: "assumed", note: "A floor manager who also produces" },
    { line: "Insurance, utilities, ops", amount: "$25,000", tag: "assumed", note: "Utilities are the mall's; content liability is mine" },
    { line: "Marketing", amount: "$15,000", tag: "assumed", note: "Signage, launch, the ten-thousand flyers" },
  ] as LineItem[],
  revenue: [
    { line: "Bench rent, 6 units at $900 a month", amount: "$64,800", tag: "assumed", note: "Furnished, short-term, month to month" },
    { line: "8% of floor sales on $800,000", amount: "$64,000", tag: "assumed", note: "$250 a foot; Class B mall inline productivity" },
    { line: "24 event nights at $2,400", amount: "$57,600", tag: "assumed", note: "Tickets, PPV, and the bar next door" },
    { line: "Show sponsorship, four shows", amount: "$60,000", tag: "assumed", note: "The inventory Strike already buys on podcasts" },
  ] as LineItem[],
  costTotal: "$345,200",
  revenueTotal: "$246,400",
  gap: "-$98,800",
  read:
    "Year one loses about a hundred grand. That is the price of a year of content, a lease, and a paying customer base in a market Strike cannot reach with a podcast. The box is where it turns: at $0.72 a foot, 40,000 sq ft of the Macy's space costs $28,650 a year, and twenty-four benches at the same math clear the gap twice over. Buying the building instead of leasing the floor changes the arithmetic again: $21.5 million, all cash, and the rent question stops being a question.",
};

export type Lesson = {
  n: string;
  title: string;
  body: string;
  rule: string;
  source: SourceId[];
};

export const lessons: Lesson[] = [
  {
    n: "01",
    title: "Brand heat fills opening night, not a lease.",
    body: "Barstool licensed four bars. Three shut in 2026, including Philadelphia in December. The brand sold the first weekend; it could not sell a Tuesday.",
    rule: "Every unit must make money on a Tuesday: repairs, tailoring, food, resale.",
    source: ["barstool_bars"],
  },
  {
    n: "02",
    title: "The durable version is a media company with a room attached.",
    body: "PubKey runs a 12,000 sq ft bar in DC with a stage and studios and takes dollars or bitcoin. Bitcoin Park in Nashville subleased offices to bitcoin companies and kept most of the floor free. Both are useful first and branded second.",
    rule: "The room is the product. Retail pays the rent. Nobody is here for a brochure.",
    source: ["pubkey", "bitcoin_park"],
  },
  {
    n: "03",
    title: "A content factory works when every square foot is a set.",
    body: "Barstool's Chicago build is 40,000 sq ft: a dozen podcast studios, three broadcast rooms, a kitchen, a court, and a broom closet that reads on camera. The design brief was the camera, not the desk.",
    rule: "Design for the camera first, then for the shopper. Lights in the ceiling, not on stands.",
    source: ["barstool_hq"],
  },
  {
    n: "04",
    title: "Onboarding is not retail.",
    body: "Solana Spaces drew roughly 60,000 visitors and 16,000 tutorials in six months across two stores and closed both in seven. Cash App's Miami pop-up got 263 net-new bitcoin users in a week and left nothing behind.",
    rule: "No 'learn about bitcoin' desk. The bitcoin is in the till, not on a poster.",
    source: ["solana_spaces", "cashapp"],
  },
];

export type Month = {
  code: string;
  window: string;
  title: string;
  gate: string;
  metric: string;
};

export const months: Month[] = [
  {
    code: "G0",
    window: "45 days",
    title: "The note",
    gate: "Kohan produces the loan balance, or the offer goes to the lender instead. No balance, no term sheet, and no diligence spend on a building I cannot price.",
    metric: "One number: dollars outstanding on the mortgage.",
  },
  {
    code: "G1",
    window: "30 days",
    title: "A number on paper",
    gate: "The landlord signs a term sheet for 3,200 sq ft with an option on the box, or says no in writing. Either answer is a result.",
    metric: "One signature, or one refusal, inside a month.",
  },
  {
    code: "G2",
    window: "90 days",
    title: "Two benches and a till",
    gate: "Gantry and Palio open, the Strike terminal rings, and the first four episodes are cut. Test: can a stranger pay in sats without being taught?",
    metric: "100 Strike transactions in a week; 10 clips past 10,000 views.",
  },
  {
    code: "G3",
    window: "12 months",
    title: "The box",
    gate: "The pilot pays 60% of its own cost and Strike can attribute funded accounts to the floor. If both hold, take the 40,000 sq ft in March.",
    metric: "500 direct-deposit accounts opened at the till; 24 benches committed.",
  },
];

export const ask = {
  label: "The ask",
  heading: "Not a sponsorship. A site.",
  items: [
    {
      key: "A",
      title: "Twenty minutes and the file",
      body: "I bring the acquisition model, the eight tenants, and a lease term sheet. You bring the objection I have not thought of.",
    },
    {
      key: "B",
      title: "$150,000 for twelve months",
      body: "From the marketing line, not the product line: the terminal, the integration, and a day of Jack's time for the first episode. The rest of the pilot is funded by rent and margin.",
    },
    {
      key: "C",
      title: "First right on the box",
      body: "If the gates hold, Strike gets the naming on 40,000 sq ft in March 2027: Strike Hall, Southern Park. If they do not, you spent a marketing quarter and kept the film.",
    },
    {
      key: "D",
      title: "The building, at their number",
      body: "If the pilot holds, the offer is $21,500,000 all cash for the buildings and land — $2.6 million under what Kohan paid, because the anchor is leaving and the tax is unpaid. Strike can take the site and I keep the operating risk, or you take the floor and leave me the paper. Either way the price is set before we meet.",
    },
  ],
  contact: "Reply in the thread this link arrived in, or open an issue on",
};

export const unverified = [
  "Whether Macy's actually vacates in March 2027 or renews again, as it already has once.",
  "The balance on the mortgage Kohan used to buy the building. It decides whether $21.5 million clears the debt or needs a lender's consent, and it is the one number the whole offer hangs on.",
  "Whether Kohan will sell at any price. They are traders, but a trader with a loan can also refinance and wait for a better year.",
  "The rent roll for the 346,528 sq ft of shop space, so the real spread on a sublease is unknown.",
  "Whether the Cafaro reciprocal easement, or Cafaro's own plans for the Dillard's box, blocks a maker floor on that side of the mall.",
  "Foot traffic. Nobody publishes it, and the landlord's own 95% claim does not reconcile with the broker listing.",
  "Whether Meta's IRL ships on its April 2027 date, or at all. It is a pre-order page for an app its own terms call testing, and the plan does not depend on it existing.",
];

export const footer = {
  note: "Built with TypeScript, React and hand-written CSS. Every figure is tagged: sourced to a public record, quoted from an offering file or listing, or assumed by me. The till receipt is synthetic. The file behind this page is my own diligence, and it says the mall is fairly priced, not cheap — which is why the return has to come from operations.",
  source: "jobs" as SourceId,
};
