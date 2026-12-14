import { Link } from 'react-router-dom';

export default function NotFound() {
  return (
    <div className="card empty-state">
      <h2>404 — Page Not Found</h2>
      <p>The page you are looking for does not exist or has been moved.</p>
      <Link to="/" className="btn btn-primary btn-sm">
        Return to Dashboard
      </Link>
    </div>
  );
}
