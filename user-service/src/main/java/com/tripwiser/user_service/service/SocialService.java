package com.tripwiser.user_service.service;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import com.tripwiser.user_service.entity.*;
import com.tripwiser.user_service.repository.*;

import java.util.*;
import java.util.stream.Collectors;

@Service
public class SocialService {

    @Autowired
    private UserProfileSocialRepository profileRepo;

    @Autowired
    private FollowerRepository followerRepo;

    @Autowired
    private TravelPostRepository postRepo;

    @Autowired
    private PostLikeRepository likeRepo;

    @Autowired
    private PostCommentRepository commentRepo;

    @Autowired
    private PostSaveRepository saveRepo;

    @Autowired
    private TravelStoryRepository storyRepo;

    @Autowired
    private ChatMessageRepository chatRepo;

    @Autowired
    private SocialNotificationRepository notificationRepo;

    @Autowired
    private TravelBlogRepository blogRepo;

    @Autowired
    private UserRepository userRepo;

    @Autowired
    private GamificationService gamificationService;

    // ==========================================
    // USER PROFILE & FOLLOW SYSTEM
    // ==========================================

    public UserProfileSocial getOrCreateProfile(String userId) {
        return profileRepo.findByUserId(userId).orElseGet(() -> {
            UserProfileSocial p = new UserProfileSocial(userId);
            User u = userRepo.findById(userId).orElse(null);
            if (u != null) {
                p.setBio("Passionate explorer traveling the world with Tripwiser.");
                p.setCountry("India");
            }
            return profileRepo.save(p);
        });
    }

    public UserProfileSocial updateProfile(String userId, UserProfileSocial updated) {
        UserProfileSocial existing = getOrCreateProfile(userId);
        if (updated.getBio() != null) existing.setBio(updated.getBio());
        if (updated.getCountry() != null) existing.setCountry(updated.getCountry());
        if (updated.getAvatarUrl() != null) existing.setAvatarUrl(updated.getAvatarUrl());
        if (updated.getCoverImageUrl() != null) existing.setCoverImageUrl(updated.getCoverImageUrl());
        if (updated.getFavoriteDestinations() != null) existing.setFavoriteDestinations(updated.getFavoriteDestinations());
        if (updated.getInstagram() != null) existing.setInstagram(updated.getInstagram());
        if (updated.getTwitter() != null) existing.setTwitter(updated.getTwitter());
        if (updated.getWebsite() != null) existing.setWebsite(updated.getWebsite());
        return profileRepo.save(existing);
    }

    public Map<String, Object> toggleFollow(String followerId, String targetUserId) {
        if (followerId.equals(targetUserId)) {
            throw new RuntimeException("You cannot follow yourself");
        }

        UserProfileSocial followerProfile = getOrCreateProfile(followerId);
        UserProfileSocial targetProfile = getOrCreateProfile(targetUserId);
        User followerUser = userRepo.findById(followerId).orElse(null);
        String followerName = followerUser != null ? followerUser.getName() : "A Traveler";

        boolean currentlyFollowing = followerRepo.existsByFollowerIdAndFollowingId(followerId, targetUserId);
        boolean isNowFollowing = !currentlyFollowing;

        if (currentlyFollowing) {
            followerRepo.deleteByFollowerIdAndFollowingId(followerId, targetUserId);
            followerProfile.setFollowingCount(Math.max(0, followerProfile.getFollowingCount() - 1));
            targetProfile.setFollowersCount(Math.max(0, targetProfile.getFollowersCount() - 1));
        } else {
            followerRepo.save(new Follower(followerId, targetUserId));
            followerProfile.setFollowingCount(followerProfile.getFollowingCount() + 1);
            targetProfile.setFollowersCount(targetProfile.getFollowersCount() + 1);

            // Send notification
            sendNotification(targetUserId, followerId, followerName, followerProfile.getAvatarUrl(), "FOLLOW", followerId, followerName + " started following you.");
        }

        profileRepo.save(followerProfile);
        profileRepo.save(targetProfile);

        Map<String, Object> res = new HashMap<>();
        res.put("following", isNowFollowing);
        res.put("followersCount", targetProfile.getFollowersCount());
        return res;
    }

    public boolean isFollowing(String followerId, String targetUserId) {
        return followerRepo.existsByFollowerIdAndFollowingId(followerId, targetUserId);
    }

    // ==========================================
    // TRAVEL POSTS & INTERACTIONS
    // ==========================================

    public TravelPost createPost(String authorId, TravelPost post) {
        User author = userRepo.findById(authorId)
                .orElseThrow(() -> new RuntimeException("Author not found"));
        UserProfileSocial socialProfile = getOrCreateProfile(authorId);

        post.setAuthorId(authorId);
        post.setAuthorName(author.getName());
        post.setAuthorAvatar(socialProfile.getAvatarUrl());

        TravelPost saved = postRepo.save(post);

        // Update posts count
        socialProfile.setPostsCount(socialProfile.getPostsCount() + 1);
        profileRepo.save(socialProfile);

        // Award XP for photo upload / post creation
        try {
            gamificationService.recordAction(authorId, "PHOTO_UPLOAD");
        } catch (Exception e) {}

        return saved;
    }

