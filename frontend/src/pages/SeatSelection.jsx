import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { getAvailableSeats } from '../services/showService';
import { createBooking } from '../services/bookingService';

function SeatSelection() {
  const { showId } = useParams();
  const navigate = useNavigate();
  const [seats, setSeats] = useState([]);
  const [selectedSeats, setSelectedSeats] = useState([]);
  const [customerName, setCustomerName] = useState('');
  const [customerEmail, setCustomerEmail] = useState('');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchSeats();
  }, [showId]);

  const fetchSeats = async () => {
    try {
      const response = await getAvailableSeats(showId);
      setSeats(response.data);
    } catch (error) {
      console.error('Error fetching seats:', error);
    } finally {
      setLoading(false);
    }
  };

  const toggleSeat = (seat) => {
    if (seat.booked) return;
    
    setSelectedSeats(prev => {
      const isSelected = prev.some(s => s.id === seat.id);
      if (isSelected) {
        return prev.filter(s => s.id !== seat.id);
      } else {
        return [...prev, seat];
      }
    });
  };

  const handleBooking = async () => {
    if (!customerName || !customerEmail || selectedSeats.length === 0) {
      alert('Please fill all details and select seats');
      return;
    }

    try {
      const bookingData = {
        showId: parseInt(showId),
        seatIds: selectedSeats.map(s => s.id),
        customerName,
        customerEmail
      };
      
      const response = await createBooking(bookingData);
      navigate(`/booking/confirm/${response.data.id}`);
    } catch (error) {
      alert('Booking failed: ' + error.message);
    }
  };

  // Group seats by row for display
  const seatsByRow = seats.reduce((acc, seat) => {
    const row = seat.seatNumber.charAt(0);
    if (!acc[row]) acc[row] = [];
    acc[row].push(seat);
    return acc;
  }, {});

  if (loading) return <div>Loading seats...</div>;

  return (
    <div>
      <h2>Select Seats</h2>
      <div className="row">
        <div className="col-md-8">
          <div className="screen-indicator bg-secondary text-white text-center p-2 mb-4">
            SCREEN
          </div>
          
          {Object.keys(seatsByRow).sort().map(row => (
            <div key={row} className="mb-3">
              <strong>Row {row}: </strong>
              {seatsByRow[row].map(seat => (
                <button
                  key={seat.id}
                  className={`btn btn-sm m-1 ${
                    seat.booked ? 'btn-secondary disabled' : 
                    selectedSeats.some(s => s.id === seat.id) ? 'btn-success' : 'btn-outline-primary'
                  }`}
                  onClick={() => toggleSeat(seat)}
                  style={{ width: '50px' }}
                >
                  {seat.seatNumber}
                </button>
              ))}
            </div>
          ))}
        </div>
        
        <div className="col-md-4">
          <div className="card">
            <div className="card-body">
              <h5>Booking Details</h5>
              <p>Selected Seats: {selectedSeats.length}</p>
              <p>Total Price: ${selectedSeats.length * 12.50}</p>
              
              <div className="mb-3">
                <label className="form-label">Your Name</label>
                <input 
                  type="text" 
                  className="form-control"
                  value={customerName}
                  onChange={(e) => setCustomerName(e.target.value)}
                />
              </div>
              
              <div className="mb-3">
                <label className="form-label">Email</label>
                <input 
                  type="email" 
                  className="form-control"
                  value={customerEmail}
                  onChange={(e) => setCustomerEmail(e.target.value)}
                />
              </div>
              
              <button 
                className="btn btn-primary w-100"
                onClick={handleBooking}
                disabled={selectedSeats.length === 0}
              >
                Confirm Booking
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default SeatSelection;