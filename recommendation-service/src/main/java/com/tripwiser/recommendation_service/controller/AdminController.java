package com.tripwiser.recommendation_service.controller;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

import com.tripwiser.recommendation_service.entity.Destination;
import com.tripwiser.recommendation_service.repository.DestinationRepository;

import java.util.List;

@RestController
@RequestMapping("/admin/destinations")
public class AdminController {

    @Autowired
    private DestinationRepository repo;

    // ✅ Get all destinations
    @GetMapping
    public List<Destination> getAll() {
        return repo.findAll();
    }

    // ✅ Get single destination
    @GetMapping("/{id}")
    public Destination getById(@PathVariable String id) {
        return repo.findById(id)
                .orElseThrow(() -> new RuntimeException("Destination not found: " + id));
    }

    // ✅ Create destination
    @PostMapping
    public Destination create(@RequestBody Destination destination) {
        return repo.save(destination);
    }

    // ✅ Update destination
    @PutMapping("/{id}")
    public Destination update(@PathVariable String id, @RequestBody Destination updated) {
        Destination existing = repo.findById(id)
                .orElseThrow(() -> new RuntimeException("Destination not found: " + id));

        existing.setName(updated.getName());
        existing.setLocation(updated.getLocation());
        existing.setBudget(updated.getBudget());
        existing.setType(updated.getType());
        existing.setSeason(updated.getSeason());
        existing.setImageUrl(updated.getImageUrl());
        existing.setDescription(updated.getDescription());
        existing.setCity(updated.getCity());
        existing.setState(updated.getState());
        existing.setCountry(updated.getCountry());
        existing.setBestTimeToVisit(updated.getBestTimeToVisit());
        existing.setEntryFare(updated.getEntryFare());
        existing.setHighlights(updated.getHighlights());
        existing.setPhotos(updated.getPhotos());
        existing.setRating(updated.getRating());
        existing.setReviews(updated.getReviews());
        existing.setPricePerPerson(updated.getPricePerPerson());
        existing.setLatitude(updated.getLatitude());
        existing.setLongitude(updated.getLongitude());
        existing.setCategory(updated.getCategory());

        return repo.save(existing);
    }

    // ✅ Delete destination
    @DeleteMapping("/{id}")
    public String delete(@PathVariable String id) {
        repo.deleteById(id);
        return "Deleted destination: " + id;
    }
}
