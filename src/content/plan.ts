/**
 * The whole argument in one typed file.
 *
 * Rule: every number carries a tag. sourced = public record. quoted = from an
 * offering file, a broker listing or a vendor. assumed = mine, unproven. The
 * bottom bar counts them, so the page cannot flatter itself.
 */

export const meta = {
  title: "Macy's leaves in March",
  for: "Jack Mallers, CEO, Strike",
  from: "Kyle White",
  date: "December 2026",
  stack: "TypeScript · React · hand-written CSS",
  repo: "github.com/kylewhitevc",
};

export const sources = {
  auditor: {
    label: "Mahoning County Auditor — parcel 29-031-0-014.07-0",
    url: "https://auditor.mahoningcountyoh.gov/Parcel?Parcel=29-031-0-014.07-0",
    date: "2024-12-23",
    note: "Recorded transfer of the mall, $24,100,000",
  },
  bjd_sale: {
    label: "Business Journal Daily — mall sold for $24.1M",
    url: "https://businessjournaldaily.com/southern-park-mall-sold-for-24-1m/",
    date: "2024-12-30",
    note: "Sale price, seller and buyer",
  },
  wfmj_tax: {
    label: "WFMJ — mall owner falls back on property taxes",
    url: "https://www.wfmj.com/news/local-news/boardman/southern-park-mall-owner-falls-back-on-property-taxes/article_0651a498-86c1-4eb9-9e27-9d1943984193.html",
    date: "2026-03-23",
    note: "$338,838.73 owed, after a paid-up balance in December 2025",
  },
  bjd_gm: {
    label: "Business Journal Daily — general manager resigns",
    url: "https://businessjournaldaily.com/culture-of-chaos-southern-park-mall-general-manager-resigns/",
    date: "2025-11-20",
    note: "95% filled claim, ~2,600 employees, the 'culture of chaos'",
  },
  loopnet: {
    label: "LoopNet — Southern Park Mall leasing listing",
    url: "https://www.loopnet.com/Listing/7401-Market-St-Youngstown-OH/43317813",
    date: "2026-11-20",
    note: "962,787 sq ft GLA, $12.00/sq ft NNN, anchor sizes",
  },
  wfmj_dillards: {
    label: "WFMJ — plans for the former Dillard's building",
    url: "https://www.wfmj.com/story/52859474/are-their-plans-for-the-former-dillards-building-at-the-southern-park-mall",
    date: "2025-06-18",
    note: "Vacant since May 2019, owned by a Cafaro subsidiary",
  },
  commons: {
    label: "Southern Park Mall — DeBartolo Commons",
    url: "https://www.southernparkmall.com/debartolo-commons",
    date: "2021-10-23",
    note: "Four-acre event green on the former Sears site",
  },
  census_boardman: {
    label: "Census — Boardman township profile",
    url: "https://data.census.gov/profile/Boardman_township,_Mahoning_County,_Ohio?g=0600000US3909907468",
    date: "2026",
    note: "Median household income $66,619, poverty 13.5%",
  },
  census_youngstown: {
    label: "Census QuickFacts — Youngstown",
    url: "https://www.census.gov/quickfacts/youngstowncityohio",
    date: "2026",
    note: "Median household income $34,408, poverty 37.3%",
  },
  hud: {
    label: "HUD — Youngstown-Warren comprehensive housing market analysis",
    url: "https://www.huduser.gov/portal/sites/default/files/publications/pdf/YoungstownWarrenOH-CHMA-26.pdf",
    date: "2026-01",
    note: "425,500 in the metro, nonfarm payroll 168,300",
  },
  indy: {
    label: "Autoweek — the Bitcoin car at the 105th Indy 500",
    url: "https://www.autoweek.com/racing/indycar/a36418398/bitcoin-indy-500-racing-team",
    date: "2021-05-12",
    note: "The No. 21 car, and why it was not called the Strike car",
  },
  strike_metrics: {
    label: "Strike — 2024 metrics published",
    url: "https://x.com/Strike/status/1915446080512180502",
    date: "2025-04-24",
    note: ">$6B 2024 volume, 85% gross margin, ~75 people",
  },
  strike_store: {
    label: "Strike — the Strike Store is open",
    url: "https://strike.me/blog/the-strike-store-is-open",
    date: "2024-04-19",
    note: "Strike's only retail: one hat, one hoodie, one tee, online",
  },
  jobs: {
    label: "Strike — Software Engineer, Frontend",
    url: "https://job-boards.greenhouse.io/strike/jobs/4035929004",
    date: "2026",
    note: "TypeScript, ReactJS and CSS",
  },
  barstool_hq: {
    label: "Bisnow — inside Barstool's Chicago office",
    url: "https://www.bisnow.com/chicago/news/office/inside-the-zoo-barstool-sports-new-chicago-office-marries-work-and-play-123057",
    date: "2024-02-26",
    note: "~40,000 sq ft, ~$20M, a dozen podcast studios, every foot a set",
  },
  barstool_bars: {
    label: "Philadelphia Inquirer — the last Barstool bar closes",
    url: "https://www.inquirer.com/food/restaurants/barstool-sansom-street-closes-dave-portnoy-sports-bar-20261204.html",
    date: "2026-12-04",
    note: "Third of four licensed bars to shut this year",
  },
  barstool_model: {
    label: "Front Office Sports — how Barstool picks talent",
    url: "https://frontofficesports.com/article/dave-portnoy-new-book-barstool-talent-pipeline/",
    date: "2026-06-29",
    note: "Hire people, throw resources at them, no producer in the middle",
  },
  pubkey: {
    label: "Washingtonian — the bitcoin bar opening in DC",
    url: "https://washingtonian.com/2025/12/03/a-huge-bitcoin-bar-and-steakhouse-is-opening-in-dc",
    date: "2025-12-03",
    note: "12,000 sq ft, a stage, studios, tabs in dollars or bitcoin",
  },
  bitcoin_park: {
    label: "Nashville Scene — Bitcoin Park takes the FGL house",
    url: "https://www.nashvillescene.com/news/citylimits/nashville-bitcoin/article_7c6c7a74-225d-11ed-9b86-77561ca6d605.html",
    date: "2022-08-23",
    note: "Studios, a café, offices subleased to bitcoin companies",
  },
  solana_spaces: {
    label: "CoinDesk — Solana storefronts close",
    url: "https://www.coindesk.com/business/2023/02/22/solana-themed-storefronts-close-shop-ending-experiment-in-irl-blockchain-evangelism",
    date: "2023-02-22",
    note: "~60,000 visitors, 16,000 tutorials, two stores, seven months",
  },
  cashapp: {
    label: "NVE — Cash App Bitcoin Market case study",
    url: "https://experiencenve.com/work/cash-app-bitcoin-market",
    date: "2023-09-27",
    note: "263 net-new bitcoin users from a one-week pop-up",
  },
} as const;

