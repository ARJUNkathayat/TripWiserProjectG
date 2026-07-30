package com.tripwiser.user_service.repository;

import org.springframework.data.mongodb.repository.MongoRepository;
import com.tripwiser.user_service.entity.User;

public interface UserRepository extends MongoRepository<User, String> {
    User findByEmail(String email);
    java.util.List<User> findByRole(String role);
    boolean existsByEmail(String email);
}