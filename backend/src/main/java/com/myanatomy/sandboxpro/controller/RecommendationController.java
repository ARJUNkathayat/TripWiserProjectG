package com.myanatomy.sandboxpro.controller;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;
import com.myanatomy.sandboxpro.service.ExternalHotelService;

import java.util.Map;

@RestController
@RequestMapping("/recommend")
@CrossOrigin(origins = "*")
public class RecommendationController {

    @Autowired
    private ExternalHotelService externalHotelService;

    @GetMapping("/external-hotels")
    public Map<String, Object> getExternalHotels(@RequestParam(value = "query", required = false) String query) {
        return externalHotelService.fetchOYOHotels(query);
    }
}
