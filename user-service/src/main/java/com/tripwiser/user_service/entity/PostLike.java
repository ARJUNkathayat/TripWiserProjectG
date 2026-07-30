package com.tripwiser.user_service.entity;

import org.springframework.data.annotation.Id;
import org.springframework.data.annotation.CreatedDate;
import org.springframework.data.mongodb.core.mapping.Document;
import org.springframework.data.mongodb.core.index.CompoundIndex;

import java.util.Date;

@Document(collection = "post_likes")
@CompoundIndex(name = "post_user_like_idx", def = "{'postId': 1, 'userId': 1}", unique = true)
public class PostLike {

    @Id
    private String id;

    private String postId;
    private String userId;

    @CreatedDate
    private Date createdAt;

    public PostLike() {}

    public PostLike(String postId, String userId) {
        this.postId = postId;
        this.userId = userId;
    }

    public String getId() { return id; }
    public void setId(String id) { this.id = id; }

    public String getPostId() { return postId; }
    public void setPostId(String postId) { this.postId = postId; }

    public String getUserId() { return userId; }
    public void setUserId(String userId) { this.userId = userId; }

    public Date getCreatedAt() { return createdAt; }
    public void setCreatedAt(Date createdAt) { this.createdAt = createdAt; }
}
