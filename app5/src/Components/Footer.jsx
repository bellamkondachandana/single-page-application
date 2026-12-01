
import { Link } from "react-router-dom";

function Footer() {
  return (
    <footer className="footer">
      <div className="footer-content">
        <div>
          <h2>S3 DATACOM SOLUTIONS</h2>
          <p>Technology Solutions for a Better Future</p>
          <span>INTELLIGENCE · CONNECTIVITY · TRUST</span>
        </div>

        <div className="footer-links">
          <h3>Explore</h3>
          <Link to="/">Home</Link>
          <Link to="/about">About</Link>
          <Link to="/services">Services</Link>
          <Link to="/contact">Contact</Link>
        </div>

        <div className="footer-links">
          <h3>Connect</h3>
          <a href="mailto:hello@s3datacomsolutions.com">Email our team</a>
          <a href="https://www.s3datacomsolutions.com/" target="_blank" rel="noreferrer">
            Official Website ↗
          </a>
        </div>
      </div>

      <div className="footer-bottom">
        © 2026 S3 Datacom Solutions. All Rights Reserved.
      </div>
    </footer>
  );
}

export default Footer;
