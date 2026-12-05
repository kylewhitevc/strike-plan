type Room = {
  code: string;
  label: string;
  x: number;
  y: number;
  w: number;
  h: number;
  kind?: "stage" | "till";
};

const rooms: Room[] = [
  { code: "U1", label: "REPAIR", x: 24, y: 24, w: 150, h: 198 },
  { code: "U2", label: "SETTING", x: 174, y: 24, w: 118, h: 198 },
  { code: "U3", label: "FITTING", x: 292, y: 24, w: 170, h: 198 },
  { code: "U4", label: "COUNTER", x: 462, y: 24, w: 110, h: 198 },
  { code: "U8", label: "THE CLAW", x: 572, y: 24, w: 164, h: 198 },
  { code: "U5", label: "GAME DAY", x: 24, y: 274, w: 140, h: 182 },
  { code: "U6", label: "REVIVAL", x: 164, y: 274, w: 120, h: 182 },
  { code: "U7", label: "DEALS", x: 284, y: 274, w: 110, h: 182 },
  { code: "THE ROOM", label: "40 SEATS", x: 394, y: 274, w: 210, h: 182, kind: "stage" },
  { code: "EDIT", label: "EDIT BAY", x: 604, y: 274, w: 132, h: 182 },
  { code: "TILL", label: "STRIKE", x: 348, y: 228, w: 64, h: 40, kind: "till" },
];

/** A lease plan, because that is the document this idea has to survive. */
export function Floor() {
  return (
    <figure className="plan-wrap reveal">
      <svg
        className="plan"
        viewBox="0 0 760 480"
        role="img"
        aria-label="Lease plan of a 3,200 square foot pilot: eight maker units around a central corridor, a forty-seat room, an edit bay and the Strike till in the middle."
      >
        <defs>
          <pattern id="hatch" width="6" height="6" patternTransform="rotate(45)" patternUnits="userSpaceOnUse">
            <line x1="0" y1="0" x2="0" y2="6" stroke="currentColor" strokeWidth="1" opacity="0.35" />
          </pattern>
        </defs>

        <rect className="plan-shell" x="12" y="12" width="736" height="456" />
        <rect className="plan-corridor" x="24" y="222" width="712" height="52" />

        {rooms.map((room) => (
          <g key={room.code} className={`plan-room plan-room--${room.kind ?? "unit"}`}>
            <rect
              x={room.x}
              y={room.y}
              width={room.w}
              height={room.h}
              className={room.kind === "stage" ? "plan-fill-hatch" : "plan-fill"}
            />
            <text className="plan-code" x={room.x + 10} y={room.y + 18}>
              {room.code}
            </text>
            <text className="plan-label" x={room.x + 10} y={room.y + 34}>
              {room.label}
            </text>
            {room.kind === "till" ? (
              <text className="plan-till" x={room.x + 10} y={room.y + 56}>
                ▸ every sale
              </text>
            ) : null}
          </g>
        ))}

        <line className="plan-door" x1="24" y1="238" x2="52" y2="238" />
        <line className="plan-door" x1="24" y1="258" x2="52" y2="258" />

        <g className="plan-north">
          <line x1="690" y1="420" x2="690" y2="392" />
          <polygon points="690,386 685,398 695,398" />
          <text x="690" y="412">N</text>
        </g>

        <text className="plan-note" x="24" y="456">
          3,200 SQ FT · NOT TO SCALE · DRAFT
        </text>
      </svg>

      <figcaption className="plan-legend mono">
        <span>
          <i className="key key-unit" /> unit
        </span>
        <span>
          <i className="key key-stage" /> the room
        </span>
        <span>
          <i className="key key-till" /> the till
        </span>
        <span className="plan-legend-note">drawn from the 3,200 sq ft pilot in the numbers section</span>
      </figcaption>
    </figure>
  );
}
