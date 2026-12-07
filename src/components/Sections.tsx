import { Cite, TagChip } from "./Cite";
import { Floor } from "./Floor";
import {
  acquisition,
  ask,
  economics,
  figures,
  footer,
  idea,
  irl,
  lessons,
  meta,
  months,
  operators,
  shows,
  sources,
  tenets,
  theFile,
  units,
  unverified,
  type SourceId,
} from "../content/plan";

const ids = Object.keys(sources) as SourceId[];

export function TheFile() {
  return (
    <section className="section" id="file">
      <div className="section-head reveal">
        <span className="label">
          <span className="label-n">01</span> {theFile.label}
        </span>
        <h2>{theFile.heading}</h2>
        <p className="dek">{theFile.dek}</p>
      </div>

      <div className="figure-grid">
        {figures.map((figure) => (
          <div className="figure reveal" key={figure.label}>
            <span className="figure-value">{figure.value}</span>
            <span className="figure-label">{figure.label}</span>
            <div className="figure-foot">
              <TagChip tag={figure.tag} />
              <Cite ids={figure.source} />
            </div>
          </div>
        ))}
      </div>

      <dl className="file-rows">
        {theFile.rows.map((row) => (
          <div className="file-row reveal" key={row.label}>
            <dt className="mono">{row.label}</dt>
            <dd>
              <span className="file-value">{row.value}</span>
              <span className="file-note">{row.note}</span>
            </dd>
            <div className="file-meta">
              <TagChip tag={row.tag} />
              <Cite ids={row.source} />
            </div>
          </div>
        ))}
      </dl>

      <p className="punch reveal">{theFile.punch}</p>
    </section>
  );
}

export function TheBuy() {
  return (
    <section className="section" id="buy">
      <div className="section-head reveal">
        <span className="label">
          <span className="label-n">02</span> {acquisition.label}
        </span>
        <h2>{acquisition.heading}</h2>
        <p className="dek">{acquisition.dek}</p>
      </div>

      <div className="price-board">
        {acquisition.ladder.map((rung) => (
          <article className={`rung rung--${rung.key} reveal`} key={rung.key}>
            <span className="mono rung-label">{rung.label}</span>
            <span className="rung-amount">{rung.amount}</span>
            <span className="mono rung-meta">
              {rung.foot} · {rung.cap}
            </span>
            <p className="rung-note">{rung.note}</p>
            <div className="rung-foot">
              <TagChip tag={rung.tag} />
              <Cite ids={rung.source} />
            </div>
          </article>
        ))}
      </div>

      <div className="buy-split">
        <div className="buy-build reveal">
          <h3 className="buy-h">The price is not the cost.</h3>
          <p className="buy-sub">{acquisition.buildNote}</p>

          <ul className="build-list">
            {acquisition.build.map((row) => (
              <li key={row.line}>
                <span className="build-line">{row.line}</span>
                <span className="mono build-amount">{row.amount}</span>
                <TagChip tag={row.tag} />
                <span className="build-note">{row.note}</span>
              </li>
            ))}
          </ul>

          <dl className="build-total">
            <div>
              <dt>carried in</dt>
              <dd className="mono">{acquisition.buildTotal}</dd>
            </div>
            <div>
              <dt>all in</dt>
              <dd className="mono strong">{acquisition.allIn}</dd>
            </div>
            <div>
              <dt>yield</dt>
              <dd className="mono strong">{acquisition.allInYield}</dd>
            </div>
          </dl>

          <p className="build-basis">{acquisition.buildBasis}</p>
        </div>

        <aside className="buy-terms reveal">
          <span className="mono card-label">the terms</span>
          <ol>
            {acquisition.terms.map((term) => (
              <li key={term.k}>
                <span className="mono">{term.k}</span>
                <p>{term.t}</p>
              </li>
            ))}
          </ol>
        </aside>
      </div>

      <p className="punch reveal">{acquisition.punch}</p>
    </section>
  );
}

export function Operators() {
  return (
    <section className="section" id="operators">
      <div className="section-head reveal">
        <span className="label">
          <span className="label-n">03</span> {operators.label}
        </span>
        <h2>{operators.heading}</h2>
        <p className="dek">{operators.dek}</p>
      </div>

      <div className="op-list">
        {operators.roles.map((role) => (
          <article className="op reveal" key={role.key}>
            <span className="mono op-n">{role.key}</span>
            <div className="op-who">
              <span className="mono op-role">{role.role}</span>
              <h3>{role.who}</h3>
              <span className="mono op-where">{role.where}</span>
            </div>
            <p className="op-what">{role.what}</p>
            <p className="op-why">{role.why}</p>
            <div className="op-meta">
              <TagChip tag={role.tag} />
              {role.source.length ? <Cite ids={role.source} /> : null}
            </div>
          </article>
        ))}
      </div>

      <ul className="op-notes">
        {operators.notes.map((note) => (
          <li key={note.k}>
            <span className="mono">{note.k}</span>
            <p>{note.t}</p>
          </li>
        ))}
      </ul>
    </section>
  );
}

