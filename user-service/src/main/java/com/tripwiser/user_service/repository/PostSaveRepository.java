package com.tripwiser.user_service.repository;

import org.springframework.data.mongodb.repository.MongoRepository;
import com.tripwiser.user_service.entity.PostSave;

import java.util.Optional;
import java.util.List;

public interface PostSaveRepository extends MongoRepository<PostSave, String> {
    Optional<PostSave> findByPostIdAndUserId(String postId, String userId);
    boolean existsByPostIdAndUserId(String postId, String userId);
    void deleteByPostIdAndUserId(String postId, String userId);
    List<PostSave> findByUserIdOrderByCreatedAtDesc(String userId);
}
