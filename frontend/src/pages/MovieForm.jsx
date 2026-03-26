import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { createMovie } from '../services/movieService';

function MovieForm() {
  const navigate = useNavigate();
  const [movie, setMovie] = useState({
    title: '',
    genre: '',
    duration: 120,
    description: '',
    posterUrl: '',
    posterImage: '',
    releaseDate: ''
  });
  const [imagePreview, setImagePreview] = useState(null);
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    setMovie({
      ...movie,
      [e.target.name]: e.target.value
    });
  };

  const handleImageChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setImagePreview(reader.result);
        setMovie({
          ...movie,
          posterImage: reader.result
        });
      };
      reader.readAsDataURL(file);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      await createMovie(movie);
      alert('Movie added successfully!');
      navigate('/');
    } catch (error) {
      alert('Error adding movie: ' + error.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="row">
      <div className="col-md-6 offset-md-3">
        <h2>Add New Movie</h2>
        <form onSubmit={handleSubmit}>
          <div className="mb-3">
            <label className="form-label">Title</label>
            <input 
              type="text" 
              className="form-control"
              name="title"
              value={movie.title}
              onChange={handleChange}
              required
            />
          </div>
          
          <div className="mb-3">
            <label className="form-label">Genre</label>
            <input 
              type="text" 
              className="form-control"
              name="genre"
              value={movie.genre}
              onChange={handleChange}
            />
          </div>
          
          <div className="mb-3">
            <label className="form-label">Duration (minutes)</label>
            <input 
              type="number" 
              className="form-control"
              name="duration"
              value={movie.duration}
              onChange={handleChange}
              required
            />
          </div>
          
          <div className="mb-3">
            <label className="form-label">Description</label>
            <textarea 
              className="form-control"
              name="description"
              rows="4"
              value={movie.description}
              onChange={handleChange}
            />
          </div>
          
          <div className="mb-3">
            <label className="form-label">Upload Poster Image (optional)</label>
            <input 
              type="file" 
              className="form-control"
              accept="image/*"
              onChange={handleImageChange}
            />
            {imagePreview && (
              <div className="mt-2">
                <img src={imagePreview} alt="Preview" style={{ maxWidth: '200px', maxHeight: '200px' }} />
              </div>
            )}
          </div>
          
          <div className="mb-3">
            <label className="form-label">Or Poster URL (optional)</label>
            <input 
              type="url" 
              className="form-control"
              name="posterUrl"
              value={movie.posterUrl}
              onChange={handleChange}
              placeholder="https://..."
            />
          </div>
          
          <div className="mb-3">
            <label className="form-label">Release Date</label>
            <input 
              type="date" 
              className="form-control"
              name="releaseDate"
              value={movie.releaseDate}
              onChange={handleChange}
            />
          </div>
          
          <button type="submit" className="btn btn-primary" disabled={loading}>
            {loading ? 'Adding...' : 'Add Movie'}
          </button>
        </form>
      </div>
    </div>
  );
}

export default MovieForm;