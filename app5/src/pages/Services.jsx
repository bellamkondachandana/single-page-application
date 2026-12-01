
function Services() {
  const services = [
    ["01", "AI-driven applications", "Intelligent applications that simplify everyday tasks and decisions."],
    ["02", "Digital platforms", "Modern digital platforms that connect people and businesses."],
    ["03", "Business automation", "Smart tools that reduce repetitive work and improve efficiency."],
    ["04", "Technology integration", "Connected systems that help information move smoothly."],
    ["05", "Business intelligence", "Useful insights that support better business decisions."],
    ["06", "Digital experiences", "Simple, accessible and user-friendly digital experiences."]
  ];

  return (
    <main className="inner-page">
      <span className="eyebrow">OUR SERVICES</span>
      <h1>Technology services for a connected world.</h1>
      <p className="inner-intro">
        We bring together intelligent applications, digital platforms
        and practical technology to solve real-world problems.
      </p>

      <div className="inner-grid">
        {services.map((service) => (
          <article className="build-card" key={service[0]}>
            <span className="card-number">{service[0]}</span>
            <h2>{service[1]}</h2>
            <p>{service[2]}</p>
          </article>
        ))}
      </div>
    </main>
  );
}

export default Services;
