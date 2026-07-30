package com.tripwiser.user_service.entity;

import org.springframework.data.annotation.Id;
import org.springframework.data.annotation.CreatedDate;
import org.springframework.data.mongodb.core.mapping.Document;
import org.springframework.data.mongodb.core.index.Indexed;

import java.util.Date;

@Document(collection = "social_notifications")
public class SocialNotification {

    @Id
    private String id;

    @Indexed
    private String userId; // Target user

    private String actorId; // Triggering user
    private String actorName;
    private String actorAvatar;

    private String type; // FOLLOW, LIKE, COMMENT, REPLY, MENTION
    private String targetId; // post ID, comment ID, or user ID
    private String message;
    private boolean read = false;

    @CreatedDate
    private Date createdAt;

    public SocialNotification() {}

    public SocialNotification(String userId, String actorId, String actorName, String actorAvatar, String type, String targetId, String message) {
        this.userId = userId;
        this.actorId = actorId;
        this.actorName = actorName;
        this.actorAvatar = actorAvatar;
        this.type = type;
        this.targetId = targetId;
        this.message = message;
        this.read = false;
    }

    public String getId() { return id; }
    public void setId(String id) { this.id = id; }

    public String getUserId() { return userId; }
    public void setUserId(String userId) { this.userId = userId; }

    public String getActorId() { return actorId; }
    public void setActorId(String actorId) { this.actorId = actorId; }

    public String getActorName() { return actorName; }
    public void setActorName(String actorName) { this.actorName = actorName; }

    public String getActorAvatar() { return actorAvatar; }
    public void setActorAvatar(String actorAvatar) { this.actorAvatar = actorAvatar; }

    public String getType() { return type; }
    public void setType(String type) { this.type = type; }

    public String getTargetId() { return targetId; }
    public void setTargetId(String targetId) { this.targetId = targetId; }

    public String getMessage() { return message; }
    public void setMessage(String message) { this.message = message; }

    public boolean isRead() { return read; }
    public void setRead(boolean read) { this.read = read; }

    public Date getCreatedAt() { return createdAt; }
    public void setCreatedAt(Date createdAt) { this.createdAt = createdAt; }
}
