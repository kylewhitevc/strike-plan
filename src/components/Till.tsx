import { useEffect, useRef, useState } from "react";
import { till } from "../content/plan";

type Mode = "receipt" | "json";
type Phase = "idle" | "running" | "settled";

function asJson(): string {
  const r = till.receipt;
  return JSON.stringify(
    {
      receipt_id: r.id,
      unit: r.unit,
      item: r.item,
      amount_usd: r.usd,
      rate: r.rate,
      amount_sats: 91286,
      splits: [
        { to: "maker", pct: 78, sats: 71203 },
        { to: "hall", pct: 12, sats: 10955 },
        { to: "ohio_sales_tax", pct: 10, sats: 9128 },
      ],
      rail: "strike/lightning",
      settled_in_ms: 1400,
    },
    null,
    2,
  );
}

export function Till() {
  const [mode, setMode] = useState<Mode>("receipt");
  const [phase, setPhase] = useState<Phase>("idle");
  const [lines, setLines] = useState<string[]>([]);
  const [copied, setCopied] = useState(false);
  const timers = useRef<number[]>([]);

  useEffect(() => {
    const pending = timers.current;
    return () => {
      pending.forEach((id) => window.clearTimeout(id));
    };
  }, []);

  function ring() {
    if (phase === "running") return;
    timers.current.forEach((id) => window.clearTimeout(id));
    timers.current = [];
    setLines([]);
    setPhase("running");
    till.script.forEach((line, index) => {
      timers.current.push(
        window.setTimeout(() => setLines((prev) => [...prev, line]), 330 * (index + 1)),
      );
    });
    timers.current.push(window.setTimeout(() => setPhase("settled"), 330 * (till.script.length + 1)));
  }

  async function copy() {
    try {
      await navigator.clipboard.writeText(`https://strike.me/pos/${till.receipt.id.toLowerCase()}`);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1800);
    } catch {
      setCopied(false);
    }
  }

  const r = till.receipt;

  return (
    <div className="till-shell">
      <div className="till-card reveal">
        <div className="stamp" aria-hidden="true">
          sample
        </div>

        <div className="till-head">
          <div>
            <span className="mono muted">strike terminal</span>
            <h3 className="till-id">{r.id}</h3>
          </div>
          <div className={`status status-${phase}`}>
            <span className="dot" aria-hidden="true" />
            {phase === "settled" ? "settled" : phase === "running" ? "splitting" : "awaiting sale"}
          </div>
        </div>

        <div className="tabs" role="tablist" aria-label="Receipt view">
          <button
            role="tab"
            aria-selected={mode === "receipt"}
            className={mode === "receipt" ? "tab on" : "tab"}
            onClick={() => setMode("receipt")}
          >
            Receipt
          </button>
          <button
            role="tab"
            aria-selected={mode === "json"}
            className={mode === "json" ? "tab on" : "tab"}
            onClick={() => setMode("json")}
          >
            Webhook
          </button>
          <span className="tab tab-static mono">{r.unit}</span>
        </div>

        {mode === "receipt" ? (
          <dl className="rows">
            <div className="row">
              <dt>item</dt>
              <dd>{r.item}</dd>
            </div>
            <div className="row">
              <dt>price</dt>
              <dd className="mono strong">
                {r.usd} · {r.sats}
              </dd>
            </div>
            <div className="row">
              <dt>rate</dt>
              <dd className="mono">{r.rate}</dd>
            </div>
            <div className="row">
              <dt>maker</dt>
              <dd className="mono strong">{r.maker}</dd>
            </div>
            <div className="row">
              <dt>hall</dt>
              <dd className="mono">{r.hall}</dd>
            </div>
            <div className="row">
              <dt>sales tax</dt>
              <dd className="mono">{r.tax}</dd>
            </div>
            <div className="row">
              <dt>rail</dt>
              <dd className="mono">{r.rail}</dd>
            </div>
            <div className="row">
              <dt>settled</dt>
              <dd className="mono strong">{r.settled}</dd>
            </div>
          </dl>
        ) : (
          <pre className="json-block" aria-label="Payment webhook">
            {asJson()}
          </pre>
        )}

        <div className="till-actions">
          <button className="btn btn-solid" onClick={ring} disabled={phase === "running"}>
            {phase === "running" ? "Ringing…" : "Ring it up"}
          </button>
          <button className="btn" onClick={copy}>
            {copied ? "Copied" : "Copy receipt"}
          </button>
          <span className="mono muted tiny">synthetic sale · no real merchant</span>
        </div>

        <div className="log" aria-live="polite">
          {lines.length === 0 && phase === "idle" ? (
            <p className="log-line muted">
              <span className="mono">$</span> strike pos --unit U5 --split 78/12/10
            </p>
          ) : null}
          {lines.map((line) => (
            <p className="log-line" key={line}>
              <span className="mono dim">›</span> <span className="mono">{line}</span>
            </p>
          ))}
          {phase === "settled" ? (
            <p className="log-line pass">
              <span className="mono">›</span> <span className="mono">{till.pass}</span>
            </p>
          ) : null}
        </div>
      </div>

      <aside className="till-side reveal">
        <p className="side-note">{till.dek}</p>
        <ol className="side-list">
          <li>
            <span className="mono signal">01</span> The price is quoted in dollars and sats at the same
            moment, so the customer never has to think about a rate.
          </li>
          <li>
            <span className="mono signal">02</span> The maker is paid at the scan. No net-30, no
            processor hold, no chargeback on a hoodie.
          </li>
          <li>
            <span className="mono signal">03</span> The week's till is published every Monday: volume,
            makers paid, sats settled. Strike already publishes its metrics; this is the same move at
            counter scale.
          </li>
        </ol>
      </aside>
    </div>
  );
}
