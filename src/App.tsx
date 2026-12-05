import { useScrollReveal } from "./lib/useScrollReveal";
import { Evidence, StatsRow } from "./components/Evidence";
import { Build, Gaps, Phases } from "./components/Cases";
import { ReceiptDemo } from "./components/ReceiptDemo";
import { Method } from "./components/Method";
import { Appendix, Ask, Footer } from "./components/Ask";
import { ProofBar } from "./components/ProofBar";
import { demo, meta } from "./content/plan";

const nav = [
  ["#record", "Record"],
  ["#gap", "Gap"],
  ["#build", "Build"],
  ["#days", "90 days"],
  ["#method", "Method"],
  ["#ask", "Ask"],
] as const;

export default function App() {
  useScrollReveal();

  return (
    <>
      <a className="skip" href="#record">
        Skip to the record
      </a>

      <header className="site-head">
        <a className="brand" href="#top">
          <span className="brand-mark" aria-hidden="true" />
          <span className="mono">strike / proof</span>
        </a>
        <nav aria-label="Sections">
          {nav.map(([href, label]) => (
            <a key={href} href={href} className="nav-link">
              {label}
            </a>
          ))}
        </nav>
        <span className="head-meta mono">dec 2026</span>
      </header>

      <main id="top">
        <section className="hero">
          <div className="hero-inner">
            <p className="kicker mono">
              <span className="dot signal-bg" aria-hidden="true" />
              A proposal for Strike · {meta.date}
            </p>

            <h1>
              Proof,
              <br />
              not promises.
            </h1>

            <p className="hero-dek">
              Strike spent seven years earning the right to be trusted. The advantage left is making
              trust <em>checkable</em>: one URL per claim, read from Bitcoin itself, no account, no
              favour, no PDF. I want to build that surface, and here is the plan with the gates already
              written.
            </p>

            <div className="hero-actions">
              <a className="btn btn-solid" href="#build">
                Read the plan
              </a>
              <a className="btn" href="#days">
                Jump to the 90 days
              </a>
            </div>

            <dl className="hero-meta">
              <div>
                <dt>prepared for</dt>
                <dd>{meta.for}</dd>
              </div>
              <div>
                <dt>by</dt>
                <dd>{meta.from}</dd>
              </div>
              <div>
                <dt>written in</dt>
                <dd>{meta.stack}</dd>
              </div>
            </dl>
          </div>
        </section>

        <StatsRow />
        <Evidence />
        <Gaps />
        <Build />

        <section className="section demo-section" id="receipt">
          <div className="section-head reveal">
            <span className="label">
              <span className="label-n">05</span> {demo.label}
            </span>
            <h2>{demo.heading}</h2>
          </div>
          <ReceiptDemo />
        </section>

        <Phases />
        <Method />
        <Ask />
        <Appendix />
      </main>

      <Footer />
      <ProofBar />
    </>
  );
}
