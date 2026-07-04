import { useState, useEffect } from 'react';
import { getTrending, getPopular, getTopRated } from '../api/tmdb';
import { MovieCard, SkeletonCard, SectionTitle } from '../components/Shared';

const Home = () => {
  const [data, setData] = useState({ trending: [], popular: [], topRated: [] });
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const [trendingRes, popularRes, topRatedRes] = await Promise.all([
          getTrending(),
          getPopular(),
          getTopRated()
        ]);
        setData({
          trending: trendingRes.data.results.slice(0, 8),
          popular: popularRes.data.results.slice(0, 4),
          topRated: topRatedRes.data.results.slice(0, 4)
        });
      } catch (err) {
        setError("Failed to fetch movies. Check your internet or API key.");
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, []);

  if (error) return <div className="alert alert-danger text-center mt-5">{error}</div>;

  const Skeletons = () => Array(4).fill(0).map((_, i) => <SkeletonCard key={i} />);

  return (
    <div className="fade-in">
      {/* Hero Section */}
      <div className="glass-panel p-5 mb-5 text-center position-relative overflow-hidden slide-up">
        {/* // Add hero-background.jpg here as a background if desired */}
        <h1 className="display-4 fw-bold mb-3">Discover The Best Movies</h1>
        <p className="lead text-muted mb-4">Explore trending, popular, and top-rated cinema.</p>
        <button className="btn btn-custom px-4 py-2 fw-bold" onClick={() => window.scrollTo({top: 500, behavior: 'smooth'})}>
          Start Exploring
        </button>
      </div>

      <SectionTitle title="Trending This Week" icon="fire" />
      <div className="row mb-5">
        {loading ? <Skeletons /> : data.trending.map((m, i) => <MovieCard key={m.id} movie={m} index={i} />)}
      </div>

      <SectionTitle title="Popular Right Now" icon="stars" />
      <div className="row mb-5">
        {loading ? <Skeletons /> : data.popular.map((m, i) => <MovieCard key={m.id} movie={m} index={i} />)}
      </div>

      <SectionTitle title="Top Rated Classics" icon="trophy" />
      <div className="row mb-5">
        {loading ? <Skeletons /> : data.topRated.map((m, i) => <MovieCard key={m.id} movie={m} index={i} />)}
      </div>
    </div>
  );
};

export default Home;