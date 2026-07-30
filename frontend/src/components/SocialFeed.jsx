import React, { useState, useEffect, useContext } from 'react';
import {
  Heart, MessageCircle, Share2, Bookmark, Image, MapPin, Hash, Send,
  Plus, Search, Compass, Users, Sparkles, AlertCircle, CheckCircle, UserPlus, UserCheck
} from 'lucide-react';
import { AuthContext } from '../context/AuthContext';
import {
  fetchSocialFeed, createSocialPost, toggleLikePost, addPostComment,
  fetchPostComments, toggleSavePost, toggleFollowUser, fetchExploreData
} from '../services/api';
import TravelStoriesViewer from './TravelStoriesViewer';
import ChatDrawer from './ChatDrawer';
import './SocialFeed.css';

const SocialFeed = () => {
  const { user } = useContext(AuthContext);
  const [feed, setFeed] = useState([]);
  const [loading, setLoading] = useState(true);
  const [trendingData, setTrendingData] = useState(null);

  // Post Creator Modal
  const [showCreateModal, setShowCreateModal] = useState(false);
  const [postForm, setPostForm] = useState({
    mediaUrls: '',
    mediaType: 'PHOTO',
    destination: '',
    caption: '',
    hashtags: '',
    location: ''
  });
  const [isPublishing, setIsPublishing] = useState(false);

  // Comments State
  const [activeCommentPostId, setActiveCommentPostId] = useState(null);
  const [comments, setComments] = useState([]);
  const [commentText, setCommentText] = useState('');

  // Direct Message Drawer Target
  const [chatTargetUser, setChatTargetUser] = useState(null);

  useEffect(() => {
    loadFeed();
    loadExploreData();
  }, []);

  const loadFeed = async () => {
    setLoading(true);
    const data = await fetchSocialFeed();
    setFeed(data || []);
    setLoading(false);
  };

  const loadExploreData = async () => {
    const data = await fetchExploreData();
    setTrendingData(data);
  };

  const handleCreatePost = async (e) => {
    e.preventDefault();
    if (!postForm.mediaUrls.trim() || !postForm.caption.trim()) return;
    setIsPublishing(true);

    try {
      const payload = {
        mediaUrls: [postForm.mediaUrls.trim()],
        mediaType: postForm.mediaType,
        destination: postForm.destination.trim(),
        caption: postForm.caption.trim(),
        location: postForm.location.trim(),
        hashtags: postForm.hashtags.split(',').map(h => h.trim().replace(/^#/, ''))
      };

      await createSocialPost(payload);
      setShowCreateModal(false);
      setPostForm({ mediaUrls: '', mediaType: 'PHOTO', destination: '', caption: '', hashtags: '', location: '' });
      loadFeed();
    } catch (err) {
      console.error("Failed to create post", err);
    } finally {
      setIsPublishing(false);
    }
  };

  const handleToggleLike = async (postId) => {
    if (!user) return;
    try {
      const res = await toggleLikePost(postId);
      setFeed(feed.map(item => {
        if (item.post.id === postId) {
          return {
            ...item,
            isLiked: res.liked,
            post: { ...item.post, likesCount: res.likesCount }
          };
        }
        return item;
      }));
    } catch (err) {
      console.error("Error toggling like", err);
    }
  };

  const handleToggleSave = async (postId) => {
    if (!user) return;
    try {
      const res = await toggleSavePost(postId);
      setFeed(feed.map(item => {
        if (item.post.id === postId) {
          return { ...item, isSaved: res.saved };
        }
        return item;
      }));
    } catch (err) {
      console.error("Error saving post", err);
    }
  };

  const handleOpenComments = async (postId) => {
    if (activeCommentPostId === postId) {
      setActiveCommentPostId(null);
    } else {
      setActiveCommentPostId(postId);
      const data = await fetchPostComments(postId);
      setComments(data || []);
    }
  };

  const handleAddComment = async (postId) => {
    if (!commentText.trim() || !user) return;
    try {
      const newComment = await addPostComment(postId, commentText);
      setComments([...comments, newComment]);
      setCommentText('');
      setFeed(feed.map(item => {
        if (item.post.id === postId) {
          return { ...item, post: { ...item.post, commentsCount: item.post.commentsCount + 1 } };
        }
        return item;
      }));
    } catch (err) {
      console.error("Error adding comment", err);
    }
  };

  const handleFollowToggle = async (targetUserId) => {
    if (!user) return;
    try {
      const res = await toggleFollowUser(targetUserId);
      setFeed(feed.map(item => {
        if (item.post.authorId === targetUserId) {
          return { ...item, isFollowingAuthor: res.following };
        }
        return item;
      }));
      loadExploreData();
    } catch (err) {
      console.error("Error following user", err);
    }
  };

  return (
    <section className="social-section">
      <div className="social-container">
        
        {/* Main Feed Column */}
        <main className="feed-column">
          {/* Stories Bar */}
          <TravelStoriesViewer onStoryCreated={loadFeed} />

          {/* Create Post Card */}
          {user && (
            <div className="create-post-trigger glass-panel" onClick={() => setShowCreateModal(true)}>
              <div className="trigger-avatar">
                {(user.name || 'U').charAt(0).toUpperCase()}
              </div>
              <div className="trigger-placeholder">
                Share your latest travel story or destination photo...
              </div>
              <button className="btn-create-post">
                <Plus size={18} /> Post
              </button>
            </div>
          )}

          {/* Posts Feed */}
          {loading ? (
            <div className="feed-loading glass-panel">Loading traveler posts...</div>
          ) : feed.length === 0 ? (
            <div className="empty-feed glass-panel">
              <Compass size={48} className="empty-icon" />
              <h3>Your Feed is Quiet</h3>
              <p>Follow travelers or publish your first travel post to inspire the community!</p>
              {user && (
                <button className="btn-primary mt-4" onClick={() => setShowCreateModal(true)}>
                  Create First Post
                </button>
              )}
            </div>
          ) : (
            <div className="posts-list">
              {feed.map(({ post, isLiked, isSaved, isFollowingAuthor }) => (
                <article key={post.id} className="post-card glass-panel animate-fade-in">
                  {/* Post Header */}
                  <header className="post-header">
                    <div className="post-author-box">
                      <div className="post-author-avatar">
                        {post.authorAvatar ? (
                          <img src={post.authorAvatar} alt="" />
                        ) : (
                          (post.authorName || 'U').charAt(0).toUpperCase()
                        )}
                      </div>
                      <div>
                        <h4 className="post-author-name">{post.authorName}</h4>
                        {post.destination && (
                          <span className="post-destination"><MapPin size={12} /> {post.destination}</span>
                        )}
                      </div>
                    </div>

                    {user && user.id !== post.authorId && (
                      <div className="post-header-actions">
                        <button
                          className={`btn-follow-sm ${isFollowingAuthor ? 'following' : ''}`}
                          onClick={() => handleFollowToggle(post.authorId)}
                        >
                          {isFollowingAuthor ? <><UserCheck size={14} /> Following</> : <><UserPlus size={14} /> Follow</>}
                        </button>
                        <button
                          className="btn-chat-sm"
                          onClick={() => setChatTargetUser({ id: post.authorId, name: post.authorName })}
                          title="Message Traveler"
                        >
                          <Send size={14} />
                        </button>
                      </div>
                    )}
                  </header>

                  {/* Post Media */}
                  {post.mediaUrls && post.mediaUrls.length > 0 && (
                    <div className="post-media-box">
                      <img src={post.mediaUrls[0]} alt="Travel post" />
                    </div>
                  )}

                  {/* Post Content */}
                  <div className="post-body">
                    <p className="post-caption">{post.caption}</p>
                    {post.hashtags && post.hashtags.length > 0 && (
                      <div className="post-hashtags">
                        {post.hashtags.map((tag, idx) => (
                          <span key={idx} className="hashtag">#{tag}</span>
                        ))}
                      </div>
                    )}
                  </div>

                  {/* Post Action Buttons */}
                  <footer className="post-footer">
                    <div className="post-actions-left">
                      <button
                        className={`action-btn ${isLiked ? 'liked' : ''}`}
                        onClick={() => handleToggleLike(post.id)}
                      >
                        <Heart size={20} className={isLiked ? 'fill-heart' : ''} />
                        <span>{post.likesCount || 0}</span>
                      </button>

                      <button
                        className="action-btn"
                        onClick={() => handleOpenComments(post.id)}
                      >
                        <MessageCircle size={20} />
                        <span>{post.commentsCount || 0}</span>
                      </button>

                      <button className="action-btn" onClick={() => navigator.clipboard.writeText(window.location.href)}>
                        <Share2 size={20} />
                      </button>
                    </div>

                    <button
                      className={`action-btn ${isSaved ? 'saved' : ''}`}
                      onClick={() => handleToggleSave(post.id)}
                    >
                      <Bookmark size={20} className={isSaved ? 'fill-bookmark' : ''} />
                    </button>
                  </footer>

                  {/* Comments Section */}
                  {activeCommentPostId === post.id && (
                    <div className="comments-drawer">
                      <div className="comments-list">
                        {comments.length === 0 ? (
                          <div className="no-comments">No comments yet. Be the first to reply!</div>
                        ) : (
                          comments.map(c => (
                            <div key={c.id} className="comment-item">
                              <div className="comment-avatar">{(c.userName || 'U').charAt(0)}</div>
                              <div className="comment-content">
                                <strong>{c.userName}</strong>
                                <p>{c.content}</p>
                              </div>
                            </div>
                          ))
                        )}
                      </div>

                      {user && (
                        <div className="comment-input-box">
                          <input
                            type="text"
                            placeholder="Add a comment..."
                            value={commentText}
                            onChange={(e) => setCommentText(e.target.value)}
                            onKeyDown={(e) => e.key === 'Enter' && handleAddComment(post.id)}
                          />
                          <button onClick={() => handleAddComment(post.id)}>
                            <Send size={16} />
                          </button>
                        </div>
                      )}
                    </div>
                  )}
                </article>
              ))}
            </div>
          )}
        </main>

        {/* Right Sidebar Column */}
        <aside className="sidebar-column">
          {/* Trending Travelers */}
          {trendingData && trendingData.trendingTravelers && (
            <div className="sidebar-widget glass-panel">
              <h3 className="widget-title"><Users size={18} /> Trending Travelers</h3>
              <div className="trending-users-list">
                {trendingData.trendingTravelers.slice(0, 5).map(tUser => (
                  <div key={tUser.id} className="t-user-item">
                    <div className="t-avatar">{(tUser.userId || 'U').charAt(0).toUpperCase()}</div>
                    <div className="t-info">
                      <strong className="t-name">Traveler #{tUser.userId.substring(0, 6)}</strong>
                      <span className="t-followers">{tUser.followersCount || 0} Followers</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Popular Hashtags */}
          <div className="sidebar-widget glass-panel">
            <h3 className="widget-title"><Hash size={18} /> Popular Travel Tags</h3>
            <div className="trending-tags-cloud">
              {['#Wanderlust', '#BeachGetaway', '#MountainTrek', '#LuxuryResort', '#SoloTraveler', '#FoodieTrips'].map((tag, i) => (
                <span key={i} className="trending-tag-pill">{tag}</span>
              ))}
            </div>
          </div>
        </aside>

      </div>

      {/* Post Creator Modal */}
      {showCreateModal && (
        <div className="story-modal-overlay" onClick={() => setShowCreateModal(false)}>
          <div className="admin-modal glass-panel" onClick={e => e.stopPropagation()}>
            <div className="modal-header">
              <h3><Image size={20} /> Create Travel Post</h3>
              <button className="btn-icon" onClick={() => setShowCreateModal(false)}>✕</button>
            </div>

            <form onSubmit={handleCreatePost} className="admin-form">
              <div className="form-group">
                <label>Photo/Video URL *</label>
                <input
                  type="url"
                  required
                  value={postForm.mediaUrls}
                  onChange={(e) => setPostForm({ ...postForm, mediaUrls: e.target.value })}
                  placeholder="https://images.unsplash.com/photo-..."
                />
              </div>

              <div className="form-grid">
                <div className="form-group">
                  <label>Destination</label>
                  <input
                    type="text"
                    value={postForm.destination}
                    onChange={(e) => setPostForm({ ...postForm, destination: e.target.value })}
                    placeholder="e.g. Manali, Himachal"
                  />
                </div>

                <div className="form-group">
                  <label>Location Name</label>
                  <input
                    type="text"
                    value={postForm.location}
                    onChange={(e) => setPostForm({ ...postForm, location: e.target.value })}
                    placeholder="e.g. Solang Valley"
                  />
                </div>
              </div>

              <div className="form-group full-width">
                <label>Caption *</label>
                <textarea
                  rows={3}
                  required
                  value={postForm.caption}
                  onChange={(e) => setPostForm({ ...postForm, caption: e.target.value })}
                  placeholder="Write an inspiring story about your journey..."
                />
              </div>

              <div className="form-group full-width">
                <label>Hashtags (comma separated)</label>
                <input
                  type="text"
                  value={postForm.hashtags}
                  onChange={(e) => setPostForm({ ...postForm, hashtags: e.target.value })}
                  placeholder="mountains, snow, adventure"
                />
              </div>

              <div className="form-actions">
                <button type="button" className="btn-cancel" onClick={() => setShowCreateModal(false)}>Cancel</button>
                <button type="submit" className="btn-primary" disabled={isPublishing}>
                  {isPublishing ? 'Publishing...' : 'Publish Post'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Private Chat Drawer */}
      {chatTargetUser && (
        <ChatDrawer
          targetUser={chatTargetUser}
          onClose={() => setChatTargetUser(null)}
        />
      )}
    </section>
  );
};

export default SocialFeed;
