import { useScrollReveal } from "./lib/useScrollReveal";
import { ProofBar } from "./components/ProofBar";
import { FloorSection, Idea, TheFile, TheBuy, Operators } from "./components/Sections";
import { Shows, Irl, Tenets, Numbers, Lessons, Months, Ask, Appendix, Footer } from "./components/Sections";
import { Power } from "./components/Power";
import { Enterprise } from "./components/Enterprise";
import { Till } from "./components/Till";
import { meta, till } from "./content/plan";

const nav = [
  ["#file", "The file"],
  ["#buy", "The buy"],
  ["#operators", "Operators"],
  ["#floor", "The floor"],
  ["#shows", "Shows"],
  ["#irl", "IRL"],
  ["#tenets", "Tenets"],
  ["#power", "Power"],
  ["#enterprise", "Enterprise"],
  ["#till", "Till"],
  ["#numbers", "Numbers"],
  ["#ask", "Ask"],
] as const;

const ticker = [
  "MACY'S 186,703 SQ FT",
  "$133,728 A YEAR",
  "$0.72 A FOOT",
  "LEASE ENDS MARCH 2027",
  "$12.00 NNN ASKING",
  "14.9% YIELD ON THE BASIS",
  "OFFER $21.5M · BELOW BASIS",
  "$338,839 OWED IN TAX",
  "BITCOIN · OPEN SOURCE · HUMANITY",
];

export default function App() {
  useScrollReveal();

  return (
    <>
      <a className="skip" href="#file">
        Skip to the file
      </a>

      <div className="notice">
        <span>Draft for {meta.for}</span>
        <span className="mono">not to scale · {meta.date}</span>
      </div>

      <header className="site-head">
        <a className="brand" href="#top">
          <span className="brand-mark" aria-hidden="true" />
          <span className="mono">strike hall / southern park</span>
        </a>
        <nav aria-label="Sections">
          {nav.map(([href, label]) => (
            <a key={href} href={href} className="nav-link">
              {label}
            </a>
          ))}
        </nav>
      </header>

      <main id="top">
        <section className="hero">
          <div className="hero-grid">
            <div className="hero-copy">
              <p className="kicker mono">A proposal for Strike · Boardman, Ohio</p>
              <h1>
                Macy's leaves
                <br />
                in March.
              </h1>
              <p className="hero-said">I want the box, then the building.</p>
              <p className="hero-dek">
                186,703 square feet at $0.72 a foot, in a mall that just traded at a 14.9% yield to a
                landlord behind on his taxes. Fill it with the makers who already exist within thirty
                miles, put a camera in front of the benches, and put every sale through Strike. Or buy
                the whole thing for $21.5 million — under what the last owner paid — and stop paying rent
                to anyone.
              </p>
              <div className="hero-actions">
                <a className="btn btn-solid" href="#buy">
                  The $21.5M offer
                </a>
                <a className="btn" href="#floor">
                  See the floor
                </a>
                <a className="btn" href="#numbers">
                  The $345,000
                </a>
              </div>
            </div>

            <aside className="hero-card">
              <span className="mono card-label">the short version</span>
              <dl>
                <div>
                  <dt>space</dt>
                  <dd>Macy's box, 186,703 sq ft, March 2027</dd>
                </div>
                <div>
                  <dt>tenants</dt>
                  <dd>8 local makers, already trading</dd>
                </div>
                <div>
                  <dt>rail</dt>
                  <dd>Strike at every bench, maker paid on scan</dd>
                </div>
                <div>
                  <dt>buy</dt>
                  <dd>$21,500,000 all cash, 45 days, tax cleared at closing</dd>
                </div>
                <div>
                  <dt>operator</dt>
                  <dd>Cafaro runs the property; the studio stays in-house</dd>
                </div>
                <div>
                  <dt>ask</dt>
                  <dd>$150,000 and one episode</dd>
                </div>
              </dl>
            </aside>
          </div>

          <div className="ticker mono" aria-hidden="true">
            {ticker.map((item) => (
              <span key={item}>{item}</span>
            ))}
          </div>
        </section>

        <TheFile />
        <TheBuy />
        <Operators />
        <Idea />
        <FloorSection />
        <Shows />
        <Irl />
        <Tenets />
        <Power />
        <Enterprise />

        <section className="section" id="till">
          <div className="section-head reveal">
            <span className="label">
              <span className="label-n">11</span> {till.label}
            </span>
            <h2>{till.heading}</h2>
            <p className="dek">{till.dek}</p>
          </div>
          <Till />
        </section>

        <Numbers />
        <Lessons />
        <Months />
        <Ask />
        <Appendix />
      </main>

      <Footer />
      <ProofBar />
    </>
  );
}
