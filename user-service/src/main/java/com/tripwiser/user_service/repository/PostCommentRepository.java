package com.tripwiser.user_service.repository;

import org.springframework.data.mongodb.repository.MongoRepository;
import com.tripwiser.user_service.entity.PostComment;

import java.util.List;

public interface PostCommentRepository extends MongoRepository<PostComment, String> {
    List<PostComment> findByPostIdOrderByCreatedAtAsc(String postId);
}
