import { Cite, TagChip } from "./Cite";
import { power } from "../content/power";

export function Power() {
  return (
    <section className="section" id="power">
      <div className="section-head reveal">
        <span className="label">
          <span className="label-n">09</span> {power.label}
        </span>
        <h2>{power.heading}</h2>
        <p className="dek">{power.dek}</p>
      </div>

      <div className="figure-grid">
        {power.figures.map((figure) => (
          <div className="figure reveal" key={figure.label}>
            <span className="figure-value">{figure.value}</span>
            <span className="figure-label">{figure.label}</span>
            <div className="figure-foot">
              <TagChip tag={figure.tag} />
              {figure.source.length ? <Cite ids={figure.source} /> : null}
            </div>
          </div>
        ))}
      </div>

      <div className="show-list">
        {power.uses.map((use) => (
          <article className="show reveal" key={use.key}>
            <span className="show-n mono">{use.key}</span>
            <div className="show-main">
              <h3>{use.use}</h3>
              <span className="mono show-with">{use.perKwh} a kilowatt-hour</span>
            </div>
            <p className="show-format mono">{use.basis}</p>
            <p className="show-why">
              {use.needs}{" "}
              <TagChip tag={use.tag} />
              {use.source.length ? <Cite ids={use.source} /> : null}
            </p>
          </article>
        ))}
      </div>

      <div className="idea-grid irl-loop">
        {power.parts.map((part) => (
          <article className="idea-part reveal" key={part.n}>
            <span className="mono signal">{part.n}</span>
            <h3>{part.title}</h3>
            <p>{part.body}</p>
          </article>
        ))}
      </div>

      <p className="read reveal">{power.read}</p>
      <p className="punch reveal">{power.punch}</p>
    </section>
  );
}
