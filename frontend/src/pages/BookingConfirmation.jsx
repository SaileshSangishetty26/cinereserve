import { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { getBookingById } from '../services/bookingService';

function BookingConfirmation() {
  const { bookingId } = useParams();
  const [booking, setBooking] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    fetchBooking();
  }, [bookingId]);

  const fetchBooking = async () => {
    try {
      const response = await getBookingById(bookingId);
      setBooking(response.data);
    } catch (err) {
      console.error('Error fetching booking:', err);
      setError('Failed to load booking details.');
    } finally {
      setLoading(false);
    }
  };

  const handleAddToCalendar = () => {
    // Placeholder: In a real app, you'd generate an .ics file or use a calendar API
    alert('Calendar integration coming soon!');
  };

  const handleDownloadPDF = () => {
    // Placeholder: In a real app, you'd generate a PDF ticket
    alert('PDF download coming soon!');
  };

  if (loading) return <div className="text-center mt-5">Loading your booking...</div>;
  if (error) return <div className="alert alert-danger mt-5">{error}</div>;
  if (!booking) return <div className="alert alert-warning mt-5">Booking not found</div>;

  // Format show date and time
  const showDate = booking.show?.showTime ? new Date(booking.show.showTime) : null;
  const formattedDate = showDate ? showDate.toLocaleDateString(undefined, { year: 'numeric', month: 'long', day: 'numeric' }) : 'N/A';
  const formattedTime = showDate ? showDate.toLocaleTimeString(undefined, { hour: '2-digit', minute: '2-digit' }) : 'N/A';
  const seatNumbers = booking.seats?.map(s => s.seatNumber).join(', ') || 'N/A';

  return (
    <div className="container py-4">
      <div className="row justify-content-center">
        <div className="col-md-8 col-lg-6">
          <div className="text-center mb-4">
            <div className="checkmark-circle">
              <span className="checkmark">✓</span>
            </div>
            <h2 className="mt-3">Booking Confirmed!</h2>
            <p className="text-muted">Thank you, {booking.customerName}!</p>
          </div>

          {/* Ticket Card */}
          <div className="card ticket-card shadow-lg">
            <div className="card-body p-4">
              <div className="text-center mb-3">
                <h4 className="movie-title">{booking.show?.movie?.title || 'Movie'}</h4>
                <div className="ticket-info mt-3">
                  <div className="row">
                    <div className="col-6">
                      <p className="mb-1"><strong>Date</strong></p>
                      <p>{formattedDate}</p>
                    </div>
                    <div className="col-6">
                      <p className="mb-1"><strong>Time</strong></p>
                      <p>{formattedTime}</p>
                    </div>
                  </div>
                  <div className="row mt-2">
                    <div className="col-6">
                      <p className="mb-1"><strong>Screen</strong></p>
                      <p>{booking.show?.screenName || 'N/A'}</p>
                    </div>
                    <div className="col-6">
                      <p className="mb-1"><strong>Seats</strong></p>
                      <p>{seatNumbers}</p>
                    </div>
                  </div>
                  <hr />
                  <div className="row">
                    <div className="col-6">
                      <p className="mb-1"><strong>Total Price</strong></p>
                      <p className="h5 text-success">${booking.totalPrice}</p>
                    </div>
                    <div className="col-6">
                      <p className="mb-1"><strong>Status</strong></p>
                      <p className={`badge ${booking.status === 'CONFIRMED' ? 'bg-success' : 'bg-danger'}`}>
                        {booking.status}
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Action Buttons */}
          <div className="d-flex justify-content-between gap-3 mt-4">
            <button className="btn btn-outline-primary w-50" onClick={handleAddToCalendar}>
              📅 Add to Calendar
            </button>
            <button className="btn btn-outline-secondary w-50" onClick={handleDownloadPDF}>
              📄 Download as PDF
            </button>
          </div>

          {/* Email Message */}
          <div className="alert alert-info mt-4 text-center">
            <p className="mb-0">
              A confirmation email with your ticket details has been sent to your registered address.
            </p>
          </div>

          {/* Navigation Button */}
          <div className="text-center mt-4">
            <Link to="/my-bookings" className="btn btn-primary">
              View My Bookings
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}

export default BookingConfirmation;