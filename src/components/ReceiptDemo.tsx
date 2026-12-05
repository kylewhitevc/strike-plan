import { useEffect, useRef, useState } from "react";
import { demo } from "../content/plan";

type Mode = "receipt" | "json";
type Phase = "idle" | "running" | "pass";

function asJson(): string {
  const r = demo.receipt;
  return JSON.stringify(
    {
      proof_id: r.id,
      subject: "loan_collateral",
      address: r.address,
      attested_balance_sat: 184210000,
      attested_at: r.attestedAt,
      attestation_sha256: r.hash,
      signer: r.signer,
      scope: r.scope,
      source: "public bitcoind + mempool.space",
    },
    null,
    2,
  );
}

export function ReceiptDemo() {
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

  function run() {
    if (phase === "running") return;
    timers.current.forEach((id) => window.clearTimeout(id));
    timers.current = [];
    setLines([]);
    setPhase("running");
    demo.script.forEach((line, index) => {
      timers.current.push(
        window.setTimeout(() => setLines((prev) => [...prev, line]), 340 * (index + 1)),
      );
    });
    timers.current.push(window.setTimeout(() => setPhase("pass"), 340 * (demo.script.length + 1)));
  }

  async function copy() {
    const url = `https://strike.me/proof/${demo.receipt.id.toLowerCase()}`;
    try {
      await navigator.clipboard.writeText(url);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1800);
    } catch {
      setCopied(false);
    }
  }

  const r = demo.receipt;

  return (
    <div className="receipt-shell">
      <div className="receipt-card reveal">
        <div className="stamp" aria-hidden="true">
          sample
        </div>

        <div className="receipt-head">
          <div>
            <span className="mono muted">proof</span>
            <h3 className="receipt-id">{r.id}</h3>
          </div>
          <div className={`status status-${phase}`}>
            <span className="dot" aria-hidden="true" />
            {phase === "pass" ? "verified" : phase === "running" ? "reading chain" : "awaiting read"}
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
            JSON
          </button>
          <a
            className="tab tab-link"
            href="#build"
            onClick={(event) => {
              event.preventDefault();
              setMode("json");
            }}
          >
            machine surface
          </a>
        </div>

        {mode === "receipt" ? (
          <dl className="rows">
            <div className="row">
              <dt>collateral</dt>
              <dd className="mono">{r.address}</dd>
            </div>
            <div className="row">
              <dt>attested</dt>
              <dd className="mono strong">{r.attested}</dd>
            </div>
            <div className="row">
              <dt>on-chain</dt>
              <dd className="mono strong">{r.onchain}</dd>
            </div>
            <div className="row">
              <dt>attested at</dt>
              <dd className="mono">{r.attestedAt}</dd>
            </div>
            <div className="row">
              <dt>attestation</dt>
              <dd className="mono hash">{r.hash}</dd>
            </div>
            <div className="row">
              <dt>signer</dt>
              <dd className="mono">{r.signer}</dd>
            </div>
            <div className="row">
              <dt>scope</dt>
              <dd>{r.scope}</dd>
            </div>
          </dl>
        ) : (
          <pre className="json-block" aria-label="Machine-readable proof">
            {asJson()}
          </pre>
        )}

        <div className="receipt-actions">
          <button className="btn btn-solid" onClick={run} disabled={phase === "running"}>
            {phase === "running" ? "Reading…" : "Run the check"}
          </button>
          <button className="btn" onClick={copy}>
            {copied ? "Link copied" : "Copy link"}
          </button>
          <span className="mono muted tiny">synthetic data · no borrower shown</span>
        </div>

        <div className="log" aria-live="polite">
          {lines.length === 0 && phase === "idle" ? (
            <p className="log-line muted">
              <span className="mono">$</span> proof check --id {r.id.toLowerCase()} --independent
            </p>
          ) : null}
          {lines.map((line) => (
            <p className="log-line" key={line}>
              <span className="mono dim">›</span> <span className="mono">{line}</span>
            </p>
          ))}
          {phase === "pass" ? (
            <p className="log-line pass">
              <span className="mono">›</span> <span className="mono">{demo.pass}</span>
            </p>
          ) : null}
        </div>
      </div>

      <aside className="receipt-side reveal">
        <p className="side-note">{demo.dek}</p>
        <ol className="side-list">
          <li>
            <span className="mono signal">01</span> The number on the left is read twice: once from the
            attestation, once from a public node.
          </li>
          <li>
            <span className="mono signal">02</span> A disagreement renders as a red state with the two
            figures shown, never as a retry.
          </li>
          <li>
            <span className="mono signal">03</span> The JSON tab is the same function as the page. If
            they ever differ, the page is wrong.
          </li>
        </ol>
      </aside>
    </div>
  );
}
