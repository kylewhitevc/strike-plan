/** The file, and the buy. */

import type { SourceId, Tag } from "./sources";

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
