import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { getAllMovies, deleteMovie } from '../services/movieService';

function MovieList() {
  const [movies, setMovies] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    fetchMovies();
  }, []);

  const fetchMovies = async () => {
    try {
      setError(null);
      const response = await getAllMovies();
      const movieData = response?.data;
      setMovies(Array.isArray(movieData) ? movieData : []);
    } catch (err) {
      console.error('Error fetching movies:', err);
      setError('Failed to load movies. Please try again.');
      setMovies([]);
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (id, title) => {
    if (window.confirm(`Are you sure you want to delete "${title}"? This will also remove all its shows and bookings.`)) {
      try {
        await deleteMovie(id);
        await fetchMovies();
        alert('Movie deleted successfully!');
      } catch (err) {
        alert('Error deleting movie: ' + err.message);
      }
    }
  };

  if (loading) return <div className="text-center mt-5">Loading movies...</div>;
  if (error) return <div className="alert alert-danger mt-5">{error}</div>;
  if (!Array.isArray(movies)) return <div className="alert alert-warning">Movies data is invalid.</div>;

  return (
    <div>
      <h2>Now Showing</h2>
      {movies.length === 0 ? (
        <div className="alert alert-info mt-4">
          No movies available. Click <strong>Admin → Add Movie</strong> to add one.
        </div>
      ) : (
        <div className="row">
          {movies.map(movie => (
            <div key={movie.id} className="col-md-3 mb-4">
              <div className="card h-100">
                <img 
                  src={movie.posterImage || movie.posterUrl || 'https://via.placeholder.com/300x450'} 
                  className="card-img-top" 
                  alt={movie.title}
                  style={{ height: '300px', objectFit: 'cover' }}
                  onError={(e) => { e.target.src = 'https://via.placeholder.com/300x450'; }}
                />
                <div className="card-body">
                  <h5 className="card-title">{movie.title}</h5>
                  <p className="card-text">{movie.genre} | {movie.duration} min</p>
                  <div className="d-flex justify-content-between align-items-center">
                    <Link to={`/movies/${movie.id}`} className="btn btn-primary btn-sm">
                      View Shows
                    </Link>
                    <button 
                      onClick={() => handleDelete(movie.id, movie.title)}
                      className="btn btn-danger btn-sm"
                    >
                      Delete
                    </button>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default MovieList;