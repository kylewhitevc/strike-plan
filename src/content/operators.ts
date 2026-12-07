/** Who signs what. */

import type { SourceId, Tag } from "./sources";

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
