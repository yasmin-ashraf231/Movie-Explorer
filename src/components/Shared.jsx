import { Link } from 'react-router-dom';
import { useFavorites } from '../context/FavoritesContext';
import { getImageUrl } from '../api/tmdb';

export const Loader = () => (
  <div className="d-flex justify-content-center align-items-center my-5 fade-in">
    <div className="spinner-border text-info" role="status">
      <span className="visually-hidden">Loading...</span>
    </div>
  </div>
);

export const SkeletonCard = () => (
  <div className="col-6 col-md-4 col-lg-3 mb-4 slide-up">
    <div className="glass-panel p-2 h-100">
      <div className="skeleton w-100 mb-2" style={{ height: '300px' }}></div>
      <div className="skeleton w-75 mb-2" style={{ height: '20px' }}></div>
      <div className="skeleton w-50" style={{ height: '15px' }}></div>
    </div>
  </div>
);

export const FavoriteButton = ({ movie }) => {
  const { toggleFavorite, isFavorite } = useFavorites();
  const fav = isFavorite(movie.id);

  const handleFavorite = (e) => {
    e.preventDefault();
    e.stopPropagation();
    toggleFavorite(movie);
  };

  return (
    <button className={`fav-btn ${fav ? 'active' : ''}`} onClick={handleFavorite}>
      <i className={`bi bi-heart${fav ? '-fill' : ''}`}></i>
    </button>
  );
};

export const RatingBadge = ({ rating }) => (
  <div className="rating-badge">
    <i className="bi bi-star-fill text-warning me-1"></i>
    {rating ? rating.toFixed(1) : 'NR'}
  </div>
);

export const MovieCard = ({ movie, index }) => (
  <div className="col-6 col-md-4 col-lg-3 mb-4 slide-up" style={{ animationDelay: `${index * 0.1}s` }}>
    <Link to={`/movie/${movie.id}`} className="text-decoration-none">
      <div className="movie-card glass-panel text-white">
        <FavoriteButton movie={movie} />
        <RatingBadge rating={movie.vote_average} />
        <div className="card-img-wrapper">
          {movie.poster_path ? (
             <img src={getImageUrl(movie.poster_path)} className="card-img-top" alt={movie.title} loading="lazy" />
          ) : (
             <div className="card-img-top d-flex align-items-center justify-content-center bg-secondary" style={{height: '350px'}}>
               <i className="bi bi-film fs-1"></i>
             </div>
          )}
        </div>
        <div className="p-3">
          <h6 className="text-truncate mb-1">{movie.title}</h6>
          <small className="text-muted">{movie.release_date ? movie.release_date.split('-')[0] : 'Unknown'}</small>
        </div>
      </div>
    </Link>
  </div>
);

export const SectionTitle = ({ title, icon }) => (
  <h3 className="mb-4 d-flex align-items-center text-white fade-in">
    <i className={`bi bi-${icon} me-2`} style={{ color: 'var(--accent-orange)' }}></i>
    {title}
  </h3>
);