import { Link } from "react-router-dom";

function NotFound() {
  return (
    <section className="page-section">
      <h1>Page Not Found</h1>
      <p className="meta">The page you requested does not exist.</p>
      <Link className="button" to="/">
        Go Home
      </Link>
    </section>
  );
}

export default NotFound;

