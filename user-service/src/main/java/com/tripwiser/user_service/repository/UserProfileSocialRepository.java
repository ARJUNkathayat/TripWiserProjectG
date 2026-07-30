package com.tripwiser.user_service.repository;

import org.springframework.data.mongodb.repository.MongoRepository;
import com.tripwiser.user_service.entity.UserProfileSocial;

import java.util.Optional;
import java.util.List;

public interface UserProfileSocialRepository extends MongoRepository<UserProfileSocial, String> {
    Optional<UserProfileSocial> findByUserId(String userId);
    List<UserProfileSocial> findTop10ByOrderByFollowersCountDesc();
    List<UserProfileSocial> findByCountryContainingIgnoreCase(String country);
}
