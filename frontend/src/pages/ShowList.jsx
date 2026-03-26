import { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { getMovieById } from '../services/movieService';
import { getAllShows, deleteShow } from '../services/showService';

function ShowList() {
  const { id } = useParams();
  const [movie, setMovie] = useState(null);
  const [shows, setShows] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchMovieAndShows();
  }, [id]);

  const fetchMovieAndShows = async () => {
    try {
      const movieRes = await getMovieById(id);
      setMovie(movieRes.data);
      
      const showsRes = await getAllShows();
      // Filter shows for this movie
      const movieShows = showsRes.data.filter(show => show.movie.id === parseInt(id));
      setShows(movieShows);
    } catch (error) {
      console.error('Error:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleDeleteShow = async (showId, showTime) => {
    if (window.confirm(`Are you sure you want to delete the show on ${new Date(showTime).toLocaleString()}? This will also delete all seats and bookings for this show.`)) {
      try {
        await deleteShow(showId);
        // Refresh list
        fetchMovieAndShows();
        alert('Show deleted successfully!');
      } catch (error) {
        alert('Error deleting show: ' + error.message);
      }
    }
  };

  if (loading) return <div>Loading...</div>;
  if (!movie) return <div>Movie not found</div>;

  return (
    <div>
      <h2>{movie.title} - Showtimes</h2>
      <div className="row">
        {shows.length === 0 ? (
          <p>No shows available for this movie.</p>
        ) : (
          shows.map(show => (
            <div key={show.id} className="col-md-4 mb-3">
              <div className="card">
                <div className="card-body">
                  <h5 className="card-title">{show.screenName}</h5>
                  <p className="card-text">
                    Time: {new Date(show.showTime).toLocaleString()}
                  </p>
                  <p className="card-text">Price: ${show.ticketPrice}</p>
                  <div className="d-flex justify-content-between">
                    <Link to={`/shows/${show.id}/seats`} className="btn btn-success btn-sm">
                      Select Seats
                    </Link>
                    <button 
                      onClick={() => handleDeleteShow(show.id, show.showTime)}
                      className="btn btn-danger btn-sm"
                    >
                      Delete
                    </button>
                  </div>
                </div>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
}

export default ShowList;