package com.movieticket.bookingsystem.service;

import com.movieticket.bookingsystem.model.Show;
import com.movieticket.bookingsystem.model.Seat;
import com.movieticket.bookingsystem.repository.ShowRepository;
import com.movieticket.bookingsystem.repository.SeatRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import java.util.ArrayList;
import java.util.List;

@Service
public class ShowService {
    @Autowired
    private ShowRepository showRepository;
    @Autowired
    private SeatRepository seatRepository;

    public List<Show> getAllShows() {
        return showRepository.findAll();
    }

    public Show getShowById(Long id) {
        return showRepository.findById(id).orElse(null);
    }

    public Show saveShow(Show show) {
        Show savedShow = showRepository.save(show);
        createSeatsForShow(savedShow);
        return savedShow;
    }

    private void createSeatsForShow(Show show) {
        List<Seat> seats = new ArrayList<>();
        int rows = 10;
        int cols = 10;
        for (char row = 'A'; row < 'A' + rows; row++) {
            for (int col = 1; col <= cols; col++) {
                Seat seat = new Seat();
                seat.setShow(show);
                seat.setSeatNumber(row + String.valueOf(col));
                seat.setIsBooked(false);
                seats.add(seat);
            }
        }
        seatRepository.saveAll(seats);
    }

    public void deleteShow(Long id) {
        showRepository.deleteById(id);
    }

    public List<Seat> getAvailableSeats(Long showId) {
        return seatRepository.findByShowIdAndIsBookedFalse(showId);
    }
}