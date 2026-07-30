package com.tripwiser.user_service.repository;

import org.springframework.data.mongodb.repository.MongoRepository;
import com.tripwiser.user_service.entity.TravelPost;

import java.util.List;

public interface TravelPostRepository extends MongoRepository<TravelPost, String> {
    List<TravelPost> findByAuthorIdOrderByCreatedAtDesc(String authorId);
    List<TravelPost> findByAuthorIdInOrderByCreatedAtDesc(List<String> authorIds);
    List<TravelPost> findAllByOrderByCreatedAtDesc();
    List<TravelPost> findTop20ByOrderByLikesCountDesc();
    List<TravelPost> findByDestinationContainingIgnoreCaseOrLocationContainingIgnoreCase(String destination, String location);
    List<TravelPost> findByHashtagsContainingIgnoreCase(String hashtag);
}
