
const products = [
  {
    title: "Everyday Life, Simplified",
    description:
      "AI applications that make finding, comparing and deciding easier.",
    tags: "AI Search | Personalised | Mobile First"
  },
  {
    title: "Vendors, Empowered",
    description:
      "Digital tools that help independent businesses grow.",
    tags: "Digital Storefronts | AI Assistants"
  },
  {
    title: "Communities, Connected",
    description:
      "Platforms connecting citizens, consumers and local businesses.",
    tags: "Trusted Networks | Local Discovery"
  }
];

function WhatWeBuild() {
  return (
    <section className="page">
      <span className="eyebrow">WHAT WE BUILD</span>
      <h1>Technology for a more connected everyday.</h1>

      <div className="card-grid">
        {products.map((item, index) => (
          <div className="glass-card" key={index}>
            <span className="number">0{index + 1} / 03</span>
            <div className="chip-icon">0{index + 1}</div>
            <h2>{item.title}</h2>
            <p>{item.description}</p>
            <div className="tags">{item.tags}</div>
          </div>
        ))}
      </div>
    </section>
  );
}

export default WhatWeBuild;