export function Idea() {
  return (
    <section className="section" id="idea">
      <div className="section-head reveal">
        <span className="label">
          <span className="label-n">04</span> {idea.label}
        </span>
        <h2>{idea.heading}</h2>
        <p className="dek">{idea.dek}</p>
      </div>

      <div className="idea-grid">
        {idea.parts.map((part) => (
          <article className="idea-part reveal" key={part.n}>
            <span className="mono signal">{part.n}</span>
            <h3>{part.title}</h3>
            <p>{part.body}</p>
          </article>
        ))}
      </div>
    </section>
  );
}

export function FloorSection() {
  return (
    <section className="section" id="floor">
      <div className="section-head reveal">
        <span className="label">
          <span className="label-n">05</span> The floor
        </span>
        <h2>Eight units, one corridor, forty seats.</h2>
        <p className="dek">
          3,200 square feet to start: six benches, two counters, a room with forty seats and an edit
          bay behind the till. Drawn as a lease plan because that is what it has to survive.
        </p>
      </div>

      <Floor />

      <div className="unit-grid">
        {units.map((unit) => (
          <article className="unit reveal" key={unit.code}>
            <div className="unit-top">
              <span className="mono unit-code">{unit.code}</span>
              <span className="mono unit-sqft">{unit.sqft}</span>
            </div>
            <h3>{unit.name}</h3>
            <span className="unit-brand mono">{unit.brand}</span>
            <p>{unit.makes}</p>
            <p className="unit-note">{unit.note}</p>
          </article>
        ))}
      </div>
    </section>
  );
}

export function Shows() {
  return (
    <section className="section" id="shows">
      <div className="section-head reveal">
        <span className="label">
          <span className="label-n">06</span> {shows.label}
        </span>
        <h2>{shows.heading}</h2>
        <p className="dek">{shows.dek}</p>
      </div>

      <ol className="show-list">
        {shows.items.map((show) => (
          <li className="show reveal" key={show.n}>
            <span className="show-n mono">{show.n}</span>
            <div className="show-main">
              <h3>{show.title}</h3>
              <span className="mono show-with">{show.with}</span>
            </div>
            <p className="show-format">{show.format}</p>
            <p className="show-why">{show.why}</p>
          </li>
        ))}
      </ol>
    </section>
  );
}

export function Irl() {
  return (
    <section className="section" id="irl">
      <div className="section-head reveal">
        <span className="label">
          <span className="label-n">07</span> {irl.label}
        </span>
        <h2>{irl.heading}</h2>
        <p className="dek">{irl.dek}</p>
      </div>

      <div className="figure-grid">
        {irl.facts.map((fact) => (
          <div className="figure reveal" key={fact.label}>
            <span className="figure-value">{fact.value}</span>
            <span className="figure-label">{fact.label}</span>
            <div className="figure-foot">
              <TagChip tag={fact.tag} />
              <Cite ids={fact.source} />
            </div>
          </div>
        ))}
      </div>

      <div className="irl-map">
        {irl.surfaces.map((row) => (
          <article className="irl-row reveal" key={row.surface}>
            <span className="mono irl-surface">{row.surface}</span>
            <p className="irl-need">
              <span className="irl-k mono">what IRL needs</span>
              {row.need}
            </p>
            <p className="irl-have">
              <span className="irl-k mono">what the hall has</span>
              {row.have}
            </p>
            <div className="irl-meta">
              <TagChip tag={row.tag} />
              {row.source.length ? <Cite ids={row.source} /> : null}
            </div>
          </article>
        ))}
      </div>

      <div className="idea-grid irl-loop">
        {irl.loop.map((step) => (
          <article className="idea-part reveal" key={step.n}>
            <span className="mono signal">{step.n}</span>
            <h3>{step.title}</h3>
            <p>{step.body}</p>
          </article>
        ))}
      </div>

      <p className="read reveal">{irl.read}</p>
      <p className="punch reveal">{irl.punch}</p>
    </section>
  );
}

export function Tenets() {
  return (
    <section className="section" id="tenets">
      <div className="section-head reveal">
        <span className="label">
          <span className="label-n">08</span> {tenets.label}
        </span>
        <h2>{tenets.heading}</h2>
        <p className="dek">{tenets.dek}</p>
      </div>

      <div className="tenet-grid">
        {tenets.items.map((item) => (
          <article className="tenet reveal" key={item.key}>
            <span className="mono tiny muted">{item.key}</span>
            <span className="tenet-name">{item.name}</span>
            <p className="tenet-claim">{item.claim}</p>
            <p className="tenet-body">{item.body}</p>
            <p className="tenet-proof">{item.proof}</p>
            <p className="tenet-test">
              <span className="mono">test</span>
              {item.test}
            </p>
            <div className="tenet-foot">
              <TagChip tag={item.tag} />
              <Cite ids={item.source} />
            </div>
          </article>
        ))}
      </div>

      <p className="punch reveal">{tenets.punch}</p>
    </section>
  );
}

