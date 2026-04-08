import { Link } from "react-router-dom";

function Navbar() {
  return (
    <header className="navbar">
      <div className="nav-row">
        <Link to="/" className="brand">
          Doctor Appointment Booking System
        </Link>
        <nav className="nav-links">
          <Link to="/doctors">Doctors</Link>
          <Link to="/login">Login</Link>
          <Link to="/register">Register</Link>
        </nav>
      </div>
    </header>
  );
}

export default Navbar;

