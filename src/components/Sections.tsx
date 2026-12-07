import { Cite, TagChip } from "./Cite";
import { Floor } from "./Floor";
import {
  acquisition,
  figures,
  idea,
  operators,
  shows,
  theFile,
  units,
} from "../content/plan";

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

export { Irl, Tenets, Numbers, Lessons, Months, Ask, Appendix, Footer } from "./Paper";