export function Numbers() {
  return (
    <section className="section" id="numbers">
      <div className="section-head reveal">
        <span className="label">
          <span className="label-n">11</span> {economics.label}
        </span>
        <h2>{economics.heading}</h2>
        <p className="dek">{economics.dek}</p>
      </div>

      <div className="money-grid">
        <div className="money reveal">
          <h3>
            Year one, out <span className="mono money-total">{economics.costTotal}</span>
          </h3>
          <ul>
            {economics.costs.map((row) => (
              <li key={row.line}>
                <span className="money-line">{row.line}</span>
                <span className="money-amount mono">{row.amount}</span>
                <TagChip tag={row.tag} />
                <span className="money-note">{row.note}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="money reveal">
          <h3>
            Year one, in <span className="mono money-total">{economics.revenueTotal}</span>
          </h3>
          <ul>
            {economics.revenue.map((row) => (
              <li key={row.line}>
                <span className="money-line">{row.line}</span>
                <span className="money-amount mono">{row.amount}</span>
                <TagChip tag={row.tag} />
                <span className="money-note">{row.note}</span>
              </li>
            ))}
          </ul>
          <p className="money-gap">
            <span className="mono">gap</span> <b className="mono">{economics.gap}</b>
          </p>
        </div>
      </div>

      <p className="read reveal">{economics.read}</p>
    </section>
  );
}

export function Lessons() {
  return (
    <section className="section" id="lessons">
      <div className="section-head reveal">
        <span className="label">
          <span className="label-n">12</span> Why this one does not die
        </span>
        <h2>Four things the last ten years taught.</h2>
        <p className="dek">
          The obvious version of this idea has been tried, at scale, with more money, and it is dead.
          Here is what killed it, and the rule that keeps this version alive.
        </p>
      </div>

      <div className="lesson-grid">
        {lessons.map((lesson) => (
          <article className="lesson reveal" key={lesson.n}>
            <div className="lesson-top">
              <span className="mono signal">{lesson.n}</span>
              <h3>{lesson.title}</h3>
            </div>
            <p>{lesson.body}</p>
            <p className="lesson-rule">
              <span className="mono">rule</span> {lesson.rule}
            </p>
            <Cite ids={lesson.source} />
          </article>
        ))}
      </div>
    </section>
  );
}

export function Months() {
  return (
    <section className="section" id="months">
      <div className="section-head reveal">
        <span className="label">
          <span className="label-n">13</span> The gates
        </span>
        <h2>Four gates, written to be failed.</h2>
        <p className="dek">
          Same discipline as the acquisition file: a number, a signature or a refusal, and no spend
          before it.
        </p>
      </div>

      <div className="month-grid">
        {months.map((month) => (
          <article className="month reveal" key={month.code}>
            <div className="month-top">
              <span className="mono month-code">{month.code}</span>
              <span className="mono month-window">{month.window}</span>
            </div>
            <h3>{month.title}</h3>
            <p className="month-gate">{month.gate}</p>
            <p className="month-metric">
              <span className="mono">metric</span> {month.metric}
            </p>
          </article>
        ))}
      </div>
    </section>
  );
}

export function Ask() {
  return (
    <section className="section" id="ask">
      <div className="section-head reveal">
        <span className="label">
          <span className="label-n">14</span> {ask.label}
        </span>
        <h2>{ask.heading}</h2>
      </div>

      <ol className="ask-list">
        {ask.items.map((item) => (
          <li className="ask-item reveal" key={item.key}>
            <span className="ask-key mono">{item.key}</span>
            <div>
              <h3>{item.title}</h3>
              <p>{item.body}</p>
            </div>
          </li>
        ))}
      </ol>

      <p className="contact reveal">
        {ask.contact}{" "}
        <a href={`https://${meta.repo}`} target="_blank" rel="noreferrer">
          {meta.repo} ↗
        </a>
      </p>
    </section>
  );
}

export function Appendix() {
  return (
    <section className="section appendix" id="sources">
      <div className="section-head reveal">
        <span className="label">
          <span className="label-n">A</span> Appendix
        </span>
        <h2>Every source, and every hole.</h2>
      </div>

      <div className="appendix-grid">
        <div className="sources reveal">
          <table>
            <thead>
              <tr>
                <th scope="col">source</th>
                <th scope="col">date</th>
                <th scope="col">what it supports</th>
              </tr>
            </thead>
            <tbody>
              {ids.map((id) => (
                <tr key={id}>
                  <td>
                    <a href={sources[id].url} target="_blank" rel="noreferrer">
                      {sources[id].label}
                    </a>
                  </td>
                  <td className="mono">{sources[id].date}</td>
                  <td className="dim">{sources[id].note}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <aside className="unknowns reveal">
          <h3>Not verified</h3>
          <p>
            These are the things that would change the plan — including the one number the offer
            hangs on — and I would rather name them than be caught by them.
          </p>
          <ul>
            {unverified.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </aside>
      </div>
    </section>
  );
}

export function Footer() {
  return (
    <footer className="site-foot">
      <div>
        <p className="mono muted tiny">
          {meta.title} · for {meta.for} · {meta.from} · {meta.date}
        </p>
        <p className="foot-note">{footer.note}</p>
      </div>
      <a className="mono tiny" href={sources[footer.source].url} target="_blank" rel="noreferrer">
        written in {meta.stack} ↗
      </a>
    </footer>
  );
}
