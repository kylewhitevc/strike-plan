/**
 * Sources, the tag vocabulary, and the byline.
 *
 * Every number on the page points at one of these. sourced = public record,
 * quoted = offering file, broker listing or vendor, assumed = mine, unproven.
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
  irl_app: {
    label: "Meta — IRL: Discover local events (App Store)",
    url: "https://apps.apple.com/us/app/irl-discover-local-events/id6795373936",
    date: "2026-12-01",
    note: "Pre-order listing, expected 27 April 2027; Calendar, Map, Explore, Search",
  },
  irl_verge: {
    label: "The Verge — Meta is launching a new app to help you find local events",
    url: "https://www.theverge.com/tech/1048365/meta-irl-local-events-app",
    date: "2026-12-01",
    note: "iOS and Android; four tabs; filter by category or by free",
  },
  irl_tc: {
    label: "TechCrunch — Meta's next social app, IRL, is designed to get people offline",
    url: "https://techcrunch.com/2026/12/01/metas-next-social-app-irl-is-designed-to-get-people-offline",
    date: "2026-12-01",
    note: "Local events, friends' picks, users post their own; in testing",
  },
  bolts: {
    label: "Lightning Network Specifications — BOLTs",
    url: "https://github.com/lightning/bolts",
    date: "2026",
    note: "The open specification the till settles on",
  },
  nips: {
    label: "Nostr — NIPs, including NIP-5A (nsite)",
    url: "https://github.com/nostr-protocol/nips",
    date: "2026",
    note: "Open specs; NIP-5A is how this page is published",
  },
  eia_ohio: {
    label: "EIA — Electric Power Monthly, table 5.6.A, Ohio",
    url: "https://www.eia.gov/electricity/monthly/epm_table_grapher.php?t=table_5_06_a",
    date: "2026-11-24",
    note: "Ohio commercial 12.82¢/kWh, industrial 10.19¢, September 2026",
  },
  hashprice: {
    label: "Hashrate Index — bitcoin hashprice",
    url: "https://hashrateindex.com/hashprice",
    date: "2026-12-06",
    note: "$19.73 per PH/s per day, network 971 EH/s",
  },
  base_austin: {
    label: "Austin Energy — Base battery storage agreement overview",
    url: "https://services.austintexas.gov/edims/document.cfm?id=483258",
    date: "2026-10-12",
    note: "40 MW for about $4 million a year, front of the meter, ten years",
  },
  megapack: {
    label: "Tesla — Megapack design and pricing",
    url: "https://www.tesla.com/megapack/design",
    date: "2026-09",
    note: "4-hour unit about $992,000 in Texas, $8,830 a year maintenance, before installation",
  },
  irc48: {
    label: "26 U.S.C. §48 — energy credit",
    url: "https://uscode.house.gov/us/usc/119-124/t26/s48/",
    date: "2026-10-15",
    note: "Storage is energy property; 30% base rate with prevailing wage and apprenticeship",
  },
  irs946: {
    label: "IRS Publication 946 — how to depreciate property",
    url: "https://www.irs.gov/publications/p946",
    date: "2026-01",
    note: "100% special allowance for property acquired after 19 January 2025; storage is 5-year property",
  },
  pjm: {
    label: "PJM — 2028/2029 Base Residual Auction results",
    url: "https://www.pjm.com/-/media/DotCom/markets-ops/rpm/rpm-auction-info/2028-2029/2028-2029-bra-results-report.pdf",
    date: "2026-07-14",
    note: "RTO cleared at the $325.00 a megawatt-day cap",
  },
  loneliness: {
    label: "U.S. Surgeon General — Our Epidemic of Loneliness and Isolation",
    url: "https://www.hhs.gov/sites/default/files/surgeon-general-social-connection-advisory.pdf",
    date: "2023-05",
    note: "About one in two adults report loneliness; isolation and mortality",
  },
} as const;

export type SourceId = keyof typeof sources;
export type Tag = "sourced" | "quoted" | "assumed";
