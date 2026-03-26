import { useState, useEffect } from 'react';
import { getBookingsByEmail, cancelBooking } from '../services/bookingService';
import { useAuth } from '../context/AuthContext';

function BookingHistory() {
  const { user } = useAuth();
  const [bookings, setBookings] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    if (user) {
      fetchBookings();
    }
  }, [user]);

  const fetchBookings = async () => {
    setLoading(true);
    try {
      const response = await getBookingsByEmail(user.email);
      setBookings(response.data);
    } catch (err) {
      console.error('Error fetching bookings:', err);
      setError('Failed to load bookings.');
    } finally {
      setLoading(false);
    }
  };

  const handleCancel = async (bookingId) => {
    if (window.confirm('Are you sure you want to cancel this booking?')) {
      try {
        await cancelBooking(bookingId);
        fetchBookings(); // Refresh list
      } catch (err) {
        alert('Cancellation failed');
      }
    }
  };

  if (loading) return <div>Loading...</div>;
  if (error) return <div className="alert alert-danger">{error}</div>;

  return (
    <div>
      <h2>My Bookings</h2>
      {bookings.length === 0 ? (
        <p>You have no bookings.</p>
      ) : (
        <div className="row">
          {bookings.map(booking => (
            <div key={booking.id} className="col-md-6 mb-3">
              <div className={`card ${booking.status === 'CANCELLED' ? 'border-danger' : ''}`}>
                <div className="card-body">
                  <h5 className="card-title">{booking.show?.movie?.title}</h5>
                  <p className="card-text">
                    <strong>Date:</strong> {new Date(booking.show?.showTime).toLocaleDateString()}<br/>
                    <strong>Time:</strong> {new Date(booking.show?.showTime).toLocaleTimeString()}<br/>
                    <strong>Screen:</strong> {booking.show?.screenName}<br/>
                    <strong>Seats:</strong> {booking.seats?.map(s => s.seatNumber).join(', ')}<br/>
                    <strong>Total:</strong> ${booking.totalPrice}<br/>
                    <strong>Status:</strong> 
                    <span className={booking.status === 'CANCELLED' ? 'text-danger' : 'text-success'}>
                      {booking.status}
                    </span>
                  </p>
                  {booking.status !== 'CANCELLED' && (
                    <button 
                      className="btn btn-danger btn-sm"
                      onClick={() => handleCancel(booking.id)}
                    >
                      Cancel Booking
                    </button>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default BookingHistory;