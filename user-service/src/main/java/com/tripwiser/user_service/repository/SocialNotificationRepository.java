package com.tripwiser.user_service.repository;

import org.springframework.data.mongodb.repository.MongoRepository;
import com.tripwiser.user_service.entity.SocialNotification;

import java.util.List;

public interface SocialNotificationRepository extends MongoRepository<SocialNotification, String> {
    List<SocialNotification> findByUserIdOrderByCreatedAtDesc(String userId);
    long countByUserIdAndReadFalse(String userId);
}
