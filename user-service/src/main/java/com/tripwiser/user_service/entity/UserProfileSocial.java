package com.tripwiser.user_service.entity;

import org.springframework.data.annotation.Id;
import org.springframework.data.annotation.CreatedDate;
import org.springframework.data.annotation.LastModifiedDate;
import org.springframework.data.mongodb.core.mapping.Document;
import org.springframework.data.mongodb.core.index.Indexed;

import java.util.Date;
import java.util.List;
import java.util.ArrayList;

@Document(collection = "user_profile_social")
public class UserProfileSocial {

    @Id
    private String id;

    @Indexed(unique = true)
    private String userId;

    private String avatarUrl;
    private String coverImageUrl;
    private String bio;
    private String country;

    private List<String> favoriteDestinations = new ArrayList<>();
    
    // Social Links (e.g. instagram, twitter, website)
    private String instagram;
    private String twitter;
    private String website;

    private int followersCount = 0;
    private int followingCount = 0;
    private int postsCount = 0;
    private int blogsCount = 0;

    @CreatedDate
    private Date createdAt;

    @LastModifiedDate
    private Date updatedAt;

    public UserProfileSocial() {}

    public UserProfileSocial(String userId) {
        this.userId = userId;
    }

    public String getId() { return id; }
    public void setId(String id) { this.id = id; }

    public String getUserId() { return userId; }
    public void setUserId(String userId) { this.userId = userId; }

    public String getAvatarUrl() { return avatarUrl; }
    public void setAvatarUrl(String avatarUrl) { this.avatarUrl = avatarUrl; }

    public String getCoverImageUrl() { return coverImageUrl; }
    public void setCoverImageUrl(String coverImageUrl) { this.coverImageUrl = coverImageUrl; }

    public String getBio() { return bio; }
    public void setBio(String bio) { this.bio = bio; }

    public String getCountry() { return country; }
    public void setCountry(String country) { this.country = country; }

    public List<String> getFavoriteDestinations() { return favoriteDestinations; }
    public void setFavoriteDestinations(List<String> favoriteDestinations) { this.favoriteDestinations = favoriteDestinations; }

    public String getInstagram() { return instagram; }
    public void setInstagram(String instagram) { this.instagram = instagram; }

    public String getTwitter() { return twitter; }
    public void setTwitter(String twitter) { this.twitter = twitter; }

    public String getWebsite() { return website; }
    public void setWebsite(String website) { this.website = website; }

    public int getFollowersCount() { return followersCount; }
    public void setFollowersCount(int followersCount) { this.followersCount = followersCount; }

    public int getFollowingCount() { return followingCount; }
    public void setFollowingCount(int followingCount) { this.followingCount = followingCount; }

    public int getPostsCount() { return postsCount; }
    public void setPostsCount(int postsCount) { this.postsCount = postsCount; }

    public int getBlogsCount() { return blogsCount; }
    public void setBlogsCount(int blogsCount) { this.blogsCount = blogsCount; }

    public Date getCreatedAt() { return createdAt; }
    public void setCreatedAt(Date createdAt) { this.createdAt = createdAt; }

    public Date getUpdatedAt() { return updatedAt; }
    public void setUpdatedAt(Date updatedAt) { this.updatedAt = updatedAt; }
}
