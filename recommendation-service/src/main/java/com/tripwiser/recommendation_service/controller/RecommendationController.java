package com.tripwiser.recommendation_service.controller;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;
import com.tripwiser.recommendation_service.service.ExternalHotelService;

import java.util.*;

@RestController
@RequestMapping("/recommend")
public class RecommendationController {

    @Autowired
    private ExternalHotelService externalHotelService;

    // 🔥 Proxy endpoint for external OYO API hotel search
    @GetMapping("/external-hotels")
    public Map<String, Object> getExternalHotels(@RequestParam(value = "query", required = false) String query) {
        return externalHotelService.fetchHotelsFromOyo(query);
    }

    // 🔥 Search + Filter API
    @GetMapping
    public List<String> recommend(
            @RequestParam(required = false) String type,
            @RequestParam(required = false) Integer budget) {

        List<String> result = new ArrayList<>();

        // 🟡 Filter by type
        if (type != null) {

            if (type.equalsIgnoreCase("beach")) {
                result.addAll(Arrays.asList("Goa", "Kerala", "Andaman", "Pondicherry"));
            }

            if (type.equalsIgnoreCase("mountain")) {
                result.addAll(Arrays.asList("Manali", "Shimla", "Darjeeling", "Leh", "Mussoorie", "Kashmir"));
            }

            if (type.equalsIgnoreCase("city")) {
                result.addAll(Arrays.asList("Delhi", "Mumbai", "Bangalore", "Jaipur", "Kolkata", "Jammu", "Haridwar"));
            }
            
            if (type.equalsIgnoreCase("luxury")) {
                result.addAll(Arrays.asList("Jaipur", "Udaipur", "Goa", "Mumbai", "Kashmir"));
            }
        }

        // 🔵 Filter by budget (assuming values represent ₹)
        if (budget != null) {

            if (budget < 10000) {
                result.addAll(Arrays.asList("Local Weekend Getaway", "Shimla", "Rishikesh", "Haridwar"));
            } else if (budget < 30000) {
                result.addAll(Arrays.asList("Jaipur", "Goa", "Manali", "Mussoorie", "Jammu"));
            } else if (budget < 80000) {
                result.addAll(Arrays.asList("Kerala", "Andaman", "Udaipur", "Kashmir"));
            } else {
                result.addAll(Arrays.asList("Luxury Jaipur Stay", "Luxury Goa Retreat", "Premium Maldives Getaway"));
            }
        }

        // 🔴 Default (if no filter)
        if (result.isEmpty()) {
            result.addAll(Arrays.asList("Goa", "Manali", "Shimla", "Delhi", "Mumbai", "Kerala", "Kashmir", "Mussoorie", "Haridwar", "Jammu", "Rishikesh"));
        }

        return result;
    }
}