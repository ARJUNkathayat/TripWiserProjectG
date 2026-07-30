package com.tripwiser.recommendation_service.service;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import com.tripwiser.recommendation_service.entity.Destination;
import com.tripwiser.recommendation_service.repository.DestinationRepository;

import java.util.List;

@Service
public class RecommendationService {

    @Autowired
    private DestinationRepository repo;

    // old API
    public List<Destination> recommend(int budget) {
        return repo.findByBudgetLessThanEqual(budget);
    }

    // new filter API
    public List<Destination> recommendWithFilter(int budget, String type) {

        if (type == null || type.isEmpty()) {
            return repo.findByBudgetLessThanEqual(budget);
        }

        return repo.findByBudgetLessThanEqualAndType(budget, type);
    }
}