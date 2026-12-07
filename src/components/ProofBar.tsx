import { acquisition, economics, figures, irl, tenets, theFile, unverified } from "../content/plan";

/** Counted from the data, never written by hand. */
export function ProofBar() {
  const tagged = [
    ...figures,
    ...theFile.rows,
    ...acquisition.ladder,
    ...acquisition.build,
    ...economics.costs,
    ...economics.revenue,
    ...irl.facts,
    ...irl.surfaces,
    ...tenets.items,
  ];
  const count = (tag: string) => tagged.filter((row) => row.tag === tag).length;

  return (
    <div className="proof-bar">
      <span className="ok">
        sourced <b>{count("sourced")}</b>
      </span>
      <span className="sep" aria-hidden="true">
        /
      </span>
      <span>
        quoted <b>{count("quoted")}</b>
      </span>
      <span className="sep" aria-hidden="true">
        /
      </span>
      <span className="warn">
        assumed <b>{count("assumed")}</b>
      </span>
      <span className="sep" aria-hidden="true">
        /
      </span>
      <span>
        unverified <b>{unverified.length}</b>
      </span>
      <span className="bar-note">counted at render · every number on this page carries one of these</span>
    </div>
  );
}
