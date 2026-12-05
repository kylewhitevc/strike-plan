import { Cite } from "./Cite";
import { stats, timeline, turn, sources } from "../content/plan";

export function StatsRow() {
  return (
    <div className="stats reveal">
      {stats.map((stat) => (
        <div className="stat" key={stat.label}>
          <span className="stat-value">{stat.value}</span>
          <span className="stat-label">{stat.label}</span>
          <Cite ids={stat.source} />
        </div>
      ))}
    </div>
  );
}

export function Evidence() {
  return (
    <>
      <section className="section" id="record">
        <div className="section-head reveal">
          <span className="label">
            <span className="label-n">01</span> The record
          </span>
          <h2>Seven years, in order.</h2>
          <p className="dek">
            Not a narrative. A list, with a source on every line, so the parts I am guessing at later
            can be told apart from the parts that happened.
          </p>
        </div>

        <ol className="timeline">
          {timeline.map((entry) => (
            <li className="tl-row reveal" key={`${entry.date}-${entry.event}`}>
              <span className="tl-date mono">{entry.date}</span>
              <div className="tl-body">
                <span className="tl-event">{entry.event}</span>
                <span className="tl-detail">{entry.detail}</span>
              </div>
              <Cite ids={entry.source} />
            </li>
          ))}
        </ol>
      </section>

      <section className="section turn" id="turn">
        <div className="section-head reveal">
          <span className="label">
            <span className="label-n">02</span> {turn.label}
          </span>
          <h2>{turn.heading}</h2>
        </div>

        <div className="turn-grid">
          <div className="turn-copy reveal">
            {turn.body.map((paragraph) => (
              <p key={paragraph.slice(0, 24)}>{paragraph}</p>
            ))}
          </div>
          <blockquote className="pull reveal">
            <p>“{turn.quote.text}”</p>
            <footer>
              <span>{turn.quote.who}</span>
              <span className="mono muted">
                {turn.quote.when} · <a href={sources[turn.quote.source].url} target="_blank" rel="noreferrer">source ↗</a>
              </span>
            </footer>
          </blockquote>
        </div>
      </section>
    </>
  );
}
