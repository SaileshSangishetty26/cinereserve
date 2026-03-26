package com.movieticket.bookingsystem.repository;

import com.movieticket.bookingsystem.model.Show;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;
import java.time.LocalDateTime;
import java.util.List;

@Repository
public interface ShowRepository extends JpaRepository<Show, Long> {
    List<Show> findByMovieId(Long movieId);
    List<Show> findByShowTimeBetween(LocalDateTime start, LocalDateTime end);
}