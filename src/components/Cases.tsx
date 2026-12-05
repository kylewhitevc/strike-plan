import { Cite } from "./Cite";
import { build, gaps, needs, phases } from "../content/plan";

export function Gaps() {
  return (
    <section className="section" id="gap">
      <div className="section-head reveal">
        <span className="label">
          <span className="label-n">03</span> The gap
        </span>
        <h2>Three things that should already exist.</h2>
        <p className="dek">
          Each one is a claim about Strike's surface, not its balance sheet. Where I could not verify
          from outside, it says so and names the test that would settle it.
        </p>
      </div>

      <div className="gap-grid">
        {gaps.map((gap) => (
          <article className="gap reveal" key={gap.n}>
            <div className="gap-top">
              <span className="mono signal">{gap.n}</span>
              <span className={`pill ${gap.status}`}>{gap.statusLabel}</span>
            </div>
            <h3>{gap.title}</h3>
            <p>{gap.body}</p>
            <p className="gap-cost">
              <span className="mono muted">cost</span> {gap.cost}
            </p>
            <p className="gap-test">
              <span className="mono signal">test</span> {gap.test}
            </p>
            <Cite ids={gap.source} />
          </article>
        ))}
      </div>
    </section>
  );
}

export function Build() {
  return (
    <section className="section" id="build">
      <div className="section-head reveal">
        <span className="label">
          <span className="label-n">04</span> {build.label}
        </span>
        <h2>{build.heading}</h2>
        <p className="dek">{build.dek}</p>
      </div>

      <ol className="build-list">
        {build.items.map((item) => (
          <li className="build-item reveal" key={item.n}>
            <span className="build-n mono">{item.n}</span>
            <h3>{item.title}</h3>
            <p>{item.body}</p>
          </li>
        ))}
      </ol>

      <div className="non-goals reveal">
        <span className="mono muted">Non-goals</span>
        <ul>
          {build.nonGoals.map((goal) => (
            <li key={goal}>{goal}</li>
          ))}
        </ul>
      </div>
    </section>
  );
}

export function Phases() {
  return (
    <section className="section" id="days">
      <div className="section-head reveal">
        <span className="label">
          <span className="label-n">06</span> The ninety days
        </span>
        <h2>One gate per phase. Written to be judged.</h2>
        <p className="dek">
          A plan without a pass condition is a wish with a timeline. Each phase below fails loudly, on
          a sentence a person outside Strike could check.
        </p>
      </div>

      <div className="phase-grid">
        {phases.map((phase) => (
          <article className="phase reveal" key={phase.n}>
            <div className="phase-top">
              <span className="mono signal">{phase.n}</span>
              <span className="mono muted">{phase.window}</span>
            </div>
            <h3>{phase.title}</h3>
            <p className="phase-deliver">{phase.deliver}</p>
            <div className="gate">
              <span className="gate-label mono">gate</span>
              <p>{phase.gate}</p>
            </div>
            <p className="metric">
              <span className="mono muted">metric</span> {phase.metric}
            </p>
          </article>
        ))}
      </div>

      <div className="needs reveal">
        <div>
          <h3>{needs.heading}</h3>
          <p>{needs.body}</p>
        </div>
        <ul className="needs-list">
          {needs.items.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>
        <p className="needs-cost mono">{needs.cost}</p>
      </div>
    </section>
  );
}
