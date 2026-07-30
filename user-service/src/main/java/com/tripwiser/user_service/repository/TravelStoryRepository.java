package com.tripwiser.user_service.repository;

import org.springframework.data.mongodb.repository.MongoRepository;
import com.tripwiser.user_service.entity.TravelStory;

import java.util.List;
import java.util.Date;

public interface TravelStoryRepository extends MongoRepository<TravelStory, String> {
    List<TravelStory> findByExpiresAtAfterOrderByCreatedAtDesc(Date now);
}