export type SourceId = keyof typeof sources;
export type Tag = "sourced" | "quoted" | "assumed";

export type Figure = {
  value: string;
  label: string;
  tag: Tag;
  source: SourceId[];
};

export const figures: Figure[] = [
  {
    value: "186,703",
    label: "square feet in the Macy's box",
    tag: "quoted",
    source: ["loopnet"],
  },
  {
    value: "$0.72",
    label: "what Macy's pays per foot, per year",
    tag: "quoted",
    source: ["loopnet"],
  },
  {
    value: "14.9%",
    label: "yield on restated NOI at the basis",
    tag: "sourced",
    source: ["auditor", "bjd_sale"],
  },
  {
    value: "$338,838",
    label: "owed in property tax, March 2026",
    tag: "sourced",
    source: ["wfmj_tax"],
  },
];

export const theFile = {
  label: "The file",
  heading: "The cheapest 186,000 square feet in America.",
  dek: "I read the acquisition file before I wrote this. It says the mall is fairly priced, not cheap, and that the return has to come from operations. Agreed. So here is an operation.",
  rows: [
    {
      label: "Basis",
      value: "$24,100,000 for 795,227 rentable feet",
      note: "$30.31 a foot, recorded 23 December 2024",
      tag: "sourced" as Tag,
      source: ["auditor", "bjd_sale"] as SourceId[],
    },
    {
      label: "Income",
      value: "$3,580,077 NOI restated, to March 2026",
      note: "14.9% on the basis; $4,263,808 as reported",
      tag: "quoted" as Tag,
      source: ["bjd_sale"] as SourceId[],
    },
    {
      label: "Anchors",
      value: "JCPenney to 2031 · Macy's to March 2027 · Cinemark to 2031",
      note: "$200,000, $133,728 and $525,000 a year respectively",
      tag: "quoted" as Tag,
      source: ["loopnet"] as SourceId[],
    },
    {
      label: "Empty",
      value: "346,528 sq ft of shop space, no published rent roll",
      note: "last property-specific occupancy: 74.9%, December 2019",
      tag: "quoted" as Tag,
      source: ["loopnet"] as SourceId[],
    },
    {
      label: "Behind",
      value: "$338,838.73 in property tax, owed again in March 2026",
      note: "after a $1.06M wire cleared the arrears in December 2025",
      tag: "sourced" as Tag,
      source: ["wfmj_tax"] as SourceId[],
    },
    {
      label: "Blocked",
      value: "The former Dillard's, empty since 2019, is Cafaro's",
      note: "not the landlord's box, and reportedly hostile to three tenants already",
      tag: "sourced" as Tag,
      source: ["wfmj_dillards"] as SourceId[],
    },
  ],
  punch:
    "A landlord with a tax bill, an anchor leaving in fifteen months and no rent roll to defend will take a meeting about anything that pays rent and brings people through the door. That is the opening, and it is not a metaphor.",
};

