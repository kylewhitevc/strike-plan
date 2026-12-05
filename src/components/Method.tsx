import { mechanisms } from "../content/plan";

export function Method() {
  return (
    <section className="section" id="method">
      <div className="section-head reveal">
        <span className="label">
          <span className="label-n">07</span> How I work
        </span>
        <h2>Four mechanisms, already running.</h2>
        <p className="dek">
          These are not values on a slide. Each one is a small machine I built and shipped in my own
          work, because a rule that is not executable is a preference.
        </p>
      </div>

      <div className="method-grid">
        {mechanisms.map((mechanism) => (
          <article className="method reveal" key={mechanism.n}>
            <div className="method-top">
              <span className="mono signal">{mechanism.n}</span>
              <h3>{mechanism.title}</h3>
            </div>
            <p className="method-rule">{mechanism.rule}</p>
            <p className="method-here">{mechanism.here}</p>
            <span className="method-from mono">from · {mechanism.from}</span>
          </article>
        ))}
      </div>
    </section>
  );
}
