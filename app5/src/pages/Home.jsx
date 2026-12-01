
import React from "react";
import { Link } from "react-router-dom";

function Home() {
  const buildItems = [
    {
      number: "01",
      title: "Everyday life, simplified",
      description:
        "AI-native applications that take the friction out of finding, comparing, deciding and getting things done in fewer steps.",
      tags: ["Intent-aware search", "Personalised", "Mobile-first"]
    },
    {
      number: "02",
      title: "Vendors, empowered",
      description:
        "A digital front door for independent businesses, with intelligent tools that give a neighbourhood shop the reach, insight and automation large enterprises take for granted.",
      tags: ["Digital storefronts", "AI assistants", "Demand insight"]
    },
    {
      number: "03",
      title: "Communities, connected",
      description:
        "Platforms that close the gap between citizens, consumers and local businesses, built on verified identities and earned trust.",
      tags: ["Trusted networks", "Verified participants", "Local discovery"]
    }
  ];

  const stages = [
    ["01", "Listen"],
    ["02", "Imagine"],
    ["03", "Build"],
    ["04", "Prove"],
    ["05", "Launch"],
    ["06", "Evolve"]
  ];

  const solutions = [
    ["01", "Commerce & local discovery",
      "Make it easier for people to discover trusted services and for local vendors to be found."],
    ["02", "AI-powered experiences",
      "Helpful, intent-aware digital experiences designed around real human needs."],
    ["03", "Connected communities",
      "Digital platforms that bring citizens, consumers and businesses closer together."],
    ["04", "Business intelligence",
      "Practical insights and intelligent automation that help businesses make better decisions."]
  ];

  return (
    <main>
      <section className="hero">
        <div className="hero-content">
          <span className="eyebrow">TECHNOLOGY. WITH PEOPLE AT ITS CENTER.</span>

          <h1>
            Technology that brings people and business <span>closer.</span>
          </h1>

          <p>
            We build AI-driven applications that simplify everyday life
            for citizens and give independent businesses the digital
            strength once reserved for large enterprises.
          </p>

          <div className="hero-buttons">
            <a href="#build" className="primary-button">
              See what we build ↗
            </a>
            <a href="#process" className="secondary-button">
              How we build ↓
            </a>
          </div>
        </div>

        <div className="hero-visual">
          <div className="visual-circle circle-one"></div>
          <div className="visual-circle circle-two"></div>
          <div className="visual-center">
            <span>S3</span>
            <small>CONNECTING PEOPLE</small>
          </div>
          <div className="floating-label label-one">AI · INTELLIGENCE</div>
          <div className="floating-label label-two">TRUST · CONNECTIVITY</div>
        </div>
      </section>

      <section className="build-section section-padding" id="build">
        <div className="section-heading">
          <span className="eyebrow">WHAT WE BUILD</span>
          <h2>Technology for a more connected everyday.</h2>
          <p>
            Our products make everyday tasks simpler and help local
            businesses reach, understand and serve more people.
          </p>
        </div>

        <div className="build-grid">
          {buildItems.map((item) => (
            <article className="build-card" key={item.number}>
              <div className="card-top">
                <span>{item.number} / 06</span>
                <span className="card-symbol">◌</span>
              </div>
              <div className="card-number">{item.number}</div>
              <h3>{item.title}</h3>
              <p>{item.description}</p>
              <div className="tags">
                {item.tags.map((tag) => (
                  <span key={tag}>{tag}</span>
                ))}
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="process-section section-padding" id="process">
        <div className="section-heading">
          <span className="eyebrow">HOW WE BUILD</span>
          <h2>From a real problem to a product people use.</h2>
          <p>
            Every S3 product follows the same path. The dial turns one
            notch at a time, and nothing moves forward until the people
            it's built for say it works.
          </p>
        </div>

        <div className="process-grid">
          {stages.map((stage) => (
            <div className="process-step" key={stage[0]}>
              <span>{stage[0]}</span>
              <h3>{stage[1]}</h3>
            </div>
          ))}
        </div>

        <div className="stage-card">
          <span className="eyebrow">STAGE 04 / 06</span>
          <h3>Prove</h3>
          <p>
            We pilot with real users and real vendors, and measure
            whether everyday life actually got simpler.
          </p>
        </div>
      </section>

      <section className="solutions-section section-padding" id="solutions">
        <div className="section-heading">
          <span className="eyebrow">SOLUTIONS</span>
          <h2>We don't add AI to industries. We rebuild them around it.</h2>
          <p>
            From the farm to the front door, from a family's savings
            to a city's services, we bring intelligence into the
            systems people depend on.
          </p>
        </div>

        <div className="solutions-grid">
          {solutions.map((item) => (
            <article className="solution-card" key={item[0]}>
              <span>{item[0]}</span>
              <h3>{item[1]}</h3>
              <p>{item[2]}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="insights-section section-padding" id="insights">
        <span className="eyebrow">INSIGHTS</span>
        <h2>Ideas for a simpler, smarter everyday.</h2>
        <p>
          Technology articles, practical product thinking and delivery
          guidance from the S3 team.
        </p>

        <div className="insight-card">
          <span>PRODUCT THINKING · TECHNOLOGY · DELIVERY</span>
          <h3>Good technology should feel simple.</h3>
          <p>
            We explore how thoughtful design, trusted data and useful AI
            can make the systems around us work better.
          </p>
        </div>
      </section>

      <section className="careers-section section-padding" id="careers">
        <span className="eyebrow">CAREERS AT S3</span>
        <h2>Don't just start a career.<br />Build what's next. With us.</h2>
        <p>
          At S3 Datacom, you'll build AI-native platforms that people
          across industries use every day, with a team that invests
          in your growth from day one.
        </p>
        <Link to="/contact" className="primary-button">
          View open positions ↗
        </Link>
        <Link to="/contact" className="secondary-button">
          Training programme ↗
        </Link>
      </section>

      <section className="contact-section section-padding" id="contact">
        <div>
          <span className="eyebrow">CONTACT</span>
          <h2>Let's build something useful.</h2>
          <p>
            Have a problem worth solving or want to learn more about S3?
            Start a conversation with our team.
          </p>
        </div>

        <div className="contact-box">
          <h3>Connect. Integrate. Transform.</h3>
          <p>
            Tell us what you're working on and where technology could
            make a difference.
          </p>
          <a href="mailto:hello@s3datacomsolutions.com">
            Email our team ↗
          </a>
        </div>
      </section>
    </main>
  );
}

export default Home;
