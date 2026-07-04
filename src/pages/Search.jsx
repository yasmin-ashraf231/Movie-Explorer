import { useState, useEffect } from 'react';
import { searchMovies } from '../api/tmdb';
import { MovieCard, SkeletonCard, SectionTitle } from '../components/Shared';

const Search = () => {
  const [query, setQuery] = useState('');
  const [results, setResults] = useState([]);
  const [loading, setLoading] = useState(false);
  const [searched, setSearched] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => {
      if (query.trim()) handleSearch();
      else { setResults([]); setSearched(false); }
    }, 500);
    return () => clearTimeout(timer);
  }, [query]);

  const handleSearch = async () => {
    if (!query.trim()) return;
    setLoading(true);
    setSearched(true);
    try {
      const res = await searchMovies(query);
      setResults(res.data.results);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="fade-in">
      <div className="row justify-content-center mb-5 slide-up">
        <div className="col-md-8">
          <div className="input-group glass-panel p-2 rounded-pill">
            <span className="input-group-text bg-transparent border-0 text-white">
              <i className="bi bi-search"></i>
            </span>
            <input
              type="text"
              className="form-control bg-transparent border-0 text-white shadow-none"
              placeholder="Search for a movie..."
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              style={{ paddingLeft: 0 }}
            />
          </div>
        </div>
      </div>

      {searched && <SectionTitle title={`Results for "${query}"`} icon="film" />}
      
      <div className="row">
        {loading ? (
          Array(8).fill(0).map((_, i) => <SkeletonCard key={i} />)
        ) : searched && results.length === 0 ? (
          <div className="text-center mt-5 text-muted">
            <i className="bi bi-emoji-frown fs-1"></i>
            <p className="mt-3 fs-5">No movies found matching your search.</p>
          </div>
        ) : (
          results.map((m, i) => <MovieCard key={m.id} movie={m} index={i} />)
        )}
      </div>
    </div>
  );
};

export default Search;