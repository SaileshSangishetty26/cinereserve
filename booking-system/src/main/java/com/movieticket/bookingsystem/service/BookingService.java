package com.movieticket.bookingsystem.service;

import com.movieticket.bookingsystem.dto.BookingRequest;
import com.movieticket.bookingsystem.model.Booking;
import com.movieticket.bookingsystem.model.Seat;
import com.movieticket.bookingsystem.model.Show;
import com.movieticket.bookingsystem.repository.BookingRepository;
import com.movieticket.bookingsystem.repository.SeatRepository;
import com.movieticket.bookingsystem.repository.ShowRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import java.time.LocalDateTime;
import java.util.List;

@Service
public class BookingService {
    @Autowired
    private BookingRepository bookingRepository;
    @Autowired
    private ShowRepository showRepository;
    @Autowired
    private SeatRepository seatRepository;

    public List<Booking> getAllBookings() {
        return bookingRepository.findAll();
    }

    public List<Booking> getBookingsByEmail(String email) {
        return bookingRepository.findByCustomerEmail(email);
    }

    public Booking getBookingById(Long id) {
        return bookingRepository.findById(id).orElse(null);
    }

    @Transactional
    public Booking createBooking(BookingRequest request) {
        Show show = showRepository.findById(request.getShowId())
                .orElseThrow(() -> new RuntimeException("Show not found"));

        List<Seat> selectedSeats = seatRepository.findAllById(request.getSeatIds());

        for (Seat seat : selectedSeats) {
            if (seat.getIsBooked()) {
                throw new RuntimeException("Seat " + seat.getSeatNumber() + " is already booked");
            }
        }

        for (Seat seat : selectedSeats) {
            seat.setIsBooked(true);
        }
        seatRepository.saveAll(selectedSeats);

        Booking booking = new Booking();
        booking.setCustomerName(request.getCustomerName());
        booking.setCustomerEmail(request.getCustomerEmail());
        booking.setShow(show);
        booking.setSeats(selectedSeats);
        booking.setBookingTime(LocalDateTime.now());
        booking.setTotalPrice(show.getTicketPrice() * selectedSeats.size());
        booking.setStatus("CONFIRMED");

        return bookingRepository.save(booking);
    }

    @Transactional
    public Booking cancelBooking(Long id) {
        Booking booking = bookingRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Booking not found"));

        for (Seat seat : booking.getSeats()) {
            seat.setIsBooked(false);
        }
        seatRepository.saveAll(booking.getSeats());

        booking.setStatus("CANCELLED");
        return bookingRepository.save(booking);
    }
}