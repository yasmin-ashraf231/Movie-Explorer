import { useFavorites } from '../context/FavoritesContext';
import { MovieCard, SectionTitle } from '../components/Shared';
import { Link } from 'react-router-dom';

const Favorites = () => {
  const { favorites } = useFavorites();

  return (
    <div className="fade-in">
      <SectionTitle title="Your Favorites" icon="heart-fill" />
      
      {favorites.length === 0 ? (
        <div className="text-center my-5 py-5 glass-panel slide-up">
          <i className="bi bi-heartbreak fs-1 text-muted mb-3 d-block"></i>
          <h4>No favorites yet</h4>
          <p className="text-muted">Start adding movies to your favorites list!</p>
          <Link to="/" className="btn btn-custom mt-2">Explore Movies</Link>
        </div>
      ) : (
        <div className="row mt-4">
          {favorites.map((movie, i) => (
            <MovieCard key={movie.id} movie={movie} index={i} />
          ))}
        </div>
      )}
    </div>
  );
};

export default Favorites;