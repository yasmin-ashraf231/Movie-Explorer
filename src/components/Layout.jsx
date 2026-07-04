import { useEffect } from 'react';
import { Link, NavLink, Outlet, useLocation } from 'react-router-dom';
import { useFavorites } from '../context/FavoritesContext';

const ScrollToTop = () => {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);
  return null;
};

const Navbar = () => {
  const { favorites } = useFavorites();

  return (
    <nav className="navbar navbar-expand-lg navbar-dark custom-navbar sticky-top py-3">
      <div className="container">
        <Link className="navbar-brand fw-bold fs-4" to="/">
          <span style={{ color: 'var(--accent-cyan)' }}>Movie</span>Explorer
        </Link>
        <button className="navbar-toggler border-0 shadow-none" type="button" data-bs-toggle="collapse" data-bs-toggle="collapse" data-bs-target="#navbarNav">
          <i className="bi bi-list fs-2"></i>
        </button>
        <div className="collapse navbar-collapse" id="navbarNav">
          <ul className="navbar-nav ms-auto align-items-center">
            <li className="nav-item">
              <NavLink className="nav-link px-3" to="/">Home</NavLink>
            </li>
            <li className="nav-item">
              <NavLink className="nav-link px-3" to="/search">
                <i className="bi bi-search me-1"></i> Search
              </NavLink>
            </li>
            <li className="nav-item">
              <NavLink className="nav-link px-3" to="/favorites">
                Favorites
                {favorites.length > 0 && (
                  <span className="badge bg-danger rounded-pill ms-2">{favorites.length}</span>
                )}
              </NavLink>
            </li>
          </ul>
        </div>
      </div>
    </nav>
  );
};

const Footer = () => (
  <footer className="text-center py-4 mt-5 border-top" style={{ borderColor: 'var(--glass-border)' }}>
    <div className="container">
      <p className="text-muted mb-0">© {new Date().getFullYear()} Movie Explorer. Modern UI/UX.</p>
    </div>
  </footer>
);

const Layout = () => (
  <div className="d-flex flex-column min-vh-100 fade-in">
    <ScrollToTop />
    <Navbar />
    <main className="flex-grow-1 container py-4">
      <Outlet />
    </main>
    <Footer />
  </div>
);

export default Layout;