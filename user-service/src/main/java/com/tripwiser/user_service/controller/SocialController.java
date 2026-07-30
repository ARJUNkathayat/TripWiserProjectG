package com.tripwiser.user_service.controller;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.security.core.Authentication;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.web.bind.annotation.*;

import com.tripwiser.user_service.entity.*;
import com.tripwiser.user_service.service.SocialService;
import com.tripwiser.user_service.service.AuthService;

import java.util.*;

@RestController
@RequestMapping("/social")
public class SocialController {

    @Autowired
    private SocialService socialService;

    @Autowired
    private AuthService authService;

    // Profile
    @GetMapping("/profile/{targetUserId}")
    public Map<String, Object> getProfile(@PathVariable String targetUserId) {
        String currentUserId = getOptionalCurrentUserId();
        UserProfileSocial profile = socialService.getOrCreateProfile(targetUserId);
        boolean isFollowing = currentUserId != null && socialService.isFollowing(currentUserId, targetUserId);

        Map<String, Object> res = new HashMap<>();
        res.put("profile", profile);
        res.put("isFollowing", isFollowing);
        return res;
    }

    @PutMapping("/profile")
    public UserProfileSocial updateProfile(@RequestBody UserProfileSocial updated) {
        String userId = getCurrentUserId();
        return socialService.updateProfile(userId, updated);
    }

    // Follow System
    @PostMapping("/users/{targetUserId}/follow")
    public Map<String, Object> toggleFollow(@PathVariable String targetUserId) {
        String followerId = getCurrentUserId();
        return socialService.toggleFollow(followerId, targetUserId);
    }

    // Posts & Feed
    @GetMapping("/feed")
    public List<Map<String, Object>> getFeed() {
        String userId = getOptionalCurrentUserId();
        return socialService.getHomeFeed(userId);
    }

    @PostMapping("/posts")
    public TravelPost createPost(@RequestBody TravelPost post) {
        String authorId = getCurrentUserId();
        return socialService.createPost(authorId, post);
    }

    @PostMapping("/posts/{postId}/like")
    public Map<String, Object> toggleLike(@PathVariable String postId) {
        String userId = getCurrentUserId();
        return socialService.toggleLike(postId, userId);
    }

    @PostMapping("/posts/{postId}/comments")
    public PostComment addComment(@PathVariable String postId, @RequestBody Map<String, String> body) {
        String userId = getCurrentUserId();
        String content = body.get("content");
        String parentCommentId = body.get("parentCommentId");
        return socialService.addComment(postId, userId, content, parentCommentId);
    }

    @GetMapping("/posts/{postId}/comments")
    public List<PostComment> getComments(@PathVariable String postId) {
        return socialService.getComments(postId);
    }

    @PostMapping("/posts/{postId}/save")
    public Map<String, Object> toggleSave(@PathVariable String postId) {
        String userId = getCurrentUserId();
        return socialService.toggleSave(postId, userId);
    }

    // Stories
    @GetMapping("/stories")
    public List<TravelStory> getStories() {
        return socialService.getActiveStories();
    }

    @PostMapping("/stories")
    public TravelStory publishStory(@RequestBody TravelStory story) {
        String userId = getCurrentUserId();
        return socialService.publishStory(userId, story);
    }

    // Private Chat
    @GetMapping("/messages/{otherUserId}")
    public List<ChatMessage> getChatMessages(@PathVariable String otherUserId) {
        String userId = getCurrentUserId();
        return socialService.getChatMessages(userId, otherUserId);
    }

    @PostMapping("/messages")
    public ChatMessage sendMessage(@RequestBody Map<String, String> body) {
        String senderId = getCurrentUserId();
        String receiverId = body.get("receiverId");
        String message = body.get("message");
        return socialService.sendMessage(senderId, receiverId, message);
    }

    // Notifications
    @GetMapping("/notifications")
    public List<SocialNotification> getNotifications() {
        String userId = getOptionalCurrentUserId();
        if (userId == null) {
            return Collections.emptyList();
        }
        try {
            return socialService.getUserNotifications(userId);
        } catch (Exception e) {
            return Collections.emptyList();
        }
    }

    @PutMapping("/notifications/read")
    public Map<String, Boolean> markNotificationsRead() {
        String userId = getOptionalCurrentUserId();
        if (userId != null) {
            try {
                socialService.markNotificationsRead(userId);
            } catch (Exception ignored) {}
        }
        Map<String, Boolean> res = new HashMap<>();
        res.put("success", true);
        return res;
    }

    // Travel Blogs
    @GetMapping("/blogs")
    public List<TravelBlog> getBlogs(@RequestParam(value = "category", required = false) String category) {
        return socialService.getBlogs(category);
    }

    @PostMapping("/blogs")
    public TravelBlog createBlog(@RequestBody TravelBlog blog) {
        String authorId = getCurrentUserId();
        return socialService.createBlog(authorId, blog);
    }

    // Explore & Search
    @GetMapping("/explore")
    public Map<String, Object> getExploreData() {
        return socialService.getExploreData();
    }

    @GetMapping("/search")
    public Map<String, Object> searchAll(@RequestParam("q") String query) {
        return socialService.searchAll(query);
    }

    private String getCurrentUserId() {
        Authentication auth = SecurityContextHolder.getContext().getAuthentication();
        if (auth == null || auth.getPrincipal() == null) {
            throw new RuntimeException("User not authenticated");
        }
        String email = auth.getPrincipal().toString();
        User user = authService.findByEmail(email);
        if (user == null) {
            throw new RuntimeException("User profile not found");
        }
        return user.getId();
    }

    private String getOptionalCurrentUserId() {
        try {
            return getCurrentUserId();
        } catch (Exception e) {
            return null;
        }
    }
}
