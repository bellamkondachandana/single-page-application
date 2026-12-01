
import React, { useState, useEffect } from "react";
import "./App.css";

function App() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeStep, setActiveStep] = useState(3);

  const stages = [
    {
      title: "Listen",
      text: "We spend time with people and understand the real problems behind their everyday routines."
    },
    {
      title: "Imagine",
      text: "We explore ideas, map the experience and shape a clear product direction with the people who will use it."
    },
    {
      title: "Build",
      text: "We turn the strongest ideas into useful, secure and thoughtful digital products through focused iteration."
    },
    {
      title: "Prove",
      text: "We pilot with real users and real vendors, and measure whether everyday life actually got simpler."
    },
    {
      title: "Launch",
      text: "We release with care, support the people using the product and make adoption straightforward."
    },
    {
      title: "Evolve",
      text: "We learn from usage and feedback, then continuously improve the product as needs change."
    }
  ];

  const navLinks = [
    ["Home", "home"],
    ["What we build", "build"],
    ["How we build", "process"],
    ["Solutions", "solutions"],
    ["Insights", "insights"],
    ["Careers", "careers"],
    ["Contact", "contact"]
  ];

  useEffect(() => {
    document.title = "S3 Datacom Solutions";
  }, []);

  return (
    <div className="website">

      {/* NAVBAR */}
      <header className="site-header">

        <a href="#home" className="brand">
          <span className="brand-mark">S3</span>
          <span>
            <span className="brand-name">S3 DATACOM SOLUTIONS</span>
            <span className="brand-tag">
              CONNECT · INTEGRATE · TRANSFORM
            </span>
          </span>
        </a>

        <button
          className="menu-toggle"
          onClick={() => setMenuOpen(!menuOpen)}
        >
          {menuOpen ? "✕" : "☰"}
        </button>

        <nav className={menuOpen ? "open" : ""}>
          {navLinks.map(([name, id]) => (
            <a
              key={id}
              href={`#${id}`}
              onClick={() => setMenuOpen(false)}
            >
              {name}
            </a>
          ))}

          <a className="nav-cta" href="#contact"
            onClick={() => setMenuOpen(false)}>
            Talk to us ↗
          </a>
        </nav>

      </header>

      <main>

        {/* HOME */}
        <section className="section hero" id="home">

          <div className="stars">
            {Array.from({ length: 8 }).map((_, i) => (
              <span key={i}></span>
            ))}
          </div>

          <div className="hero-content reveal">
            <div className="eyebrow">
              Technology. With people at its center.
            </div>

            <h1>
              Technology that brings
              <span> people </span>
              and business closer.
            </h1>

            <p className="lead">
              We build AI-driven applications that simplify everyday
              life for citizens and give independent businesses the
              digital strength once reserved for large enterprises.
            </p>

            <div className="hero-actions">
              <a className="button" href="#build">
                See what we build ↗
              </a>

              <a className="button secondary" href="#process">
                How we build ↓
              </a>
            </div>
          </div>

          <div className="hero-art reveal">
            <div className="orbit"><i></i></div>
            <div className="orbit"><i></i></div>
            <div className="orbit"></div>

            <div className="core">
              <span>S3</span>
            </div>

            <div className="art-caption">
              INTELLIGENCE · CONNECTIVITY · TRUST
            </div>
          </div>

        </section>

        {/* WHAT WE BUILD */}
        <section className="section" id="build">

          <div className="section-heading reveal">
            <div>
              <div className="eyebrow">What we build</div>
              <h2>Technology for a more connected everyday.</h2>
            </div>

            <p>
              Our products make everyday tasks simpler and help local
              businesses reach, understand and serve more people.
            </p>
          </div>

          <div className="build-grid">

            <article className="glass-card reveal">
              <div className="card-top">
                <span>01 / 06</span>
                <span>◌</span>
              </div>

              <div className="chip-icon">01</div>

              <h3>Everyday life, simplified</h3>

              <p>
                AI-native applications that take the friction out of
                finding, comparing, deciding and getting things done
                in fewer steps.
              </p>

              <div className="tags">
                <span>Intent-aware search</span>
                <span>Personalised</span>
                <span>Mobile-first</span>
              </div>
            </article>

            <article className="glass-card reveal">
              <div className="card-top">
                <span>02 / 06</span>
                <span>◌</span>
              </div>

              <div className="chip-icon">02</div>

              <h3>Vendors, empowered</h3>

              <p>
                A digital front door for independent businesses,
                with intelligent tools that give a neighbourhood
                shop the reach, insight and automation large
                enterprises take for granted.
              </p>

              <div className="tags">
                <span>Digital storefronts</span>
                <span>AI assistants</span>
                <span>Demand insight</span>
              </div>
            </article>

            <article className="glass-card reveal">
              <div className="card-top">
                <span>03 / 06</span>
                <span>◌</span>
              </div>

              <div className="chip-icon">03</div>

              <h3>Communities, connected</h3>

              <p>
                Platforms that close the gap between citizens,
                consumers and local businesses, built on verified
                identities and earned trust.
              </p>

              <div className="tags">
                <span>Trusted networks</span>
                <span>Verified participants</span>
                <span>Local discovery</span>
              </div>
            </article>

          </div>
        </section>

        {/* HOW WE BUILD */}
        <section className="section" id="process">

          <div className="process">

            <div className="process-visual reveal">
              <div className="ring"></div>
              <div className="ring"></div>
              <div className="ring"></div>

              <div className="big-number">
                {String(activeStep + 1).padStart(2, "0")}
              </div>
            </div>

            <div className="reveal">

              <div className="eyebrow">How we build</div>

              <h2 className="process-heading">
                From a real problem to a product people use.
              </h2>

              <p className="lead">
                Every S3 product follows the same path. The dial
                turns one notch at a time, and nothing moves forward
                until the people it's built for say it works.
              </p>

              <div className="steps">
                {stages.map((stage, index) => (
                  <button
                    key={stage.title}
                    className={
                      activeStep === index
                        ? "step-tab active"
                        : "step-tab"
                    }
                    onClick={() => setActiveStep(index)}
                  >
                    {String(index + 1).padStart(2, "0")} {stage.title}
                  </button>
                ))}
              </div>

              <div className="step-panel">
                <small>
                  STAGE {String(activeStep + 1).padStart(2, "0")} / 06
                </small>

                <h3>{stages[activeStep].title}</h3>

                <p>{stages[activeStep].text}</p>
              </div>

            </div>
          </div>
        </section>

        {/* SOLUTIONS */}
        <section className="section" id="solutions">

          <div className="section-heading reveal">
            <div>
              <div className="eyebrow">Solutions</div>
              <h2>
                We don't add AI to industries. We rebuild them around it.
              </h2>
            </div>

            <p>
              From the farm to the front door, from a family's savings
              to a city's services, we bring intelligence into the
              systems people depend on.
            </p>
          </div>

          <div className="solutions-grid">

            <article className="solution reveal">
              <div className="num">01</div>
              <div>
                <h3>Commerce & local discovery</h3>
                <p>
                  Make it easier for people to discover trusted
                  services and for local vendors to be found.
                </p>
              </div>
            </article>

            <article className="solution reveal">
              <div className="num">02</div>
              <div>
                <h3>AI-powered experiences</h3>
                <p>
                  Helpful, intent-aware digital experiences designed
                  around real human needs.
                </p>
              </div>
            </article>

            <article className="solution reveal">
              <div className="num">03</div>
              <div>
                <h3>Connected communities</h3>
                <p>
                  Digital platforms that bring citizens, consumers
                  and businesses closer together.
                </p>
              </div>
            </article>

            <article className="solution reveal">
              <div className="num">04</div>
              <div>
                <h3>Business intelligence</h3>
                <p>
                  Practical insights and intelligent automation
                  that help businesses make better decisions.
                </p>
              </div>
            </article>

          </div>
        </section>

        {/* INSIGHTS */}
        <section className="section" id="insights">

          <div className="section-heading reveal">
            <div>
              <div className="eyebrow">Insights</div>
              <h2>Ideas for a simpler, smarter everyday.</h2>
            </div>

            <p>
              Technology articles, practical product thinking and
              delivery guidance from the S3 team.
            </p>
          </div>

          <div className="insight-banner reveal">
            <div className="eyebrow">
              Product thinking · Technology · Delivery
            </div>

            <h3>Good technology should feel simple.</h3>

            <p>
              We explore how thoughtful design, trusted data and
              useful AI can make the systems around us work better.
            </p>
          </div>
        </section>

        {/* CAREERS */}
        <section className="section" id="careers">

          <div className="careers reveal">

            <div>
              <div className="eyebrow">Careers at S3</div>

              <h2>
                Don't just start a career.
                <br />
                Build what's next. With us.
              </h2>

              <p>
                At S3 Datacom, you'll build AI-native platforms
                that people across industries use every day,
                with a team that invests in your growth from day one.
              </p>
            </div>

            <div className="career-buttons">
              <a className="button" href="#contact">
                View open positions ↗
              </a>

              <a className="button secondary" href="#contact">
                Training programme ↗
              </a>
            </div>

          </div>
        </section>

        {/* CONTACT */}
        <section className="section" id="contact">

          <div className="section-heading reveal">
            <div>
              <div className="eyebrow">Contact</div>
              <h2>Let's build something useful.</h2>
            </div>

            <p>
              Have a problem worth solving or want to learn more
              about S3? Start a conversation with our team.
            </p>
          </div>

          <div className="insight-banner reveal">

            <h3>Connect. Integrate. Transform.</h3>

            <p>
              Tell us what you're working on and where technology
              could make a difference.
            </p>

            <a
              className="button email-button"
              href="mailto:hello@s3datacomsolutions.com"
            >
              Email our team ↗
            </a>

          </div>
        </section>

      </main>

      {/* FOOTER */}
      <footer>

        <a className="brand" href="#home">
          <span className="brand-mark">S3</span>

          <span>
            <span className="brand-name">S3 DATACOM SOLUTIONS</span>
            <span className="brand-tag">
              CONNECT · INTEGRATE · TRANSFORM
            </span>
          </span>
        </a>

        <span>
          © {new Date().getFullYear()} S3 Datacom Solutions.
          Concept recreation.
        </span>

      </footer>

    </div>
  );
}

export default App;
