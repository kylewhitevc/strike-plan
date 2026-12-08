/**
 * Cost segregation: the building, by recovery period.
 *
 * The battery gets the attention and the building gets the money back. A study
 * moves basis out of the class that takes thirty-nine years and into the three
 * that 168(k) reaches, and the deduction was already in the purchase price —
 * which is why this line is larger than the one the page has been quoting.
 *
 * Every figure is the enterprise model run at a 37% marginal rate, a February
 * deed and 20% land. The split is my assumption for a 1990s enclosed mall; a
 * study replaces it, and the study is the only thing here that has to be paid
 * for.
 */

import type { LedgerLine } from "./enterprise";
import type { SourceId, Tag } from "./sources";

export const costSeg = {
  total: "22.5%",
  rows: [
    {
      line: "Land",
      amount: "$4,300,000",
      note: "20% of the price, assessed separately by the county, and never depreciated",
      tag: "assumed" as Tag,
      source: ["auditor"] as SourceId[],
    },
    {
      line: "The shell",
      amount: "$17,200,000",
      note: "Thirty-nine years, straight line, mid-month convention from a February deed",
      tag: "sourced" as Tag,
      source: ["irc168"] as SourceId[],
    },
    {
      line: "5-year",
      amount: "$1,118,000",
      note: "Carpet, millwork, specialty lighting, signage, shop and kitchen fixtures",
      tag: "assumed" as Tag,
      source: ["irc168"] as SourceId[],
    },
    {
      line: "7-year",
      amount: "$172,000",
      note: "Furniture and office equipment: the line a study has to argue for",
      tag: "assumed" as Tag,
      source: ["irc168"] as SourceId[],
    },
    {
      line: "15-year",
      amount: "$2,580,000",
      note: "Paving, curbs, landscaping, site lighting, drainage: land improvements",
      tag: "assumed" as Tag,
      source: ["irc168"] as SourceId[],
    },
    {
      line: "Reclassified",
      amount: "$3,870,000",
      note: "22.5% of the building, out of 39 years and into one",
      tag: "sourced" as Tag,
      source: ["irs946"] as SourceId[],
    },
  ] as LedgerLine[],
  shieldTotal: "$3,066,516",
  shield: [
    {
      line: "The building",
      amount: "$1,542,556",
      note: "Bonus on the $3,870,000 plus the shell's first-year slice, at 37%",
      tag: "assumed" as Tag,
      source: ["irc168", "irs946"] as SourceId[],
    },
    {
      line: "The battery",
      amount: "$1,523,960",
      note: "$744,000 of credit plus $779,960 of deduction, on $2,480,000 spent",
      tag: "sourced" as Tag,
      source: ["irc48", "irs946"] as SourceId[],
    },
    {
      line: "Both",
      amount: "$3,066,516",
      note: "19.6% of the $15,647,474 equity check, back before the mall opens",
      tag: "assumed" as Tag,
      source: [] as SourceId[],
    },
    {
      line: "The building at 21%",
      amount: "$875,505",
      note: "The split is the lever and the bracket is not: same study, smaller rate",
      tag: "assumed" as Tag,
      source: [] as SourceId[],
    },
  ] as LedgerLine[],
  note: "The battery is not the biggest line in the return. The building is, and finding it costs a study. A study takes the parcel apart by recovery period instead of by floor plan: land at nothing, because land is never depreciated; the shell at thirty-nine years; and 22.5% of the building, $3,870,000, at five, seven and fifteen. Section 168(k) writes those three classes off whole in the year the deed records, so an engineer's week returns $1,542,556 at a 37% rate, the same year-one money as the battery, on an asset that was already in the price. Two things keep it honest. It needs income to absorb it, and the mall has $3.45 million of NOI with the box dark. And it is timing, not exemption: the personal property is recaptured as ordinary income on a sale and the real property at 25%, so the shield is worth having because the basis is this low, not because the code is generous. The $3,976,135 of deferred capex does it again, and better, because that money is spent rather than bought: the paving and lot lighting in that budget are fifteen-year land improvements.",
};
