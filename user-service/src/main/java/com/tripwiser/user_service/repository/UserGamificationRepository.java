package com.tripwiser.user_service.repository;

import org.springframework.data.mongodb.repository.MongoRepository;
import com.tripwiser.user_service.entity.UserGamification;

import java.util.List;
import java.util.Optional;

public interface UserGamificationRepository extends MongoRepository<UserGamification, String> {

    Optional<UserGamification> findByUserId(String userId);

    boolean existsByUserId(String userId);

    // Leaderboards
    List<UserGamification> findTop10ByOrderByXpDesc();

    List<UserGamification> findTop10ByOrderByTripsCountDesc();

    List<UserGamification> findTop10ByOrderByReviewsCountDesc();
}
