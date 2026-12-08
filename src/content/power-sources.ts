/**
 * The code and the market: storage, the class lives, and the capacity price.
 *
 * Kept apart from the rest of the source list so no single file has to carry
 * every citation at once. sources.ts spreads this into the same object, so
 * SourceId still covers every key and the appendix still reads in one table.
 */

export const powerSources = {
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
  irc168: {
    label: "26 U.S.C. §168 — accelerated cost recovery system",
    url: "https://uscode.house.gov/us/usc/119-120/t26/s168",
    date: "2026-10-15",
    note: "Class lives of 5, 7, 15 and 39 years; 100% special allowance for property acquired after 19 January 2025",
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
} as const;
