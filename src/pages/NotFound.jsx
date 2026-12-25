import { Link } from "react-router";

function NotFound() {
  return (
    <section className="not-found-card">
      <h1 className="empty-title">404 - Page Not Found</h1>
      <p className="empty-copy">The page you are looking for does not exist.</p>
      <Link to="/" className="btn btn-primary">Go back home</Link>
    </section>
  );
}

export default NotFound;
