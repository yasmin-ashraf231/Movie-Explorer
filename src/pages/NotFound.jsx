import { Link } from 'react-router-dom';

const NotFound = () => (
  <div className="d-flex flex-column align-items-center justify-content-center text-center fade-in" style={{ minHeight: '60vh' }}>
    <h1 className="display-1 fw-bold" style={{ color: 'var(--accent-purple)' }}>404</h1>
    <h3 className="mb-4">Page Not Found</h3>
    <p className="text-muted mb-4">The page you are looking for doesn't exist or has been moved.</p>
    <Link to="/" className="btn btn-custom px-4 py-2">Return Home</Link>
  </div>
);

export default NotFound;