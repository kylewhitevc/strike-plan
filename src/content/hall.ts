/** The IRL layer, and the three tenets. */

import type { SourceId, Tag } from "./sources";

export type IrlFact = {
  value: string;
  label: string;
  tag: Tag;
  source: SourceId[];
};

export type IrlSurface = {
  surface: string;
  need: string;
  have: string;
  tag: Tag;
  source: SourceId[];
};

export const irl = {
  label: "The IRL layer",
  heading: "Meta is building the calendar. Be the building on it.",
  dek: "Meta listed IRL in the App Store on 1 December 2026: a standalone app for local events, in testing, with an expected date of 27 April 2027. Calendar, map, explore, search, and an Interested button that tells your friends. The problem that app has is not demand — it is supply. An app built to get people out of the house needs places with something happening on a Tuesday. That is the half of the problem this building already has to solve, which is why the hall should be treated as IRL's inventory and not as a channel to advertise in.",
  facts: [
    {
      value: "Apr 27, 2027",
      label: "expected date on the App Store listing",
      tag: "quoted" as Tag,
      source: ["irl_app"] as SourceId[],
    },
    {
      value: "4 tabs",
      label: "Calendar, Map, Explore and Search",
      tag: "quoted" as Tag,
      source: ["irl_verge"] as SourceId[],
    },
    {
      value: "1 in 2",
      label: "US adults reporting loneliness, the thing it is aimed at",
      tag: "sourced" as Tag,
      source: ["loneliness"] as SourceId[],
    },
    {
      value: "Post",
      label: "users list their own events, so supply is the whole game",
      tag: "quoted" as Tag,
      source: ["irl_tc"] as SourceId[],
    },
  ] as IrlFact[],
  surfaces: [
    {
      surface: "Calendar",
      need: "Something on a specific night, including the empty ones.",
      have: "Twenty-four ticketed nights a year in the room, four shows a week on the floor, and eight businesses open at ten every morning whether or not anyone is filming.",
      tag: "assumed" as Tag,
      source: [] as SourceId[],
    },
    {
      surface: "Map",
      need: "A place with a door, an address, and hours people can trust.",
      have: "7401 Market Street, inside a 962,787 sq ft mall, with free parking, an anchor still trading and a landlord who needs the traffic.",
      tag: "quoted" as Tag,
      source: ["loopnet"] as SourceId[],
    },
    {
      surface: "Explore",
      need: "Something a friend will say yes to this week.",
      have: "A clip cut from the last night, shot where the night happened. The share is the ad, so the share costs nothing.",
      tag: "assumed" as Tag,
      source: [] as SourceId[],
    },
    {
      surface: "Interested",
      need: "The step between a tap and a body in the room.",
      have: "The interested list is the presale: a ticket in dollars or sats, no Ticketmaster fee, and the door is the till.",
      tag: "assumed" as Tag,
      source: [] as SourceId[],
    },
    {
      surface: "Tickets",
      need: "A checkout that does not eat the margin.",
      have: "One scan settles the ticket, the maker's share and the hall's cut, with no card interchange in the middle.",
      tag: "assumed" as Tag,
      source: [] as SourceId[],
    },
  ] as IrlSurface[],
  loop: [
    {
      n: "01",
      title: "IRL does the finding",
      body: "A calendar, a map and a friends list is a solved problem for Meta. It is not a solved problem for a venue in Boardman, and that is the half that is actually hard.",
    },
    {
      n: "02",
      title: "The hall does the having",
      body: "A schedule that does not go dark: four shows a week, twenty-four ticketed nights a year, eight businesses that open at ten. Every listing is an ad for a room that exists.",
    },
    {
      n: "03",
      title: "The till does the converting",
      body: "Nobody downloads an app to pay. They scan, the price is in dollars and sats, and they leave with a funded account they never sat through a tutorial to get.",
    },
  ],
  read:
    "Social adoption is the only adoption that holds. Someone who downloads Strike because a podcast told them to is already sold; someone who opens it because the person behind the counter asked them to, while a friend watches, is the one who stays. Every event on that calendar ends at a terminal — a ticket, a hoodie, a ring, a plate of food — and each one is a bitcoin transaction performed in front of a witness, for less than a podcast read costs, because the event was going to happen anyway.",
  punch:
    "Meta is spending a decade trying to get people out of the house. I am proposing the place they go. There is one thing an app like IRL cannot manufacture, and it is a room with something happening in it on a Tuesday night in Ohio. Build the room and the app sends the crowd. Build only the app and there is nothing to send them to.",
};

