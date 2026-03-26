package com.movieticket.bookingsystem.repository;

import com.movieticket.bookingsystem.model.Seat;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;
import java.util.List;

@Repository
public interface SeatRepository extends JpaRepository<Seat, Long> {
    List<Seat> findByShowIdAndIsBookedFalse(Long showId);
}