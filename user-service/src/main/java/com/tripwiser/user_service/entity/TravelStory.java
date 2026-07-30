package com.tripwiser.user_service.entity;

import org.springframework.data.annotation.Id;
import org.springframework.data.annotation.CreatedDate;
import org.springframework.data.mongodb.core.mapping.Document;
import org.springframework.data.mongodb.core.index.Indexed;

import java.util.Date;

@Document(collection = "travel_stories")
public class TravelStory {

    @Id
    private String id;

    @Indexed
    private String userId;
    private String userName;
    private String userAvatar;

    private String mediaUrl;
    private String caption;
    private String location;

    @Indexed
    private Date expiresAt;

    @CreatedDate
    private Date createdAt;

    public TravelStory() {}

    public TravelStory(String userId, String userName, String userAvatar, String mediaUrl, String caption, String location, Date expiresAt) {
        this.userId = userId;
        this.userName = userName;
        this.userAvatar = userAvatar;
        this.mediaUrl = mediaUrl;
        this.caption = caption;
        this.location = location;
        this.expiresAt = expiresAt;
    }

    public String getId() { return id; }
    public void setId(String id) { this.id = id; }

    public String getUserId() { return userId; }
    public void setUserId(String userId) { this.userId = userId; }

    public String getUserName() { return userName; }
    public void setUserName(String userName) { this.userName = userName; }

    public String getUserAvatar() { return userAvatar; }
    public void setUserAvatar(String userAvatar) { this.userAvatar = userAvatar; }

    public String getMediaUrl() { return mediaUrl; }
    public void setMediaUrl(String mediaUrl) { this.mediaUrl = mediaUrl; }

    public String getCaption() { return caption; }
    public void setCaption(String caption) { this.caption = caption; }

    public String getLocation() { return location; }
    public void setLocation(String location) { this.location = location; }

    public Date getExpiresAt() { return expiresAt; }
    public void setExpiresAt(Date expiresAt) { this.expiresAt = expiresAt; }

    public Date getCreatedAt() { return createdAt; }
    public void setCreatedAt(Date createdAt) { this.createdAt = createdAt; }
}
