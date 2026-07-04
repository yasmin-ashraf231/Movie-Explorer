import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { getMovieDetails, getImageUrl } from '../api/tmdb';
import { Loader, SectionTitle, FavoriteButton } from '../components/Shared';

const MovieDetails = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [movie, setMovie] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchDetails = async () => {
      try {
        const res = await getMovieDetails(id);
        setMovie(res.data);
      } catch (err) {
        setError("Failed to load movie details.");
      } finally {
        setLoading(false);
      }
    };
    fetchDetails();
  }, [id]);

  if (loading) return <Loader />;
  if (error) return <div className="alert alert-danger text-center">{error}</div>;
  if (!movie) return null;

  const trailer = movie.videos?.results.find(v => v.type === 'Trailer' && v.site === 'YouTube');
  const cast = movie.credits?.cast.slice(0, 6) || [];

  return (
    <div className="fade-in position-relative">
      {movie.backdrop_path && (
        <div className="hero-backdrop" style={{ backgroundImage: `url(${getImageUrl(movie.backdrop_path, 'original')})` }}></div>
      )}

      <button onClick={() => navigate(-1)} className="btn btn-outline-light mb-4 rounded-pill slide-up">
        <i className="bi bi-arrow-left me-2"></i>Back
      </button>

      <div className="row mb-5 slide-up">
        <div className="col-md-4 mb-4">
          <div className="position-relative">
            <img 
              src={getImageUrl(movie.poster_path, 'w500')} 
              alt={movie.title} 
              className="img-fluid rounded-4 shadow-lg w-100" 
            />
            <div style={{ position: 'absolute', top: '15px', right: '15px', transform: 'scale(1.5)' }}>
               <FavoriteButton movie={movie} />
            </div>
          </div>
        </div>
        <div className="col-md-8">
          <h1 className="fw-bold mb-2">{movie.title}</h1>
          <p className="text-muted fst-italic mb-4">{movie.tagline}</p>
          
          <div className="d-flex flex-wrap gap-2 mb-4">
            {movie.genres?.map(g => (
              <span key={g.id} className="badge rounded-pill bg-dark border" style={{ borderColor: 'var(--accent-purple)' }}>{g.name}</span>
            ))}
            <span className="badge rounded-pill bg-secondary border"><i className="bi bi-clock me-1"></i>{movie.runtime} min</span>
            <span className="badge rounded-pill bg-secondary border"><i className="bi bi-star-fill text-warning me-1"></i>{movie.vote_average.toFixed(1)}</span>
          </div>

          <h5 className="mb-3 text-info">Overview</h5>
          <p className="lead" style={{ fontSize: '1.1rem', lineHeight: '1.6' }}>{movie.overview}</p>

          <div className="row mt-4">
            <div className="col-6 col-sm-4 mb-3">
              <span className="text-muted d-block">Status</span>
              <strong>{movie.status}</strong>
            </div>
            <div className="col-6 col-sm-4 mb-3">
              <span className="text-muted d-block">Release Date</span>
              <strong>{movie.release_date}</strong>
            </div>
            <div className="col-6 col-sm-4 mb-3">
              <span className="text-muted d-block">Language</span>
              <strong>{movie.original_language?.toUpperCase()}</strong>
            </div>
          </div>
        </div>
      </div>

      {cast.length > 0 && (
        <div className="mb-5 slide-up" style={{ animationDelay: '0.2s' }}>
          <SectionTitle title="Top Cast" icon="people" />
          <div className="row">
            {cast.map(actor => (
              <div key={actor.id} className="col-6 col-md-4 col-lg-2 mb-4 text-center">
                <div className="glass-panel p-2 h-100">
                  {actor.profile_path ? (
                    <img src={getImageUrl(actor.profile_path, 'w185')} alt={actor.name} className="cast-img mb-2" />
                  ) : (
                    <div className="cast-img mb-2 d-flex align-items-center justify-content-center bg-secondary">
                      <i className="bi bi-person fs-1"></i>
                    </div>
                  )}
                  <h6 className="mb-0 text-truncate">{actor.name}</h6>
                  <small className="text-muted d-block text-truncate">{actor.character}</small>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {trailer && (
        <div className="slide-up" style={{ animationDelay: '0.4s' }}>
          <SectionTitle title="Trailer" icon="play-btn" />
          <div className="ratio ratio-16x9 rounded-4 overflow-hidden shadow-lg border" style={{ borderColor: 'var(--glass-border)' }}>
            <iframe 
              src={`https://www.youtube.com/embed/${trailer.key}`} 
              title="YouTube video player" 
              allowFullScreen>
            </iframe>
          </div>
        </div>
      )}
    </div>
  );
};

export default MovieDetails;