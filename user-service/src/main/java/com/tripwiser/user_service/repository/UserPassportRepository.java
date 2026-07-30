package com.tripwiser.user_service.repository;

import org.springframework.data.mongodb.repository.MongoRepository;
import org.springframework.stereotype.Repository;
import com.tripwiser.user_service.entity.UserPassport;

import java.util.Optional;

@Repository
public interface UserPassportRepository extends MongoRepository<UserPassport, String> {
    Optional<UserPassport> findByUserId(String userId);
}