export const idea = {
  label: "The idea",
  heading: "Strike Hall: a maker floor with a camera in front of it.",
  dek: "Not a store. Not a bar. Not an onboarding centre. A working floor where eight local businesses make and sell real things, one room where the shows get made, and one till where every sale settles on Strike.",
  parts: [
    {
      n: "01",
      title: "The floor",
      body: "Six benches and two counters, leased to businesses that already exist, that make things within thirty miles. Workwear, diamonds, tailoring, food, game-day, revived patents. They pay rent on day one. They are the content.",
    },
    {
      n: "02",
      title: "The room",
      body: "Forty seats, three cameras, one wall of shelving that doubles as a set. Four shows a week, all shot on the floor, all cut in the edit bay behind the till. No studio rental, no crew call, no green screen.",
    },
    {
      n: "03",
      title: "The till",
      body: "Strike at every bench. The price is in dollars and sats, the QR is on the bench, and the maker is paid the second the sale clears. One terminal, six merchants, a public weekly receipt.",
    },
  ],
};

export type Unit = {
  code: string;
  name: string;
  brand: string;
  sqft: string;
  makes: string;
  note: string;
};

export const units: Unit[] = [
  {
    code: "U1",
    name: "The repair bench",
    brand: "Gantry",
    sqft: "420 sq ft",
    makes: "Workwear and leather, built to be repaired, mended while you wait",
    note: "The Tuesday business: hems, resoles, rivets. Pays rent when nobody is filming.",
  },
  {
    code: "U2",
    name: "The setting bench",
    brand: "Luce",
    sqft: "260 sq ft",
    makes: "Lab-grown diamond rings and chains, made to order, set on site",
    note: "Highest ticket on the floor. Appointment retail, filmed from the counter.",
  },
  {
    code: "U3",
    name: "The fitting room",
    brand: "EREDO · Tenor",
    sqft: "480 sq ft",
    makes: "Italian-American menswear and tailoring, made to measure in three weeks",
    note: "Two brands, one fitting room, a shared cutter. Splits the cost, doubles the stock.",
  },
  {
    code: "U4",
    name: "The counter",
    brand: "Steel & Soil",
    sqft: "300 sq ft",
    makes: "Farm goods from the Mahoning Valley, thirty miles door to door",
    note: "Food is the traffic. Nobody comes for a jacket; everybody eats.",
  },
  {
    code: "U5",
    name: "Game day",
    brand: "Palio",
    sqft: "340 sq ft",
    makes: "Game-day apparel for Ohio and Pennsylvania fans, printed in the back",
    note: "Friday and Saturday only. The loudest forty feet in the building.",
  },
  {
    code: "U6",
    name: "The revival wall",
    brand: "Lazarus Labs",
    sqft: "220 sq ft",
    makes: "One dead patent a month, rebuilt and sold: the ratcheting belt, then the next",
    note: "A monthly drop with a story attached. The cheapest content on the floor.",
  },
  {
    code: "U7",
    name: "The deals rack",
    brand: "Mahoning Markdown",
    sqft: "180 sq ft",
    makes: "Outlet and closeout goods sourced within the county, priced in sats and dollars",
    note: "The treasure hunt. Turns a corridor into a reason to walk it.",
  },
  {
    code: "U8",
    name: "The claw",
    brand: "Crane",
    sqft: "200 sq ft",
    makes: "A remote claw rig in the window: play a pick, pay in sats, keep what you catch",
    note: "The thing kids drag parents toward. Also a live dataset demo for the robotics work.",
  },
];

