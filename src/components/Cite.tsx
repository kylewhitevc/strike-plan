import { sources, type SourceId, type Tag } from "../content/plan";

const SHORT: Record<SourceId, string> = {
  auditor: "auditor",
  bjd_sale: "bjd",
  wfmj_tax: "wfmj",
  bjd_gm: "bjd",
  loopnet: "loopnet",
  wfmj_dillards: "wfmj",
  commons: "commons",
  census_boardman: "census",
  census_youngstown: "census",
  hud: "hud",
  indy: "autoweek",
  strike_metrics: "strike",
  strike_store: "store",
  jobs: "jobs",
  barstool_hq: "bisnow",
  barstool_bars: "inquirer",
  barstool_model: "fos",
  pubkey: "washingtonian",
  bitcoin_park: "scene",
  solana_spaces: "coindesk",
  cashapp: "nve",
  wkbn: "wkbn",
  cafaro: "cafaro",
  cafaro_props: "cafaro",
  eastwood: "eastwood",
  tribtoday: "trib",
  irl_app: "appstore",
  irl_verge: "verge",
  irl_tc: "techcrunch",
  bolts: "bolts",
  nips: "nips",
  loneliness: "hhs",
  eia_ohio: "eia",
  hashprice: "hashindex",
  base_austin: "austin",
  megapack: "tesla",
  irc48: "irc",
  irc168: "168",
  irs946: "irs",
  pjm: "pjm",
};

/** A source chip. Public record, offering file, or broker listing. */
export function Cite({ ids }: { ids: SourceId[] }) {
  return (
    <span className="cite">
      {ids.map((id) => (
        <a
          key={id}
          className="chip"
          href={sources[id].url}
          target="_blank"
          rel="noreferrer"
          title={`${sources[id].label} (${sources[id].date})`}
        >
          {SHORT[id]}
          <span aria-hidden="true"> ↗</span>
        </a>
      ))}
    </span>
  );
}

/** sourced / quoted / assumed. The tag is the honesty device. */
export function TagChip({ tag }: { tag: Tag }) {
  return <span className={`tag tag-${tag}`}>{tag}</span>;
}
