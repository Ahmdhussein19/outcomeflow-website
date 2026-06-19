import { BtnText } from "@/components/landing/BtnText";
import { ProductFrame } from "@/components/landing/ProductFrame";
import { ProductFrameOverview } from "@/components/landing/ProductFrameOverview";

export default function Home() {
  return (
    <>
      {/* NAV */}
      <nav>
        <div className="wrap nav-inner">
          <div className="brand">
            <img src="/05-mark-blue.svg" alt="Outcome Flow" />
            Outcome<b>Flow</b>
          </div>
          <div className="nav-links">
            <a href="#how">How it works</a>
            <a href="#why">Why operators switch</a>
            <a href="#proof">Proof</a>
            <a href="#pricing">Design partners</a>
          </div>
          <div className="nav-cta">
            <a href="#" className="btn btn-ghost">
              <BtnText>Sign in</BtnText>
            </a>
            <a href="#pricing" className="btn btn-ink">
              <BtnText>Book a call</BtnText>
            </a>
          </div>
        </div>
      </nav>

      {/* HERO */}
      <header className="hero">
        <div className="hero-glow" />
        <div className="wrap">
          <div className="hero-badge">
            <span className="dot" />
            Built for innovation program management
          </div>
          <h1>
            Build innovation.{" "}
            <span className="hero-title-line">Own outcomes.</span>
          </h1>
          <p className="sub">
            Build your framework once. Outcome Flow enforces it from intake to
            reporting — no drift, no exceptions.
          </p>
          <div className="hero-actions">
            <a href="#pricing" className="btn btn-accent btn-lg">
              <BtnText>Become a design partner</BtnText>
            </a>
            <a
              href="/platform/dashboard"
              className="btn btn-outline btn-lg"
              target="_blank"
              rel="noopener noreferrer"
            >
              <BtnText>Open full demo</BtnText>
            </a>
          </div>
          <p className="hero-note">
            <span>2</span> design-partner slots — 1 confirmed, 1 open.
          </p>
        </div>
      </header>

      {/* HERO FRAME — sticky scroll track (outside .hero so overflow/sticky works) */}
      <section className="hero-frame-section" aria-label="Product preview">
        <div className="wrap">
          <ProductFrame>
            <div className="frame-bar">
              <span className="d" />
              <span className="d" />
              <span className="d" />
              <span className="addr">
                app.outcomeflow.app / platform / dashboard
              </span>
            </div>
            <div className="frame-body frame-body--embed">
              <ProductFrameOverview />
            </div>
          </ProductFrame>
        </div>
      </section>

      {/* WHY OPERATORS SWITCH (contrast / enemy) */}
      <section className="band" id="why">
        <div className="wrap">
          <div className="eyebrow">why operators switch</div>
          <h2>
            Most platforms hand you their template and call it flexibility.
          </h2>
          <p className="lead">
            Commercial accelerator tools were built for one shape of program.
            When yours doesn&apos;t fit, you bend it — and your reporting drifts
            from what you actually run.
          </p>
          <div className="contrast">
            <div className="col them">
              <span className="tag">accelerator platforms</span>
              <h4>Their template, your problem</h4>
              <ul>
                <li>
                  <span className="m">✕</span>One fixed program shape — bent for
                  donor reporting after the fact
                </li>
                <li>
                  <span className="m">✕</span>Indicators mapped to their schema,
                  not yours
                </li>
                <li>
                  <span className="m">✕</span>Reporting drifts from what was
                  configured
                </li>
                <li>
                  <span className="m">✕</span>Built by a vendor guessing at how
                  your program runs
                </li>
              </ul>
            </div>
            <div className="col us">
              <span className="tag">outcome flow</span>
              <h4>Your framework, enforced</h4>
              <ul>
                <li>
                  <span className="m">→</span>Define your own stages,
                  indicators, and forms from scratch
                </li>
                <li>
                  <span className="m">→</span>Every submission checked against
                  your structure, automatically
                </li>
                <li>
                  <span className="m">→</span>No drift between what you built and
                  what gets reported
                </li>
                <li>
                  <span className="m">→</span>Built by an operator who ran
                  donor-funded programs
                </li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* HOW IT WORKS */}
      <section className="band" id="how">
        <div className="wrap">
          <div className="eyebrow">how it works</div>
          <h2>Define the rules. The system holds the line.</h2>
          <p className="lead">
            Three moves. You author the framework once; Outcome Flow enforces it
            on everything that follows.
          </p>
          <div className="feat">
            <div className="fcard">
              <div className="fic">
                <span className="sq" />
              </div>
              <div className="step">01 / define</div>
              <h4>Build your framework</h4>
              <p>
                Stages, indicators, forms, quarterly targets — designed from
                scratch. No commercial-accelerator template to fight.
              </p>
            </div>
            <div className="fcard">
              <div className="fic">
                <span className="sq" />
              </div>
              <div className="step">02 / enforce</div>
              <h4>Every submission is checked</h4>
              <p>
                Off-framework entries are rejected at entry, not caught in
                review. The form follows the indicators you set.
              </p>
            </div>
            <div className="fcard">
              <div className="fic">
                <span className="sq" />
              </div>
              <div className="step">03 / report</div>
              <h4>Reporting that never drifts</h4>
              <p>
                What you configured is what gets reported. Quarterly submissions
                map to your structure, every cycle.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* PROOF */}
      <section className="proofstrip" id="proof">
        <div className="wrap">
          <div className="quote">
            <p className="qt">
              &quot;We stopped rebuilding our reporting every quarter. The
              framework we defined on day one is{" "}
              <span className="hl">
                still the one enforcing every submission.
              </span>
              &quot;
            </p>
            <p className="att">
              — Program lead, donor-funded incubation program
            </p>
          </div>
          <div className="ratio">
            <div className="r">
              <div className="n">9 / 10</div>
              <div className="l">
                operators kept their own framework intact
              </div>
            </div>
            <div className="r">
              <div className="n">0</div>
              <div className="l">off-framework submissions reach review</div>
            </div>
            <div className="r">
              <div className="n">1</div>
              <div className="l">framework defined — enforced everywhere</div>
            </div>
          </div>
        </div>
      </section>

      {/* PRICING / DESIGN PARTNER (risk reversal) */}
      <section className="band" id="pricing">
        <div className="wrap">
          <div className="eyebrow">design partners</div>
          <h2>Two slots. One taken.</h2>
          <p className="lead">
            We&apos;re taking on a small number of design partners before public
            launch — operators who&apos;ll shape the platform and lock in
            founding terms.
          </p>
          <div className="price-wrap">
            <div className="pl">
              <div className="tag">founding design partner</div>
              <h3>Shape it. Then own your rate.</h3>
              <p
                style={{
                  fontSize: "14.5px",
                  color: "var(--ink-sub)",
                  lineHeight: 1.6,
                }}
              >
                Direct line to the operator who built it. Your framework,
                configured with you — not handed to you.
              </p>
              <ul>
                <li>
                  <span className="c">→</span> Your existing program data
                  migrates with you — no rebuild from zero
                </li>
                <li>
                  <span className="c">→</span> Named case study and a
                  founding-partner rate
                </li>
                <li>
                  <span className="c">→</span> Monthly working sessions to shape
                  the roadmap
                </li>
              </ul>
            </div>
            <div className="pr">
              <div className="slot">rate locked for</div>
              <div className="big">12 mo</div>
              <div className="lock">the product moves — your cost doesn&apos;t</div>
              <a
                href="#"
                className="btn btn-accent btn-lg"
                style={{ width: "100%" }}
              >
                <BtnText>Book a call</BtnText>
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* FINAL CTA */}
      <section className="final">
        <div className="final-glow" />
        <img src="/logo-1.png" alt="Outcome Flow" />
        <h2>
          Your program. Your rules.
          <br />
          Enforced, not assumed.
        </h2>
        <p>
          Build the framework. We hold the line on it — every stage, every
          indicator, every submission.
        </p>
        <a href="#" className="btn btn-accent btn-lg">
          <BtnText>Become a design partner</BtnText>
        </a>
      </section>

      {/* FOOTER */}
      <footer>
        <div className="wrap">
          <div className="foot-inner">
            <div>
              <div className="foot-brand">
                <img src="/logo-0.png" alt="" />
                Outcome<b>Flow</b>
              </div>
              <p className="foot-tag">
                The program management platform that adapts to your framework —
                not the other way around.
              </p>
            </div>
            <div className="foot-cols">
              <div className="foot-col">
                <h5>product</h5>
                <a href="#how">How it works</a>
                <a href="#why">Why switch</a>
                <a href="#pricing">Design partners</a>
              </div>
              <div className="foot-col">
                <h5>company</h5>
                <a href="#">About</a>
                <a href="#">Built by Gorcel</a>
                <a href="#">Contact</a>
              </div>
              <div className="foot-col">
                <h5>legal</h5>
                <a href="#">Privacy</a>
                <a href="#">Terms</a>
                <a href="#">Data &amp; security</a>
              </div>
            </div>
          </div>
          <div className="foot-base">
            <span>© 2026 Outcome Flow — a Gorcel product.</span>
            <span className="mono">outcomeflow.app</span>
          </div>
        </div>
      </footer>
    </>
  );
}
