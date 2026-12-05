import { gaps, sources, stats, timeline } from "../content/plan";

/**
 * Counted, never written by hand: every external claim here is an entry in the
 * timeline or the stats row, and the unsourced count is whatever is left over.
 */
export function ProofBar() {
  const external = [...timeline, ...stats];
  const cited = external.filter((entry) => entry.source.length > 0).length;
  const unsourced = external.length - cited;
  const hypotheses = gaps.filter((gap) => gap.status === "hypothesis").length;

  return (
    <div className="proof-bar">
      <span>
        sources <b>{Object.keys(sources).length}</b>
      </span>
      <span className="sep" aria-hidden="true">
        /
      </span>
      <span>
        external claims <b>{external.length}</b>
      </span>
      <span className="sep" aria-hidden="true">
        /
      </span>
      <span>
        cited <b>{cited}</b>
      </span>
      <span className="sep" aria-hidden="true">
        /
      </span>
      <span>
        hypotheses <b>{hypotheses}</b>
      </span>
      <span className="sep" aria-hidden="true">
        /
      </span>
      <span className={unsourced === 0 ? "ok" : "bad"}>
        unsourced <b>{unsourced}</b>
      </span>
      <span className="bar-note">counted at render, from the same file the page reads</span>
    </div>
  );
}