export const shows = {
  label: "The shows",
  heading: "Four shows, shot where the work happens.",
  dek: "Barstool's whole advantage was that the camera sat next to the person, not in a studio across town. Here the camera is on the bench. Each show is a unit you can already walk up to.",
  items: [
    {
      n: "01",
      title: "Friday Night Palio",
      with: "Game day + the room",
      format: "Live, 40 seats, 60 minutes, picks and grievances about Ohio football",
      why: "Sports is the only thing a mall and a phone agree on. It is also the format Jack watches.",
    },
    {
      n: "02",
      title: "The Repair Bench",
      with: "Gantry",
      format: "20 minutes, one garment, one repair, no music",
      why: "The anti-fast-fashion show. It argues bitcoin's case without saying the word: keep the thing, fix the thing.",
    },
    {
      n: "03",
      title: "Field to Counter",
      with: "Steel & Soil",
      format: "Two cameras, farm then mall, one ingredient, one price",
      why: "Thirty miles of supply chain on camera. Nobody else in retail can shoot this.",
    },
    {
      n: "04",
      title: "Revival",
      with: "Lazarus Labs",
      format: "One dead patent a month, rebuilt on the bench, sold at the till",
      why: "A monthly drop with a plot. This is the show that compounds into a catalogue.",
    },
  ],
};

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
    "Year one loses about a hundred grand. That is the price of a year of content, a lease, and a paying customer base in a market Strike cannot reach with a podcast. The box is where it turns: at $0.72 a foot, 40,000 sq ft of the Macy's space costs $28,650 a year, and twenty-four benches at the same maths clear the gap twice over.",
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
  ],
  contact: "Reply in the thread this link arrived in, or open an issue on",
};

export const unverified = [
  "Whether Macy's actually vacates in March 2027 or renews again, as it already has once.",
  "The rent roll for the 346,528 sq ft of shop space, so the real spread on a sublease is unknown.",
  "Whether the Cafaro reciprocal easement blocks a maker floor near the Dillard's box.",
  "Foot traffic. Nobody publishes it, and the landlord's own 95% claim does not reconcile with the broker listing.",
];

export const footer = {
  note: "Built with TypeScript, React and hand-written CSS. Every figure is tagged: sourced to a public record, quoted from an offering file or listing, or assumed by me. The till receipt is synthetic. The file behind this page is my own diligence, and it says the mall is fairly priced, not cheap — which is why the return has to come from operations.",
  source: "jobs" as SourceId,
};