export type Tenet = {
  key: string;
  name: string;
  claim: string;
  body: string;
  proof: string;
  test: string;
  tag: Tag;
  source: SourceId[];
};

export const tenets = {
  label: "The three tenets",
  heading: "Bitcoin. Open source. Humanity.",
  dek: "A mall is a real estate trade, and that is the smallest thing in this file. Every decision above has to pass three tests, and they are the only three that matter if this is going to be more than a landlord with a camera. Here is what each one means in a building on Market Street.",
  items: [
    {
      key: "01",
      name: "Bitcoin",
      claim: "Adoption is a habit, not a download.",
      body: "Every bench quotes the price in dollars and sats, the maker is paid the second the sale clears, and there is no learn-about-bitcoin desk anywhere on the floor. The record on that desk is not encouraging: Solana Spaces drew roughly 60,000 visitors and 16,000 tutorials and closed both stores in seven months, and Cash App's Miami pop-up got 263 net-new bitcoin users in a week and left nothing standing behind it. A till converts where a tutorial does not. Someone who pays 91,286 sats for a hoodie has used bitcoin for the only thing that ever made it spread — buying something they wanted from a person they know.",
      proof: "263 net-new users in a one-week pop-up. The gate for this till is 500 direct-deposit accounts in year one.",
      test: "A stranger pays in sats without being taught, and the maker's balance moves before the bag is folded.",
      tag: "sourced" as Tag,
      source: ["cashapp", "solana_spaces"] as SourceId[],
    },
    {
      key: "02",
      name: "Open source",
      claim: "The rail is open, so the receipts are public.",
      body: "Nothing on this floor runs on a format the operator owns. Lightning is an open specification, and so is Nostr, the protocol this page is published on. The file behind it is a public repo in the language Strike hires for, and the hall's weekly sales, event calendar and clips go out under an open license. That is not generosity, it is the growth model: a failing mall in another county can copy the whole thing from a URL, so the ceiling on this idea stops being one building in Ohio.",
      proof: "This page has no server. NIP-5A stores each file as a content-addressed blob and a signed manifest points at them, and three gateways already serve the same site.",
      test: "An operator in another town can fork it on a Saturday. The only thing they cannot copy is the floor.",
      tag: "sourced" as Tag,
      source: ["bolts", "nips"] as SourceId[],
    },
    {
      key: "03",
      name: "Humanity",
      claim: "A town gets a place to be a town again.",
      body: "Boardman's median household income is $66,619. Youngstown's, next door, is $34,408, with 37.3% of the city below the poverty line. Those two places share a mall and almost never share a room. A maker floor is one: a contractor, a kid, a retired machinist and a farmer, buying from people whose names are on the door. The Surgeon General puts the mortality risk of isolation alongside smoking, with about one in two American adults reporting loneliness. Forty seats and a Tuesday schedule is a public health intervention that pays rent.",
      proof: "$34,408 median household income and 37.3% poverty in Youngstown, against $66,619 in Boardman next door.",
      test: "A nineteen-year-old has a reason to be on the floor on a Tuesday that costs less than $40.",
      tag: "sourced" as Tag,
      source: ["census_boardman", "census_youngstown", "loneliness"] as SourceId[],
    },
  ] as Tenet[],
  punch:
    "Bitcoin is how the money moves. Open source is how the model moves. Humanity is why it is worth moving. A building that fails any one of the three is a landlord with a camera, and at $21.5 million that is a bad trade.",
};
