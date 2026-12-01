
function About() {
  return (
    <main className="inner-page">
      <span className="eyebrow">ABOUT S3 DATACOM</span>
      <h1>Technology. With people at its center.</h1>
      <p className="inner-intro">
        We believe technology should bring people and businesses closer.
        Our goal is to create useful digital products that make everyday
        life simpler and business more connected.
      </p>

      <div className="inner-grid">
        <article className="build-card">
          <span className="eyebrow">OUR PURPOSE</span>
          <h2>Make technology useful.</h2>
          <p>We focus on solving real problems through thoughtful technology.</p>
        </article>
        <article className="build-card">
          <span className="eyebrow">OUR APPROACH</span>
          <h2>People come first.</h2>
          <p>We listen, understand and build products around real human needs.</p>
        </article>
        <article className="build-card">
          <span className="eyebrow">OUR FUTURE</span>
          <h2>Build what's next.</h2>
          <p>We use intelligence and connectivity to create better experiences.</p>
        </article>
      </div>
    </main>
  );
}

export default About;
