
import { Link, NavLink } from "react-router-dom";

function Navbar() {
  return (
    <header className="Navbar">
      <Link to="/" className="brand">
        <span className="logo">S3</span>
        <span>
          <b>S3 DATACOM SOLUTIONS</b>
          <small>CONNECT · INTEGRATE · TRANSFORM</small>
        </span>
      </Link>

      <nav>
        <NavLink to="/">Home</NavLink>
        <NavLink to="/build">What We Build</NavLink>
        <NavLink to="/process">How We Build</NavLink>
        <NavLink to="/solutions">Solutions</NavLink>
        <NavLink to="/insights">Insights</NavLink>
        <NavLink to="/careers">Careers</NavLink>
        <NavLink to="/contact">Contact</NavLink>
      </nav>
    </header>
  );
}

export default Navbar;
