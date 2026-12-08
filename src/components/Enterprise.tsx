import { Cite, TagChip } from "./Cite";
import { enterprise, type LedgerLine } from "../content/enterprise";
import { costSeg } from "../content/tax";

function MoneyColumn({
  title,
  total,
  rows,
}: {
  title: string;
  total: string;
  rows: LedgerLine[];
}) {
  return (
    <div className="money reveal">
      <h3>
        {title} <span className="mono money-total">{total}</span>
      </h3>
      <ul>
        {rows.map((row) => (
          <li key={row.line}>
            <span className="money-line">{row.line}</span>
            <span className="money-amount mono">{row.amount}</span>
            <TagChip tag={row.tag} />
            <span className="money-note">
              {row.note}
              {row.source.length ? (
                <>
                  {" "}
                  <Cite ids={row.source} />
                </>
              ) : null}
            </span>
          </li>
        ))}
      </ul>
    </div>
  );
}

export function Enterprise() {
  return (
    <section className="section" id="enterprise">
      <div className="section-head reveal">
        <span className="label">
          <span className="label-n">10</span> {enterprise.label}
        </span>
        <h2>{enterprise.heading}</h2>
        <p className="dek">{enterprise.dek}</p>
      </div>

      <div className="figure-grid">
        {enterprise.figures.map((figure) => (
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
        {enterprise.anchors.map((anchor) => (
          <article className="show reveal" key={anchor.key}>
            <span className="show-n mono">{anchor.key}</span>
            <div className="show-main">
              <h3>{anchor.tenant}</h3>
              <span className="mono show-with">{anchor.perFoot} a foot</span>
            </div>
            <p className="show-format mono">{anchor.terms}</p>
            <p className="show-why">
              <b className="mono">{anchor.rent}</b> · {anchor.share}. {anchor.note}{" "}
              <TagChip tag={anchor.tag} />
              {anchor.source.length ? <Cite ids={anchor.source} /> : null}
            </p>
          </article>
        ))}
      </div>

      <div className="money-grid">
        <MoneyColumn title="What it takes" total={enterprise.usesTotal} rows={enterprise.uses} />
        <MoneyColumn title="What it pays" total={enterprise.fundingTotal} rows={enterprise.funding} />
      </div>

      <div className="money-grid">
        <MoneyColumn
          title="The battery, after the code"
          total={enterprise.batteryCostTotal}
          rows={enterprise.batteryCost}
        />
        <MoneyColumn
          title="The battery, in a year"
          total={enterprise.batteryEarnTotal}
          rows={enterprise.batteryEarn}
        />
      </div>

      <div className="money-grid">
        <MoneyColumn title="The building, taken apart" total={costSeg.total} rows={costSeg.rows} />
        <MoneyColumn title="Year one, both assets" total={costSeg.shieldTotal} rows={costSeg.shield} />
      </div>

      <p className="read reveal">{costSeg.note}</p>

      <div className="lesson-grid">
        {enterprise.cases.map((row) => (
          <article className="lesson reveal" key={row.n}>
            <div className="lesson-top">
              <span className="mono signal">{row.n}</span>
              <h3>{row.title}</h3>
            </div>
            <p>{row.body}</p>
            <p className="lesson-rule">
              <span className="mono">dscr</span> {row.dscr}
            </p>
            <p className="lesson-rule">
              <span className="mono">cash on cash</span> {row.coc}
            </p>
            <div className="figure-foot">
              <TagChip tag={row.tag} />
            </div>
          </article>
        ))}
      </div>

      <p className="read reveal">{enterprise.read}</p>
      <p className="punch reveal">{enterprise.punch}</p>
    </section>
  );
}