    public List<Map<String, Object>> getHomeFeed(String userId) {
        List<Follower> following = followerRepo.findByFollowerId(userId);
        List<String> followedUserIds = following.stream().map(Follower::getFollowingId).collect(Collectors.toList());
        followedUserIds.add(userId); // include own posts

        List<TravelPost> posts = postRepo.findByAuthorIdInOrderByCreatedAtDesc(followedUserIds);
        if (posts.size() < 10) {
            // Fallback: fill feed with trending posts
            List<TravelPost> trending = postRepo.findTop20ByOrderByLikesCountDesc();
            Set<String> existingIds = posts.stream().map(TravelPost::getId).collect(Collectors.toSet());
            for (TravelPost tp : trending) {
                if (!existingIds.contains(tp.getId())) {
                    posts.add(tp);
                }
            }
        }

        return enrichPostsWithMetadata(posts, userId);
    }

    public Map<String, Object> toggleLike(String postId, String userId) {
        TravelPost post = postRepo.findById(postId)
                .orElseThrow(() -> new RuntimeException("Post not found"));
        User user = userRepo.findById(userId).orElse(null);
        String userName = user != null ? user.getName() : "A Traveler";
        UserProfileSocial userProfile = getOrCreateProfile(userId);

        boolean liked = likeRepo.existsByPostIdAndUserId(postId, userId);
        boolean isNowLiked = !liked;

        if (liked) {
            likeRepo.deleteByPostIdAndUserId(postId, userId);
            post.setLikesCount(Math.max(0, post.getLikesCount() - 1));
        } else {
            likeRepo.save(new PostLike(postId, userId));
            post.setLikesCount(post.getLikesCount() + 1);

            // Notify post author if not self
            if (!post.getAuthorId().equals(userId)) {
                sendNotification(post.getAuthorId(), userId, userName, userProfile.getAvatarUrl(), "LIKE", postId, userName + " liked your travel post.");
            }
        }

        postRepo.save(post);

        Map<String, Object> res = new HashMap<>();
        res.put("liked", isNowLiked);
        res.put("likesCount", post.getLikesCount());
        return res;
    }

    public PostComment addComment(String postId, String userId, String content, String parentCommentId) {
        TravelPost post = postRepo.findById(postId)
                .orElseThrow(() -> new RuntimeException("Post not found"));
        User user = userRepo.findById(userId).orElse(null);
        String userName = user != null ? user.getName() : "A Traveler";
        UserProfileSocial userProfile = getOrCreateProfile(userId);

        PostComment comment = new PostComment(postId, userId, userName, userProfile.getAvatarUrl(), content, parentCommentId);
        PostComment saved = commentRepo.save(comment);

        post.setCommentsCount(post.getCommentsCount() + 1);
        postRepo.save(post);

        // Notify post author or parent commenter
        if (!post.getAuthorId().equals(userId)) {
            sendNotification(post.getAuthorId(), userId, userName, userProfile.getAvatarUrl(), "COMMENT", postId, userName + " commented: \"" + content + "\"");
        }

        // Award XP for writing comment/review
        try {
            gamificationService.recordAction(userId, "REVIEW");
        } catch (Exception e) {}

        return saved;
    }

    public List<PostComment> getComments(String postId) {
        return commentRepo.findByPostIdOrderByCreatedAtAsc(postId);
    }

    public Map<String, Object> toggleSave(String postId, String userId) {
        boolean saved = saveRepo.existsByPostIdAndUserId(postId, userId);
        boolean isNowSaved = !saved;

        if (saved) {
            saveRepo.deleteByPostIdAndUserId(postId, userId);
        } else {
            saveRepo.save(new PostSave(postId, userId));
        }

        Map<String, Object> res = new HashMap<>();
        res.put("saved", isNowSaved);
        return res;
    }

    // ==========================================
    // 24-HOUR STORIES
    // ==========================================

    public TravelStory publishStory(String userId, TravelStory story) {
        User user = userRepo.findById(userId).orElse(null);
        UserProfileSocial socialProfile = getOrCreateProfile(userId);

        story.setUserId(userId);
        story.setUserName(user != null ? user.getName() : "Traveler");
        story.setUserAvatar(socialProfile.getAvatarUrl());

        // 24-hour expiration
        Calendar cal = Calendar.getInstance();
        cal.add(Calendar.HOUR, 24);
        story.setExpiresAt(cal.getTime());

        return storyRepo.save(story);
    }

