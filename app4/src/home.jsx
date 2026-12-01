
import { Link } from "react-router-dom";

function Home() {
  return (
    <section className="hero">
      <div>
        <span className="eyebrow">
          TECHNOLOGY. WITH PEOPLE AT ITS CENTER.
        </span>

        <h1>
          Technology that brings <span>people</span> and business closer.
        </h1>

        <p>
          We build AI-driven applications that simplify everyday life
          for citizens and give independent businesses digital strength.
        </p>

        <div className="hero-buttons">
          <Link to="/build" className="button">
            See What We Build ↗
          </Link>

          <Link to="/process" className="button secondary">
            How We Build ↓
          </Link>
        </div>
      </div>

      <div className="hero-art">
        <div className="orbit orbit-one"></div>
        <div className="orbit orbit-two"></div>
        <div className="orbit orbit-three"></div>
        <div className="core">S3</div>
      </div>
    </section>
  );
}

export default Home;
