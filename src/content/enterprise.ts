/**
 * The enterprise: three leases, the dirt, and one asset that pays for itself.
 *
 * The rent roll says 95% full. The file says three leases are 61% of the
 * rentable area for 24% of the income and all three roll inside five years, so
 * the thing being bought is a rollover schedule with a power plant attached.
 * Every line below is either the reported file, a quoted price, a statute, or
 * an assumption of mine, and the tag says which.
 */

import type { SourceId, Tag } from "./sources";

export type EntFigure = {
  value: string;
  label: string;
  tag: Tag;
  source: SourceId[];
};

export type AnchorRow = {
  key: string;
  tenant: string;
  perFoot: string;
  terms: string;
  rent: string;
  share: string;
  note: string;
  tag: Tag;
  source: SourceId[];
};

export type LedgerLine = {
  line: string;
  amount: string;
  note: string;
  tag: Tag;
  source: SourceId[];
};

export type CaseRow = {
  n: string;
  title: string;
  body: string;
  dscr: string;
  coc: string;
  tag: Tag;
  source: SourceId[];
};

export const enterprise = {
  label: "The enterprise",
  heading: "Three tenants, the dirt, and a battery.",
  dek: "The rent roll says 95% full. The file says three leases are 61% of the rentable area for 24% of the income, and all three expire inside five years, so what is for sale is not an occupancy story. It is a rollover schedule with a power plant attached. Underwrite it at 80% occupancy, 90% collections and 80% loan-to-value and the building still covers its debt 1.8 times, because the basis is low enough that the anchors can leave and the store still pays. Then the code takes a turn: a study moves 22.5% of the building out of thirty-nine years, and 168(k) writes that off in the year the deed records.",
  figures: [
    {
      value: "61.1%",
      label: "of the rentable area is three leases",
      tag: "quoted" as Tag,
      source: ["loopnet"] as SourceId[],
    },
    {
      value: "24.0%",
      label: "of the income comes from those same three",
      tag: "quoted" as Tag,
      source: ["loopnet", "bjd_sale"] as SourceId[],
    },
    {
      value: "7.2%",
      label: "of the price comes back as federal tax in year one, from the building alone",
      tag: "assumed" as Tag,
      source: ["irc168", "irs946"] as SourceId[],
    },
    {
      value: "61.5%",
      label: "of the battery's cost comes back as federal tax in year one",
      tag: "assumed" as Tag,
      source: ["irc48", "irs946"] as SourceId[],
    },
  ] as EntFigure[],
  anchors: [
    {
      key: "01",
      tenant: "JCPenney",
      perFoot: "$0.76",
      terms: "261,996 sq ft · expires January 2031",
      rent: "$200,000",
      share: "32.9% of the area, 5.6% of the income",
      note: "Twenty-seven percent of the building for the rent of a house. The lease to re-cut, not the lease to lose: a renegotiation that gets to $4 a foot adds $844,000 a year without one new customer.",
      tag: "quoted" as Tag,
      source: ["loopnet"] as SourceId[],
    },
    {
      key: "02",
      tenant: "Cinemark",
      perFoot: "$14.00",
      terms: "37,500 sq ft · expires June 2031",
      rent: "$525,000",
      share: "4.7% of the area, 14.7% of the income",
      note: "The only anchor paying market rent, and the only one whose building cannot become anything else. Four percent of the floor carries fifteen percent of the money. Protect this lease before touching anything in the file.",
      tag: "quoted" as Tag,
      source: ["loopnet"] as SourceId[],
    },
    {
      key: "03",
      tenant: "Macy's",
      perFoot: "$0.72",
      terms: "186,703 sq ft · expires March 2027",
      rent: "$133,728",
      share: "23.5% of the area, 3.7% of the income",
      note: "The box, and the reason the file exists. It pays $0.72 a foot until March, then the plan buys it back for $1,800,000 and rents the same floor at $12. Losing this tenant adds income here, which is not a sentence you can write about any other anchor in America.",
      tag: "quoted" as Tag,
      source: ["loopnet"] as SourceId[],
    },
  ] as AnchorRow[],
  usesTotal: "$30,697,474",
  uses: [
    {
      line: "The building",
      amount: "$21,500,000",
      note: "The offer, all cash, under the $24.1M basis",
      tag: "assumed" as Tag,
      source: ["auditor"] as SourceId[],
    },
    {
      line: "Tax and deferred capex",
      amount: "$4,314,974",
      note: "$338,839 of arrears plus $3,976,135 of roof, lot and systems",
      tag: "sourced" as Tag,
      source: ["wfmj_tax"] as SourceId[],
    },
    {
      line: "The box and the closing",
      amount: "$2,402,500",
      note: "$1,800,000 to build the hall, $602,500 to close",
      tag: "assumed" as Tag,
      source: [] as SourceId[],
    },
    {
      line: "The battery",
      amount: "$2,480,000",
      note: "2 MW / 7.8 MWh installed, on the existing service",
      tag: "quoted" as Tag,
      source: ["megapack"] as SourceId[],
    },
  ] as LedgerLine[],
  fundingTotal: "14.6%",
  funding: [
    {
      line: "Senior debt",
      amount: "$15,050,000",
      note: "70% of price, 7.5%, 25-year amortisation",
      tag: "assumed" as Tag,
      source: [] as SourceId[],
    },
    {
      line: "Equity",
      amount: "$15,647,474",
      note: "The rest. No mezz, no preferred, no partner to ask",
      tag: "assumed" as Tag,
      source: [] as SourceId[],
    },
    {
      line: "Debt service",
      amount: "$1,334,618",
      note: "A year, covered 2.58 times by NOI alone",
      tag: "assumed" as Tag,
      source: [] as SourceId[],
    },
    {
      line: "NOI, box dark",
      amount: "$3,446,349",
      note: "The reported figure less Macy's rent",
      tag: "quoted" as Tag,
      source: ["bjd_sale"] as SourceId[],
    },
    {
      line: "Cash on cash",
      amount: "14.6%",
      note: "$2,288,283 after debt service, battery included",
      tag: "assumed" as Tag,
      source: [] as SourceId[],
    },
  ] as LedgerLine[],
  batteryCostTotal: "$956,040",
  batteryCost: [
    {
      line: "Installed cost",
      amount: "$2,480,000",
      note: "Two 4-hour units at $991,910, plus 25% to install",
      tag: "quoted" as Tag,
      source: ["megapack"] as SourceId[],
    },
    {
      line: "Investment credit",
      amount: "−$744,000",
      note: "30% of cost: storage is energy property, not a building",
      tag: "sourced" as Tag,
      source: ["irc48"] as SourceId[],
    },
    {
      line: "Depreciation",
      amount: "−$779,960",
      note: "100% of the $2,108,000 basis at 37%, year one",
      tag: "sourced" as Tag,
      source: ["irs946"] as SourceId[],
    },
    {
      line: "Net cost",
      amount: "$956,040",
      note: "What the asset actually costs the buyer",
      tag: "assumed" as Tag,
      source: [] as SourceId[],
    },
  ] as LedgerLine[],
  batteryEarnTotal: "$176,552",
  batteryEarn: [
    {
      line: "Capacity",
      amount: "$154,212",
      note: "1.3 MW accredited at $325 a megawatt-day",
      tag: "sourced" as Tag,
      source: ["pjm"] as SourceId[],
    },
    {
      line: "Demand shaved",
      amount: "$43,200",
      note: "300 kW off the landlord's own meter at $12",
      tag: "assumed" as Tag,
      source: [] as SourceId[],
    },
    {
      line: "Charging and service",
      amount: "−$20,860",
      note: "Energy to cycle it, plus $8,830 a unit a year",
      tag: "quoted" as Tag,
      source: ["megapack"] as SourceId[],
    },
    {
      line: "Net a year",
      amount: "$176,552",
      note: "5.4 years on the net cost. At $100/MW-day it is $69,790, and demand alone covers the service",
      tag: "assumed" as Tag,
      source: [] as SourceId[],
    },
  ] as LedgerLine[],
  cases: [
    {
      n: "01",
      title: "The base case",
      body: "70% loan-to-value, the box dark from April, the battery selling capacity at the auction cap. Nothing heroic: the reported NOI less one tenant's rent, and a battery the code already paid for.",
      dscr: "2.58×",
      coc: "14.6%",
      tag: "assumed" as Tag,
      source: [] as SourceId[],
    },
    {
      n: "02",
      title: "The 80/90 test",
      body: "80% loan-to-value, 80% occupancy, 90% collections, the battery at a normal capacity price instead of a market at its cap. Every assumption moves the wrong way at once, and the building still pays.",
      dscr: "1.83×",
      coc: "9.9%",
      tag: "assumed" as Tag,
      source: [] as SourceId[],
    },
  ] as CaseRow[],
  read: "Two dates carry the enterprise. March 2027, when the box goes dark and the store stops paying $133,728 for space it is about to own. January 2031, when JCPenney and Cinemark can re-cut or leave, and 61% of the floor is on the table at once. Between those dates the job is not filling the mall, it is getting 346,528 square feet of shop space to a rent roll it has never had, because the shop space is 76% of the income and the three anchors are the risk. That is the trade: buy the anchors' risk at a discount, and finance the work with the one asset on the property that the tax code pays for. Base Power is the proof the structure scales — it owns the batteries, puts them in front of the meter, and sells the capacity to the utility, 40 MW to Austin Energy for about $4 million a year while the customer's bill never moves. The mall does not need two thousand rooftops. It needs two megawatts on the same service that already lights the floor.",
  punch: "A mall bought at 14.9% on a rent roll nobody believes is a bond with a parking problem. The anchors are the risk, the shop space is the upside, and the code pays for both: a study and an engineer's week pulls $1,542,556 out of the building in the first year, more than a $2.48 million battery returns, for no new capital, because the deduction was already in the price. Then the battery does the thing the building cannot, and pays for itself a second time: 61 cents of the first dollar back, then capacity, demand and a service the building already paid for. That is what makes the enterprise robust. Not a better forecast, a cheaper asset and a tax code that hands you half of it back.",
};
