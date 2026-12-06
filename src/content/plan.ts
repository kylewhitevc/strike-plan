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
  wkbn: {
    label: "WKBN — $24.1 million sale recorded for Southern Park Mall",
    url: "https://www.wkbn.com/news/local-news/boardman-news/24-1-million-sale-recorded-for-southern-park-mall/",
    date: "2024-12-30",
    note: "Buyer is a Kohan entity; Kohan owns 27 malls nationally",
  },
  cafaro: {
    label: "Cafaro Company — about the company",
    url: "https://www.cafarocompany.com/about",
    date: "2026",
    note: "75 years, 50+ properties, 30M sq ft developed across 14 states",
  },
  cafaro_props: {
    label: "Cafaro Company — property portfolio",
    url: "https://www.cafarocompany.com/wp-content/uploads/Cafaro_Properties.pdf",
    date: "2026-06-24",
    note: "Super-regional mall list by state; Niles, Ohio headquarters",
  },
  eastwood: {
    label: "Eastwood Mall — Cafaro Co. at 75: a vision realized",
    url: "https://www.eastwoodmall.com/press-releases/4586-Cafaro-Co-at-75-A-Vision-Realized",
    date: "2024-06-18",
    note: "Co-developed Southern Park in 1969; sold its 35% stake to DeBartolo",
  },
  tribtoday: {
    label: "Tribune Chronicle — Cafaro Co. buys Dillard's in Boardman",
    url: "https://www.tribtoday.com/news/local-news/2019/02/cafaro-co-buys-dillards-in-boardman",
    date: "2019-02-16",
    note: "$8.92M for the 180,000 sq ft box, closed the day Dillard's announced",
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

export type Rung = {
  key: string;
  label: string;
  amount: string;
  foot: string;
  cap: string;
  note: string;
  tag: Tag;
  source: SourceId[];
};

export type BuyCost = {
  line: string;
  amount: string;
  note: string;
  tag: Tag;
  source: SourceId[];
};

export const acquisition = {
  label: "The buy",
  heading: "They cannot pay the tax. You can buy the building.",
  dek: "Southern Park is not listed. That is not the same as unavailable. Kohan Retail bought it in December 2024 for a 14.9% yield, and eighteen months later the taxes were delinquent again, with an anchor giving notice. A trader holding that is not an operator holding a town — he is a seller holding out for a clean exit. So the option is not a favor asked of a landlord. It is an exit handed to someone who needs one, priced under what he paid, because the risk moves to me the day the deed records.",
  ladder: [
    {
      key: "open",
      label: "Open",
      amount: "$18,500,000",
      foot: "$23.26 a rentable foot",
      cap: "18.6% on NOI after Macy's",
      note: "$5.6 million under what Kohan paid, which is what the last two years cost them: the tax went delinquent, the general manager quit, Macy's gave notice. It is a trader's number for a building that has started to hurt.",
      tag: "assumed" as Tag,
      source: ["auditor", "bjd_sale"] as SourceId[],
    },
    {
      key: "sign",
      label: "Expected to sign",
      amount: "$21,500,000",
      foot: "$27.04 a rentable foot",
      cap: "16.0% on NOI after Macy's",
      note: "$2.6 million under their basis, and the highest number I will pay. It clears the tax, retires the purchase paper if the loan is where I think it is, and lets the seller book a loss he can set against gains elsewhere.",
      tag: "assumed" as Tag,
      source: ["auditor", "bjd_sale", "wkbn"] as SourceId[],
    },
    {
      key: "walk",
      label: "Walk away above",
      amount: "$23,000,000",
      foot: "$28.92 a rentable foot",
      cap: "15.0% on NOI after Macy's",
      note: "All in, that is $29.7 million for an 11.6% yield. Past it you are paying December 2024 money for a mall that has since lost its general manager and its Macy's, and the plan stops being a business.",
      tag: "assumed" as Tag,
      source: ["auditor", "loopnet"] as SourceId[],
    },
  ] as Rung[],
  buildNote:
    "A mall is bought at the table and paid for in the parking lot. These are the four things $21.5 million does not include.",
  build: [
    {
      line: "Property tax, three quarters behind",
      amount: "$338,839",
      note: "Paid at closing, so the lien is gone before anything transfers. Non-negotiable, and the reason the seller will talk.",
      tag: "sourced" as Tag,
      source: ["wfmj_tax"] as SourceId[],
    },
    {
      line: "Deferred capex, 795,227 sq ft at $5.00",
      amount: "$3,976,135",
      note: "Roof, HVAC, paving, dock doors. Nothing here has been replaced on a harvest schedule, and a maker floor cannot open over a leaking roof.",
      tag: "assumed" as Tag,
      source: ["loopnet"] as SourceId[],
    },
    {
      line: "The box, 40,000 sq ft at $45 a foot",
      amount: "$1,800,000",
      note: "Landlord work, not tenant work, at the same rate used for the pilot in the numbers section. Lights in the ceiling, because the camera is the design brief.",
      tag: "assumed" as Tag,
      source: ["loopnet"] as SourceId[],
    },
    {
      line: "Closing, title and transfer at 2.5%",
      amount: "$602,500",
      note: "Ohio transfer tax, title, survey, legal. Cheap relative to the rest, and the first thing a seller asks the buyer to eat.",
      tag: "assumed" as Tag,
      source: [] as SourceId[],
    },
  ] as BuyCost[],
  buildTotal: "$6,717,474",
  allIn: "$28,217,474",
  allInYield: "12.2%",
  buildBasis:
    "$3,446,349 is the restated $3,580,077 less Macy's $133,728 — the mall's income with the box dark. At $28.2 million all in that is a 12.2% yield before the box earns a dollar, and the box is the part with the plan.",
  terms: [
    {
      k: "01",
      t: "All cash, forty-five days, no financing contingency. Kohan's model is speed and yield; a bank in the middle makes it neither.",
    },
    {
      k: "02",
      t: "Arrears and costs to me, so the seller nets the full $21.5 million and the county is paid at the table.",
    },
    {
      k: "03",
      t: "If the mortgage is above $21.5 million, the offer converts to a discounted payoff with the lender. A bank holding Boardman paper will take par minus something over owning the mall.",
    },
    {
      k: "04",
      t: "$500,000 earnest, hard after ten days. No inspection outs, because the inspection is the price.",
    },
    {
      k: "05",
      t: "Second box, separate paper: the former Dillard's, 180,000 sq ft, empty since May 2019. Cafaro paid $8.92 million in 2019. Offer $6.0 million.",
    },
    {
      k: "06",
      t: "Under his basis on purpose. A trader who bought at the top, lost his general manager and watched the tax go delinquent wants a write-off he can set against gains elsewhere, not a premium he has to defend to a lender.",
    },
  ],
  punch:
    "I am not bidding against December 2024. Kohan paid $24.1 million for this mall before the tax went delinquent, before the general manager quit, before Macy's gave notice. A seller in that position does not need a premium; he needs a loss he can use and a buyer who closes in forty-five days without a bank in the middle. So the number is under his basis and it stays there. It clears the tax, and it is the price a trader can say yes to in a room where nobody asks him to defend last year's purchase. What I cannot see from the outside is the loan balance, and that is what the whole offer hangs on. Ask for it on the first call — and if it is above my number, go to the lender. A discounted payoff is cheaper than a bidding war and faster than a foreclosure.",
};

export type OperatorRole = {
  key: string;
  role: string;
  who: string;
  where: string;
  what: string;
  why: string;
  tag: Tag;
  source: SourceId[];
};

export const operators = {
  label: "The operators",
  heading: "Buy the asset. Hire the people who already run malls.",
  dek: "I can build a floor and shoot four shows. I cannot lease 962,787 square feet, and pretending otherwise is how a good idea becomes an empty building with good lighting. So this is three signatures: the property, the operator, the rail. Everyone at the table already does the job they would be hired to do.",
  roles: [
    {
      key: "01",
      role: "The seller",
      who: "Kohan Retail Investment Group",
      where: "27 malls · New York",
      what: "Bought Southern Park for $24.1 million in December 2024 through Southern Park Mall Realty Holding. Kohan buys malls to harvest rent, and other Kohan towns have reported the same pattern of falling behind on taxes and bills.",
      why: "They are traders, not operators. A trader with a delinquent tax bill and an anchor leaving is a seller whether or not there is a sign on the door.",
      tag: "sourced" as Tag,
      source: ["wkbn", "bjd_sale"] as SourceId[],
    },
    {
      key: "02",
      role: "The operator",
      who: "Cafaro Company",
      where: "Niles, Ohio · 50+ properties · 30M sq ft in 14 states",
      what: "Three generations, privately held, one of the largest privately held shopping-center owners in the country, and a specialist in exactly this size of market. Co-developed Southern Park in 1969 and sold its 35% to DeBartolo. Owns the dead Dillard's box next door and has said publicly it wants it used.",
      why: "Half an hour from the property, seventy-five years in middle-market malls, and the only party at the table who already owns a piece of the site. Property management and leasing go to them under a fee on collections.",
      tag: "sourced" as Tag,
      source: ["cafaro", "cafaro_props", "eastwood", "wfmj_dillards"] as SourceId[],
    },
    {
      key: "03",
      role: "The anchors",
      who: "JCPenney · Cinemark · Macy's",
      where: "261,996 · 37,500 · 186,703 sq ft",
      what: "$200,000, $525,000 and $133,728 a year respectively, JCPenney and Cinemark papered to 2031. A quarter of the mall's income is three tenants who have been there for decades.",
      why: "Nothing in this plan touches them. The floor goes into shop space and the box, which is where the vacancy already is.",
      tag: "quoted" as Tag,
      source: ["loopnet"] as SourceId[],
    },
    {
      key: "04",
      role: "The makers",
      who: "Eight units, already trading",
      where: "3,200 sq ft pilot · 40,000 sq ft of box",
      what: "Gantry, Luce, EREDO and Tenor, Steel & Soil, Palio, Lazarus Labs, Mahoning Markdown, Crane. All within thirty miles, all with a Tuesday business: repairs, setting, tailoring, food, resale.",
      why: "They are the tenants, the content and the reason the floor is not a stage set. They pay rent, which is the only kind of tenant that counts.",
      tag: "assumed" as Tag,
      source: [] as SourceId[],
    },
    {
      key: "05",
      role: "The studio",
      who: "In-house, behind the till",
      where: "Four shows a week · one edit bay",
      what: "Barstool's Chicago build is the design brief: 40,000 sq ft where every foot is a set, a dozen studios and no producer between the camera and the person. PubKey in DC is the operating precedent that did not close.",
      why: "The film is the only asset that compounds, so it does not get outsourced to an agency that bills by the day and leaves with the drive.",
      tag: "sourced" as Tag,
      source: ["barstool_hq", "pubkey"] as SourceId[],
    },
    {
      key: "06",
      role: "The rail",
      who: "Strike",
      where: "One terminal per bench · dollars or sats",
      what: "The price is quoted both ways, the maker is paid on scan, and the receipt is public. Strike's only retail today is one hat, one hoodie and one tee, sold online.",
      why: "962,787 square feet of merchant acquisition with a camera in front of it. That is the part a podcast cannot hand you.",
      tag: "sourced" as Tag,
      source: ["strike_store", "strike_metrics"] as SourceId[],
    },
  ] as OperatorRole[],
  notes: [
    {
      k: "01",
      t: "Operating agreement, not a joint venture. Cafaro runs management and leasing for a fee on collections and keeps the leasing commissions; the upside on the box stays with the owner. No partner to outvote on the thing that matters.",
    },
    {
      k: "02",
      t: "If Cafaro will not take the assignment, the fallback is one of the three national shops that take Class B mall work — JLL, CBRE, Spinoso. It costs a fee and a flight, and the price has to come down to pay for the distance.",
    },
    {
      k: "03",
      t: "The till is the only system that gets specified twice: once as a merchant terminal on the floor, once as the settlement rail for the mall's own rent. Strike prices both or neither.",
    },
    {
      k: "04",
      t: "One signature nobody expects: Cafaro selling the Dillard's box. Same call, same meeting, 180,000 dead square feet on the other side of the deal — and they have said out loud they want it used.",
    },
  ],
};

export const idea = {
  label: "The idea",
  heading: "Strike Hall: a maker floor with a camera in front of it.",
  dek: "Not a store. Not a bar. Not an onboarding center. A working floor where eight local businesses make and sell real things, one room where the shows get made, and one till where every sale settles on Strike.",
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
      why: "A monthly drop with a plot. This is the show that compounds into a catalog.",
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
];

export const footer = {
  note: "Built with TypeScript, React and hand-written CSS. Every figure is tagged: sourced to a public record, quoted from an offering file or listing, or assumed by me. The till receipt is synthetic. The file behind this page is my own diligence, and it says the mall is fairly priced, not cheap — which is why the return has to come from operations.",
  source: "jobs" as SourceId,
};
