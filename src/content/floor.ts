/** The idea, the lease plan and the shows shot on it. */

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
