
const solutions = [
  ["Commerce & Local Discovery", "Help people discover trusted services and local vendors."],
  ["AI-Powered Experiences", "Create intelligent digital experiences for human needs."],
  ["Connected Communities", "Connect citizens, consumers and businesses."],
  ["Business Intelligence", "Help businesses make better decisions using technology."]
];

function Solutions() {
  return (
    <section className="page">
      <span className="eyebrow">OUR SOLUTIONS</span>
      <h1>We rebuild industries around AI.</h1>

      <div className="card-grid">
        {solutions.map((item, index) => (
          <div className="glass-card" key={index}>
            <span className="number">0{index + 1}</span>
            <h2>{item[0]}</h2>
            <p>{item[1]}</p>
          </div>
        ))}
      </div>
    </section>
  );
}

export default Solutions;
