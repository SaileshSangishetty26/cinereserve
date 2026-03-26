import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { getAllMovies } from '../services/movieService';
import { createShow } from '../services/showService';

function ShowForm() {
  const navigate = useNavigate();
  const [movies, setMovies] = useState([]);
  const [show, setShow] = useState({
    movie: { id: '' },
    showTime: '',
    totalSeats: 100,
    ticketPrice: 10,
    screenName: 'Screen 1'
  });

  useEffect(() => {
    fetchMovies();
  }, []);

  const fetchMovies = async () => {
    try {
      const response = await getAllMovies();
      setMovies(response.data);
    } catch (error) {
      console.error('Error fetching movies:', error);
    }
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    if (name === 'movieId') {
      setShow({
        ...show,
        movie: { id: parseInt(value) }
      });
    } else {
      setShow({
        ...show,
        [name]: value
      });
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await createShow(show);
      alert('Show added successfully!');
      navigate('/');
    } catch (error) {
      alert('Error adding show: ' + error.message);
    }
  };

  return (
    <div className="row">
      <div className="col-md-6 offset-md-3">
        <h2>Add New Show</h2>
        <form onSubmit={handleSubmit}>
          <div className="mb-3">
            <label className="form-label">Movie</label>
            <select 
              className="form-control"
              name="movieId"
              value={show.movie.id}
              onChange={handleChange}
              required
            >
              <option value="">Select Movie</option>
              {movies.map(movie => (
                <option key={movie.id} value={movie.id}>
                  {movie.title}
                </option>
              ))}
            </select>
          </div>
          
          <div className="mb-3">
            <label className="form-label">Show Time</label>
            <input 
              type="datetime-local" 
              className="form-control"
              name="showTime"
              value={show.showTime}
              onChange={handleChange}
              required
            />
          </div>
          
          <div className="mb-3">
            <label className="form-label">Screen Name</label>
            <input 
              type="text" 
              className="form-control"
              name="screenName"
              value={show.screenName}
              onChange={handleChange}
            />
          </div>
          
          <div className="mb-3">
            <label className="form-label">Total Seats</label>
            <input 
              type="number" 
              className="form-control"
              name="totalSeats"
              value={show.totalSeats}
              onChange={handleChange}
            />
          </div>
          
          <div className="mb-3">
            <label className="form-label">Ticket Price ($)</label>
            <input 
              type="number" 
              step="0.01"
              className="form-control"
              name="ticketPrice"
              value={show.ticketPrice}
              onChange={handleChange}
            />
          </div>
          
          <button type="submit" className="btn btn-primary">Add Show</button>
        </form>
      </div>
    </div>
  );
}

export default ShowForm;