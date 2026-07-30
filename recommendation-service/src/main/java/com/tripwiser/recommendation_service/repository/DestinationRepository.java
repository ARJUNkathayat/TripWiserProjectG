package com.tripwiser.recommendation_service.repository;

import org.springframework.data.mongodb.repository.MongoRepository;
import com.tripwiser.recommendation_service.entity.Destination;

import java.util.List;

public interface DestinationRepository extends MongoRepository<Destination, String> {

    // old
    List<Destination> findByBudgetLessThanEqual(int budget);

    // new filter
    List<Destination> findByBudgetLessThanEqualAndType(int budget, String type);
}