    public List<TravelStory> getActiveStories() {
        return storyRepo.findByExpiresAtAfterOrderByCreatedAtDesc(new Date());
    }

    // ==========================================
    // PRIVATE CHAT MESSAGING
    // ==========================================

    public ChatMessage sendMessage(String senderId, String receiverId, String message) {
        ChatMessage chat = new ChatMessage(senderId, receiverId, message);
        return chatRepo.save(chat);
    }

    public List<ChatMessage> getChatMessages(String userId, String otherUserId) {
        return chatRepo.findBySenderIdAndReceiverIdOrSenderIdAndReceiverIdOrderByCreatedAtAsc(
                userId, otherUserId, otherUserId, userId
        );
    }

    // ==========================================
    // NOTIFICATIONS
    // ==========================================

    public void sendNotification(String targetUserId, String actorId, String actorName, String actorAvatar, String type, String targetId, String message) {
        SocialNotification notif = new SocialNotification(targetUserId, actorId, actorName, actorAvatar, type, targetId, message);
        notificationRepo.save(notif);
    }

    public List<SocialNotification> getUserNotifications(String userId) {
        return notificationRepo.findByUserIdOrderByCreatedAtDesc(userId);
    }

    public void markNotificationsRead(String userId) {
        List<SocialNotification> unread = notificationRepo.findByUserIdOrderByCreatedAtDesc(userId);
        for (SocialNotification n : unread) {
            if (!n.isRead()) {
                n.setRead(true);
                notificationRepo.save(n);
            }
        }
    }

    // ==========================================
    // TRAVEL BLOGS
    // ==========================================

    public TravelBlog createBlog(String authorId, TravelBlog blog) {
        User author = userRepo.findById(authorId).orElse(null);
        UserProfileSocial socialProfile = getOrCreateProfile(authorId);

        blog.setAuthorId(authorId);
        blog.setAuthorName(author != null ? author.getName() : "Travel Writer");
        blog.setAuthorAvatar(socialProfile.getAvatarUrl());

        TravelBlog saved = blogRepo.save(blog);

        socialProfile.setBlogsCount(socialProfile.getBlogsCount() + 1);
        profileRepo.save(socialProfile);

        return saved;
    }

    public List<TravelBlog> getBlogs(String category) {
        if (category != null && !category.trim().isEmpty() && !"ALL".equalsIgnoreCase(category)) {
            return blogRepo.findByCategoryOrderByCreatedAtDesc(category);
        }
        return blogRepo.findAllByOrderByCreatedAtDesc();
    }

    // ==========================================
    // EXPLORE & UNIVERSAL SEARCH
    // ==========================================

    public Map<String, Object> getExploreData() {
        Map<String, Object> data = new HashMap<>();
        data.put("trendingTravelers", profileRepo.findTop10ByOrderByFollowersCountDesc());
        data.put("popularPosts", postRepo.findTop20ByOrderByLikesCountDesc());
        data.put("latestBlogs", blogRepo.findAllByOrderByCreatedAtDesc());
        return data;
    }

    public Map<String, Object> searchAll(String query) {
        Map<String, Object> res = new HashMap<>();
        if (query == null || query.trim().isEmpty()) {
            return res;
        }
        String q = query.trim();

        // Search Users
        List<User> matchedUsers = userRepo.findAll().stream()
                .filter(u -> u.getName() != null && u.getName().toLowerCase().contains(q.toLowerCase()))
                .collect(Collectors.toList());

        // Search Posts by destination / hashtag
        List<TravelPost> matchedPosts = postRepo.findByDestinationContainingIgnoreCaseOrLocationContainingIgnoreCase(q, q);
        List<TravelPost> matchedHashtags = postRepo.findByHashtagsContainingIgnoreCase(q);

        // Search Blogs
        List<TravelBlog> matchedBlogs = blogRepo.findByTitleContainingIgnoreCaseOrDestinationContainingIgnoreCase(q, q);

        res.put("users", matchedUsers);
        res.put("posts", matchedPosts);
        res.put("hashtagPosts", matchedHashtags);
        res.put("blogs", matchedBlogs);
        return res;
    }

    // Helper to add isLiked / isSaved boolean flags per post
    private List<Map<String, Object>> enrichPostsWithMetadata(List<TravelPost> posts, String userId) {
        List<Map<String, Object>> enriched = new ArrayList<>();
        for (TravelPost post : posts) {
            Map<String, Object> map = new HashMap<>();
            map.put("post", post);
            map.put("isLiked", userId != null && likeRepo.existsByPostIdAndUserId(post.getId(), userId));
            map.put("isSaved", userId != null && saveRepo.existsByPostIdAndUserId(post.getId(), userId));
            map.put("isFollowingAuthor", userId != null && followerRepo.existsByFollowerIdAndFollowingId(userId, post.getAuthorId()));
            enriched.add(map);
        }
        return enriched;
    }
}
