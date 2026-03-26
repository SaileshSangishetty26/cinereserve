package com.movieticket.bookingsystem.controller;

import com.movieticket.bookingsystem.model.Show;
import com.movieticket.bookingsystem.model.Seat;
import com.movieticket.bookingsystem.service.ShowService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import java.util.List;

@RestController
@RequestMapping("/api/shows")
@CrossOrigin(origins = "http://localhost:5173")
public class ShowController {
    @Autowired
    private ShowService showService;

    @GetMapping
    public List<Show> getAllShows() {
        return showService.getAllShows();
    }

    @GetMapping("/{id}")
    public ResponseEntity<Show> getShowById(@PathVariable Long id) {
        Show show = showService.getShowById(id);
        if (show == null) return ResponseEntity.notFound().build();
        return ResponseEntity.ok(show);
    }

    @PostMapping
    public Show createShow(@RequestBody Show show) {
        return showService.saveShow(show);
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<Void> deleteShow(@PathVariable Long id) {
        showService.deleteShow(id);
        return ResponseEntity.ok().build();
    }

    @GetMapping("/{id}/seats")
    public List<Seat> getAvailableSeats(@PathVariable Long id) {
        return showService.getAvailableSeats(id);
    }
}