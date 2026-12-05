import { ask, footer, meta, sources, unverified, type SourceId } from "../content/plan";

const ids = Object.keys(sources) as SourceId[];

export function Ask() {
  return (
    <section className="section ask-section" id="ask">
      <div className="section-head reveal">
        <span className="label">
          <span className="label-n">08</span> {ask.label}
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
        <h2>Sources, and what I could not verify.</h2>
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
          <h3>Not verified here</h3>
          <p>
            These are the questions the first fortnight answers. I have not dressed them up as facts,
            and I would rather be corrected on day one than agreed with on day thirty.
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
        stack: TypeScript, React, CSS ↗
      </a>
    </footer>
  );
}
