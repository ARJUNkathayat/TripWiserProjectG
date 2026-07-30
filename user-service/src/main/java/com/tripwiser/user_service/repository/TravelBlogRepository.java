package com.tripwiser.user_service.repository;

import org.springframework.data.mongodb.repository.MongoRepository;
import com.tripwiser.user_service.entity.TravelBlog;

import java.util.List;

public interface TravelBlogRepository extends MongoRepository<TravelBlog, String> {
    List<TravelBlog> findAllByOrderByCreatedAtDesc();
    List<TravelBlog> findByCategoryOrderByCreatedAtDesc(String category);
    List<TravelBlog> findByAuthorIdOrderByCreatedAtDesc(String authorId);
    List<TravelBlog> findByTitleContainingIgnoreCaseOrDestinationContainingIgnoreCase(String title, String destination);
}
