package com.tripwiser.user_service.repository;

import org.springframework.data.mongodb.repository.MongoRepository;
import org.springframework.stereotype.Repository;
import com.tripwiser.user_service.entity.TravelStamp;

@Repository
public interface TravelStampRepository extends MongoRepository<TravelStamp, String> {
}
