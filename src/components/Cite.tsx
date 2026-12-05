import { sources, type SourceId } from "../content/plan";

const SHORT: Record<SourceId, string> = {
  about: "history",
  home: "strike.me",
  private: "private",
  business: "business",
  updates: "updates",
  docs: "docs",
  blog: "global",
  africa: "africa",
  bm: "bitcoin mag",
  jobs: "job posting",
};

/** A source chip. Every external claim on the page carries at least one. */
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
