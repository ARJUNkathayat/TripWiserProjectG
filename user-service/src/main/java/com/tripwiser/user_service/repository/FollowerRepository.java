package com.tripwiser.user_service.repository;

import org.springframework.data.mongodb.repository.MongoRepository;
import com.tripwiser.user_service.entity.Follower;

import java.util.List;
import java.util.Optional;

public interface FollowerRepository extends MongoRepository<Follower, String> {
    Optional<Follower> findByFollowerIdAndFollowingId(String followerId, String followingId);
    boolean existsByFollowerIdAndFollowingId(String followerId, String followingId);
    List<Follower> findByFollowerId(String followerId);
    List<Follower> findByFollowingId(String followingId);
    void deleteByFollowerIdAndFollowingId(String followerId, String followingId);
}
