package com.tripwiser.recommendation_service.controller;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

import com.tripwiser.recommendation_service.entity.Restaurant;
import com.tripwiser.recommendation_service.repository.RestaurantRepository;

import java.util.List;

@RestController
public class RestaurantController {

    @Autowired
    private RestaurantRepository repo;

    // ===== PUBLIC APIs =====

    // ✅ Get all restaurants
    @GetMapping("/restaurants")
    public List<Restaurant> getAll(@RequestParam(required = false) String city,
                                    @RequestParam(required = false) String cuisine,
                                    @RequestParam(required = false) Boolean veg) {
        if (city != null && cuisine != null) {
            return repo.findByCityIgnoreCaseAndCuisineIgnoreCase(city, cuisine);
        }
        if (city != null && veg != null) {
            return repo.findByCityIgnoreCaseAndIsVeg(city, veg);
        }
        if (city != null) {
            return repo.findByCityIgnoreCase(city);
        }
        if (cuisine != null) {
            return repo.findByCuisineIgnoreCase(cuisine);
        }
        if (veg != null) {
            return repo.findByIsVeg(veg);
        }
        return repo.findAll();
    }

    // ✅ Get single restaurant
    @GetMapping("/restaurants/{id}")
    public Restaurant getById(@PathVariable String id) {
        return repo.findById(id)
                .orElseThrow(() -> new RuntimeException("Restaurant not found: " + id));
    }

    // ===== ADMIN APIs =====

    // ✅ Admin: Create restaurant
    @PostMapping("/admin/restaurants")
    public Restaurant create(@RequestBody Restaurant restaurant) {
        return repo.save(restaurant);
    }

    // ✅ Admin: Update restaurant
    @PutMapping("/admin/restaurants/{id}")
    public Restaurant update(@PathVariable String id, @RequestBody Restaurant updated) {
        Restaurant existing = repo.findById(id)
                .orElseThrow(() -> new RuntimeException("Restaurant not found: " + id));

        existing.setName(updated.getName());
        existing.setCity(updated.getCity());
        existing.setAddress(updated.getAddress());
        existing.setCuisine(updated.getCuisine());
        existing.setRating(updated.getRating());
        existing.setPriceForTwo(updated.getPriceForTwo());
        existing.setImageUrl(updated.getImageUrl());
        existing.setPhotos(updated.getPhotos());
        existing.setIsVeg(updated.getIsVeg());
        existing.setOpeningHours(updated.getOpeningHours());
        existing.setPopularDishes(updated.getPopularDishes());
        existing.setDescription(updated.getDescription());
        existing.setReviewCount(updated.getReviewCount());

        return repo.save(existing);
    }

    // ✅ Admin: Delete restaurant
    @DeleteMapping("/admin/restaurants/{id}")
    public String delete(@PathVariable String id) {
        repo.deleteById(id);
        return "Deleted restaurant: " + id;
    }
}
