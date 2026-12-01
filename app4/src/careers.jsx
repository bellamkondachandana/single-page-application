
import { Link } from "react-router-dom";

function Careers() {
  return (
    <section className="page">
      <span className="eyebrow">CAREERS AT S3</span>

      <div className="glass-card career-card">
        <h1>Don't just start a career. Build what's next. With us.</h1>

        <p>
          At S3 Datacom, you can build AI-powered platforms
          and develop your technical skills with our team.
        </p>

        <Link to="/contact" className="button">
          View Open Positions ↗
        </Link>
      </div>
    </section>
  );
}

export default Careers;
