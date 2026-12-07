/** The electrical service, priced three ways. */

import type { SourceId, Tag } from "./sources";

export type PowerFigure = {
  value: string;
  label: string;
  tag: Tag;
  source: SourceId[];
};

export type PowerUse = {
  key: string;
  use: string;
  perKwh: string;
  basis: string;
  needs: string;
  tag: Tag;
  source: SourceId[];
};

export const power = {
  label: "The power",
  heading: "Macy's left the amps behind.",
  dek: "A mall is an electrical service with a parking lot attached, and Southern Park was wired for a full building. Macy's leaving in March does not hand the amps back. So price the kilowatt-hour three ways before pricing the box: 12.82 cents as retail load you pay for, 4.6 cents as hash at today's hashprice, and about $2.86 as GPU time. Hashing the grid loses money. Hashing the hour the grid cannot use is the only version of this that works, and the box Macy's vacates is the part that pays the most.",
  figures: [
    {
      value: "12.82¢",
      label: "what a commercial kilowatt-hour costs in Ohio",
      tag: "sourced" as Tag,
      source: ["eia_ohio"] as SourceId[],
    },
    {
      value: "$19.73",
      label: "what a petahash earns in a day, 6 December 2026",
      tag: "sourced" as Tag,
      source: ["hashprice"] as SourceId[],
    },
    {
      value: "4.6¢",
      label: "what that kilowatt-hour earns as hash, at 18 J/TH",
      tag: "assumed" as Tag,
      source: ["hashprice"] as SourceId[],
    },
    {
      value: "22×",
      label: "what it earns as GPU time at $2.00 an hour",
      tag: "assumed" as Tag,
      source: [] as SourceId[],
    },
  ] as PowerFigure[],
  uses: [
    {
      key: "01",
      use: "Retail load",
      perKwh: "−12.82¢",
      basis: "Ohio commercial rate, September 2026",
      needs: "The lights, the air, the escalators. A cost that grows per square foot when the building empties.",
      tag: "sourced" as Tag,
      source: ["eia_ohio"] as SourceId[],
    },
    {
      key: "02",
      use: "Hash",
      perKwh: "+4.6¢",
      basis: "$19.73/PH/day at 18 J/TH",
      needs: "Only pays behind the meter, on energy already bought, in an hour the grid cannot use. At retail it loses 82 dollars a megawatt-hour.",
      tag: "assumed" as Tag,
      source: ["hashprice"] as SourceId[],
    },
    {
      key: "03",
      use: "Inference",
      perKwh: "$2.86",
      basis: "A 700 W card at $2.00 an hour",
      needs: "Priced by the GPU-hour, not the kilowatt-hour. Needs fiber, cooling and a floor that can carry it.",
      tag: "assumed" as Tag,
      source: [] as SourceId[],
    },
  ] as PowerUse[],
  parts: [
    {
      n: "01",
      title: "The service that stayed",
      body: "Southern Park was wired for a full building, and an anchor going dark does not take the switchgear, the transformers or the service entrance with it. The cheapest interconnect in Mahoning County is the one that already exists: no queue, no new substation, no land to buy.",
    },
    {
      n: "02",
      title: "The roof and the lot",
      body: "The cheapest generation here is a canopy over the spaces nobody parks in on a Tuesday: behind the meter, no interconnection study, no transmission charge. Mining is what makes that canopy financeable, because a miner signs for every off-peak hour the mall cannot fill.",
    },
    {
      n: "03",
      title: "The box for the GPUs",
      body: "Macy's leaves a column-free floor with docks on two sides and a service that was sized for a department store. A GPU hall is a shell, power and cooling. The box is the shell, the service is the power, and a tenant paying by the hour does not care that it used to sell sweaters.",
    },
  ],
  read:
    "The order matters. A miner signs the interruptible contract for the added capacity, and that contract is what pays for the second feeder and the canopy. The hall then buys its own power at the contract rate instead of the retail one, and the spread is the margin on every hoodie sold upstairs. The compute tenant is the one that pays rent on the box. None of it is a subsidy and none of it needs a grant: the mining load is the credit support for the power deal, and the power deal is what makes a dead anchor worth more as a site than as a hole in the rent roll.",
  punch:
    "Everyone else looks at a dark anchor and sees vacancy. The ampacity is the asset: four cents as hash, thirteen as light, three dollars as inference, in a county where the alternative is a landlord who cannot pay the tax. That is why the power sits in this file and not in an appendix. The meter that lights the floor is the meter that pays for it.",
};
