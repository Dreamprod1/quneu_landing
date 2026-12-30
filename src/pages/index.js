import * as React from "react";
import { useForm } from "@formspree/react";
import CircuitGraph from "../components/CircuitGraph";

function DemoForm() {
  const [state, handleSubmit] = useForm("mdkzewzy");
  if (state.succeeded) {
    return <div className="ok">Thank you. We’ll be in touch shortly.</div>;
  }
  return (
    <form onSubmit={handleSubmit}>
      <input required name="name" placeholder="Name" aria-label="Name" />
      <input required type="email" name="email" placeholder="Work email" aria-label="Work email" />
      <input name="company" placeholder="Company" aria-label="Company" />
      <textarea name="message" placeholder="What would you like to solve?" aria-label="Message" />
      <button className="btn" type="submit" disabled={state.submitting} style={{ justifySelf: "start", cursor: "pointer" }}>
        Request demo
      </button>
      {state.errors && (
        <div className="ok" role="alert">
          Something went wrong. Please try again.
        </div>
      )}
    </form>
  );
}

export default function Home() {
  React.useEffect(() => {
    const io = new IntersectionObserver(
      (es) => es.forEach((x) => { if (x.isIntersecting) { x.target.classList.add("in"); io.unobserve(x.target); } }),
      { threshold: 0.12 }
    );
    document.querySelectorAll(".rv").forEach((el, i) => {
      el.style.transitionDelay = (i % 4) * 80 + "ms";
      io.observe(el);
    });
    return () => io.disconnect();
  }, []);

  return (
    <>
      <nav>
        <div className="wrap">
          <a className="name" href="#top">Quneu</a>
          <ul>
            <li><a href="#platform">Platform</a></li>
            <li><a href="#how">How it works</a></li>
            <li><a href="#industries">Industries</a></li>
            <li><a href="#why">Why Quneu</a></li>
            <li><a href="#about">About</a></li>
          </ul>
          <a className="btn" href="#contact">Schedule a demo</a>
        </div>
      </nav>

      <header className="hero" id="top">
        <div className="wrap grid">
          <div className="rv">
            <div className="eyebrow">Sovereign Cognitive Intelligence™</div>
            <h1 style={{ marginTop: 12 }}>Intelligence you own</h1>
            <p className="lead">Decision-grade AI for the global enterprise. Q0 learns from your own data, runs inside your walls, and shows its work.</p>
            <div className="ctas">
              <a className="btn" href="#contact">Schedule a demo</a>
              <a className="btn ghost" href="#how">How it works</a>
            </div>
            <div className="facts">
              <div><b>Sovereign</b>On-premise or air-gapped</div>
              <div><b>Auditable</b>Every step traced</div>
              <div><b>Tokenless</b>Fixed licence</div>
            </div>
          </div>
          <div className="bbox rv">
            <div className="bhead"><b>Q0 cognitive architecture</b><span>Hover to explore</span></div>
            <CircuitGraph />
          </div>
        </div>
      </header>

      <section className="soft">
        <div className="wrap">
          <div className="eyebrow rv">The problem</div>
          <h2 className="rv">Enterprises need AI they can control, audit and defend</h2>
          <div className="g2 mt split" style={{ gridTemplateColumns: "1fr 2fr" }}>
            <div className="card rv">
              <div className="big">95%</div>
              <p style={{ marginTop: 12 }}>of GenAI pilots fail to deliver measurable ROI.</p>
              <div className="source">Source: MIT NANDA, 2025</div>
            </div>
            <div className="g2">
              <div className="card rv"><h3>Knowledge walks out the door</h3><p>Expertise is fragmented across silos, people and legacy systems.</p></div>
              <div className="card rv"><h3>Data can’t leave the building</h3><p>Regulated and IP-sensitive data rules out public LLMs.</p></div>
              <div className="card rv"><h3>Answers nobody can audit</h3><p>Probabilistic output fails compliance and export-control reviews.</p></div>
              <div className="card rv"><h3>Costs that scale with every token</h3><p>Usage-based pricing makes enterprise-wide AI unpredictable.</p></div>
            </div>
          </div>
        </div>
      </section>

      <section className="soft" id="platform">
        <div className="wrap">
          <div className="eyebrow rv">The platform</div>
          <h2 className="rv">Q0: one cognitive platform that is sovereign by design</h2>
          <p className="lead rv">Not a chatbot, not an LLM wrapper. Q0 reasons over your own data, inside your own environment, and shows its work.</p>
          <div className="g4 mt">
            <div className="card rv"><div className="n">01</div><h3>Sovereign</h3><p>Runs on-premise, in a sovereign cloud or fully air-gapped. No production data goes to an external LLM.</p><div className="k"><span>What it solves</span>Sensitive data can finally be used for AI.</div></div>
            <div className="card rv"><div className="n">02</div><h3>Global</h3><p>Built for data-sovereignty and AI-governance rules worldwide, from GDPR to local residency laws. Headquartered in Eindhoven, the Netherlands.</p><div className="k"><span>What it solves</span>Compliance in every region, no dependency on foreign AI providers.</div></div>
            <div className="card rv"><div className="n">03</div><h3>Auditable</h3><p>Every conclusion is traceable to its source, with the full reasoning chain. No source, no answer.</p><div className="k"><span>What it solves</span>An evidence trail for compliance reviews.</div></div>
            <div className="card rv"><div className="n">04</div><h3>Flexible</h3><p>Empty at install, learns your domain. Modular industry extensions. Fixed licence, token-free.</p><div className="k"><span>What it solves</span>Predictable cost, no lock-in.</div></div>
          </div>
        </div>
      </section>

      <section id="how">
        <div className="wrap">
          <h2 className="rv" style={{ marginTop: 0 }}>How it works</h2>
          <p className="lead rv">Q0 doesn’t predict the next word. It learns from your data, forms hypotheses and lets your experts validate them, with every step audited.</p>
          <div className="steps rv">
            <div><b>01</b><h4>Ingest</h4><p>Any source, any format</p></div>
            <div><b>02</b><h4>Compress</h4><p>Facts, not documents</p></div>
            <div><b>03</b><h4>Build</h4><p>Classify into a taxonomy</p></div>
            <div><b>04</b><h4>Map</h4><p>Connect into a knowledge graph</p></div>
            <div><b>05</b><h4>Structure</h4><p>Encode rules in an ontology</p></div>
            <div><b>06</b><h4>Create hypothesis</h4><p>Propose explanations</p></div>
            <div><b>07</b><h4>Validate</h4><p>Experts confirm in the loop</p></div>
            <div><b>08</b><h4>Audit</h4><p>Every step traced to source</p></div>
          </div>
          <div className="g4 mt">
            <div className="rv"><h3>Discover</h3><p className="muted">New and real-time insights, recipes and materials.</p></div>
            <div className="rv"><h3>Decide</h3><p className="muted">Root-cause analysis and predictive maintenance.</p></div>
            <div className="rv"><h3>Retain</h3><p className="muted">Complex knowledge and expert know-how.</p></div>
            <div className="rv"><h3>Transform</h3><p className="muted">Process data and code transcoding.</p></div>
          </div>
        </div>
      </section>

      <section className="soft" id="industries">
        <div className="wrap">
          <div className="eyebrow rv">Industry extensions</div>
          <h2 className="rv">One core platform. Industry extensions on top.</h2>
          <div className="g3 mt">
            <div className="card rv"><div className="n">Semiconductor</div><h3>Knowledge management for one of the world’s most complex industries</h3><p>Root causes in minutes instead of weeks; know-how stays when people move on.</p></div>
            <div className="card rv"><div className="n">IT &amp; public sector</div><h3>From legacy software to sovereign cloud</h3><p>Maps heavily customised legacy systems object by object, validates before anything moves, then keeps systems in sync.</p></div>
            <div className="card rv"><div className="n">Life sciences &amp; materials</div><h3>Formulation R&amp;D without the failed experiments</h3><p>QFR predicts stability before testing and generates new candidates from target properties.</p></div>
          </div>
        </div>
      </section>

      <section id="why">
        <div className="wrap">
          <div className="eyebrow rv">Why Quneu</div>
          <h2 className="rv">Others predict words. Quneu reasons inside your walls.</h2>
          <div className="tw rv">
            <table>
              <thead>
                <tr><th></th><th>Cloud chat LLMs</th><th>RAG + LLM</th><th className="q">Quneu Q0</th></tr>
              </thead>
              <tbody>
                <tr><td>Sovereignty</td><td className="x">Data leaves the organisation</td><td className="x">Data leaves, or own LLM needed</td><td className="q">Air-gapped, inside your walls</td></tr>
                <tr><td>Cost</td><td className="x">Per token, grows with use</td><td className="x">More tokens per question</td><td className="q">Fixed licence, zero tokens</td></tr>
                <tr><td>Proof &amp; audit</td><td className="x">No source; may be invented</td><td className="x">Fragments only</td><td className="q">Every step traceable</td></tr>
                <tr><td>Reasoning</td><td className="x">Guesses the next word</td><td className="x">Finds, doesn’t reason</td><td className="q">Reasons over your rules</td></tr>
              </tbody>
            </table>
          </div>
          <div className="g2 mt">
            <div className="panel rv"><h3>Deploy where you need it</h3><p className="muted" style={{ marginTop: 8 }}>On-premise · Sovereign cloud in any region · Government or isolated region · Air-gapped &amp; edge</p></div>
            <div className="panel rv"><h3>Secure by design</h3><p className="muted" style={{ marginTop: 8 }}>Post-quantum encryption (CRYSTALS-Kyber-1024) · AES-256 at every layer · Audit log per record · ISO &amp; SOC 2 track</p></div>
          </div>
        </div>
      </section>

      <section id="about">
        <div className="wrap">
          <div className="eyebrow rv">About Quneu</div>
          <div className="g2 mt" style={{ marginTop: 20 }}>
            <div className="panel rv"><div className="eyebrow">Vision</div><h3 style={{ fontSize: 24, marginTop: 8, lineHeight: 1.3 }}>A world where every organisation has autonomous, continually improving intelligence.</h3></div>
            <div className="card rv"><div className="eyebrow">Mission</div><h3 style={{ fontSize: 20, marginTop: 8, lineHeight: 1.35 }}>Helping people and organisations understand complexity through knowledge, combining human insight with domain expertise.</h3></div>
          </div>
          <div className="g5 mt">
            <div className="card rv"><h3 style={{ fontSize: 16 }}>People-first design</h3><p>Technology that serves the experts who use it.</p></div>
            <div className="card rv"><h3 style={{ fontSize: 16 }}>Transparency &amp; trust</h3><p>Every answer explainable and traceable.</p></div>
            <div className="card rv"><h3 style={{ fontSize: 16 }}>Sustainability</h3><p>Less data, compute and energy by design.</p></div>
            <div className="card rv"><h3 style={{ fontSize: 16 }}>Collaboration</h3><p>Built together with customers and partners.</p></div>
            <div className="card rv"><h3 style={{ fontSize: 16 }}>Responsible scaling</h3><p>Grow capability without losing control.</p></div>
          </div>
        </div>
      </section>

      <section className="soft" id="contact">
        <div className="wrap g2 split">
          <div className="rv">
            <div className="eyebrow">Contact</div>
            <h2>Schedule a demo</h2>
            <p className="lead">See how Q0 works on one of your own use cases, inside your own environment.</p>
            <p style={{ marginTop: 28 }}><b>Quneu</b><br /><span className="muted">High Tech Campus<br />Eindhoven, the Netherlands</span></p>
          </div>
          <div className="card rv">
            <DemoForm />
          </div>
        </div>
      </section>

      <footer>
        <div className="wrap">
          <span><b style={{ color: "var(--text)" }}>Quneu</b> · High Tech Campus, Eindhoven, the Netherlands</span>
          <span>© 2026 Quneu · Sovereign Cognitive Intelligence™</span>
        </div>
      </footer>
    </>
  );
}

export const Head = () => (
  <>
    <html lang="en" />
    <title>Quneu — Intelligence you own</title>
    <meta name="description" content="Decision-grade AI for the global enterprise. Q0 learns from your own data, runs inside your walls, and shows its work." />
  </>
);
