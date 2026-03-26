import { BrowserRouter, Routes, Route, Link } from 'react-router-dom';
import 'bootstrap/dist/css/bootstrap.min.css';
import 'bootstrap/dist/js/bootstrap.bundle.min.js';
import './styles/custom.css';
import { AuthProvider, useAuth } from './context/AuthContext';
import ThemeToggle from './components/ThemeToggle';
import MovieList from './pages/MovieList';
import MovieForm from './pages/MovieForm';
import ShowList from './pages/ShowList';
import ShowForm from './pages/ShowForm';
import SeatSelection from './pages/SeatSelection';
import BookingHistory from './pages/BookingHistory';
import BookingConfirmation from './pages/BookingConfirmation';
import Login from './pages/Login';
import Register from './pages/Register';
import { Navigate } from 'react-router-dom';

function PrivateRoute({ children }) {
  const { user } = useAuth();
  return user ? children : <Navigate to="/login" />;
}

function NavBar() {
  const { user, logout } = useAuth();
  return (
    <nav className="navbar navbar-expand-lg navbar-dark bg-dark">
      <div className="container">
        <Link className="navbar-brand d-flex align-items-center" to="/">
          <img src="/logo.png" alt="CineReserve Logo" className="navbar-logo me-2" />
          <div className="brand-text">
            <span className="brand-main">CineReserve</span>
            <span className="brand-tagline">YOURSEAT.YOURMOVIE.BOOKED.</span>
          </div>
        </Link>

        <div className="collapse navbar-collapse">
          <ul className="navbar-nav me-auto">
            <li className="nav-item">
              <Link className="nav-link" to="/">Movies</Link>
            </li>
            {user && (
              <li className="nav-item">
                <Link className="nav-link" to="/my-bookings">My Bookings</Link>
              </li>
            )}
            <li className="nav-item dropdown">
              <Link className="nav-link dropdown-toggle" data-bs-toggle="dropdown">Admin</Link>
              <ul className="dropdown-menu">
                <li><Link className="dropdown-item" to="/admin/movies/new">Add Movie</Link></li>
                <li><Link className="dropdown-item" to="/admin/shows/new">Add Show</Link></li>
              </ul>
            </li>
          </ul>

          <div className="d-flex align-items-center">
            <ThemeToggle />
            {user ? (
              <>
                <span className="text-light mx-3">Hello, {user.name}</span>
                <button className="btn btn-outline-light btn-sm" onClick={logout}>Logout</button>
              </>
            ) : (
              <Link to="/login" className="btn btn-outline-light btn-sm ms-2">Login</Link>
            )}
          </div>
        </div>
      </div>
    </nav>
  );
}

function AppContent() {
  const { loading } = useAuth();
  if (loading) return <div className="text-center mt-5">Loading...</div>;

  return (
    <>
      <NavBar />
      <div className="container mt-4">
        <Routes>
          <Route path="/" element={<MovieList />} />
          <Route path="/movies/:id" element={<ShowList />} />
          <Route path="/shows/:showId/seats" element={<SeatSelection />} />
          <Route path="/booking/confirm/:bookingId" element={<BookingConfirmation />} />
          <Route
            path="/my-bookings"
            element={
              <PrivateRoute>
                <BookingHistory />
              </PrivateRoute>
            }
          />
          <Route path="/admin/movies/new" element={<MovieForm />} />
          <Route path="/admin/shows/new" element={<ShowForm />} />
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />
        </Routes>
      </div>
    </>
  );
}

function App() {
  return (
    <BrowserRouter>
      <AuthProvider>
        <AppContent />
      </AuthProvider>
    </BrowserRouter>
  );
}

export default App;