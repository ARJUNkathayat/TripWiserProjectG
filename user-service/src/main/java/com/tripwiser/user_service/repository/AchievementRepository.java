package com.tripwiser.user_service.repository;

import org.springframework.data.mongodb.repository.MongoRepository;
import com.tripwiser.user_service.entity.Achievement;

import java.util.Optional;

public interface AchievementRepository extends MongoRepository<Achievement, String> {
    Optional<Achievement> findByCode(String code);
    boolean existsByCode(String code);
}
