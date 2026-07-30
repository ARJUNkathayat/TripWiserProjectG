import React, { useState, useEffect, useContext } from 'react';
import { Plus, X, Camera, Clock, Send } from 'lucide-react';
import { AuthContext } from '../context/AuthContext';
import { fetchActiveStories, publishTravelStory } from '../services/api';

const TravelStoriesViewer = ({ onStoryCreated }) => {
  const { user } = useContext(AuthContext);
  const [stories, setStories] = useState([]);
  const [activeStory, setActiveStory] = useState(null);
  const [showUploadModal, setShowUploadModal] = useState(false);
  const [storyForm, setStoryForm] = useState({ mediaUrl: '', caption: '', location: '' });
  const [isSubmitting, setIsSubmitting] = useState(false);

  useEffect(() => {
    loadStories();
  }, []);

  const loadStories = async () => {
    const data = await fetchActiveStories();
    setStories(data || []);
  };

  const handlePublish = async (e) => {
    e.preventDefault();
    if (!storyForm.mediaUrl.trim()) return;
    setIsSubmitting(true);
    try {
      await publishTravelStory(storyForm);
      setShowUploadModal(false);
      setStoryForm({ mediaUrl: '', caption: '', location: '' });
      loadStories();
      if (onStoryCreated) onStoryCreated();
    } catch (err) {
      console.error("Failed to publish story", err);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="stories-bar-container">
      <div className="stories-reel">
        {/* Add Story Button */}
        <div className="story-circle add-story" onClick={() => setShowUploadModal(true)}>
          <div className="story-avatar add-icon-bg">
            <Plus size={24} color="#10b981" />
          </div>
          <span className="story-username">Your Story</span>
        </div>

        {/* Stories List */}
        {stories.map((story) => (
          <div key={story.id} className="story-circle" onClick={() => setActiveStory(story)}>
            <div className="story-avatar-border">
              <div className="story-avatar">
                {story.userAvatar ? (
                  <img src={story.userAvatar} alt="" />
                ) : (
                  (story.userName || 'U').charAt(0).toUpperCase()
                )}
              </div>
            </div>
            <span className="story-username">{story.userName || 'Traveler'}</span>
          </div>
        ))}
      </div>

      {/* Story View Modal */}
      {activeStory && (
        <div className="story-modal-overlay" onClick={() => setActiveStory(null)}>
          <div className="story-view-card glass-panel" onClick={(e) => e.stopPropagation()}>
            <button className="story-close-btn" onClick={() => setActiveStory(null)}>
              <X size={20} />
            </button>
            <div className="story-header">
              <div className="story-user-info">
                <div className="story-mini-avatar">
                  {(activeStory.userName || 'U').charAt(0)}
                </div>
                <div>
                  <strong>{activeStory.userName}</strong>
                  {activeStory.location && <span className="story-loc">• {activeStory.location}</span>}
                </div>
              </div>
              <span className="story-timer"><Clock size={14} /> 24h Story</span>
            </div>

            <div className="story-media-box">
              <img src={activeStory.mediaUrl} alt="Story" />
              {activeStory.caption && (
                <div className="story-caption-overlay">{activeStory.caption}</div>
              )}
            </div>
          </div>
        </div>
      )}

      {/* Story Upload Modal */}
      {showUploadModal && (
        <div className="story-modal-overlay" onClick={() => setShowUploadModal(false)}>
          <div className="story-upload-card glass-panel" onClick={(e) => e.stopPropagation()}>
            <div className="modal-header">
              <h3><Camera size={20} /> Share 24-Hour Story</h3>
              <button className="btn-icon" onClick={() => setShowUploadModal(false)}><X size={20} /></button>
            </div>
            <form onSubmit={handlePublish} className="admin-form">
              <div className="form-group">
                <label>Photo URL *</label>
                <input
                  type="url"
                  required
                  value={storyForm.mediaUrl}
                  onChange={(e) => setStoryForm({ ...storyForm, mediaUrl: e.target.value })}
                  placeholder="https://images.unsplash.com/photo-..."
                />
              </div>
              <div className="form-group">
                <label>Caption</label>
                <input
                  type="text"
                  value={storyForm.caption}
                  onChange={(e) => setStoryForm({ ...storyForm, caption: e.target.value })}
                  placeholder="e.g. Sunset vibes in Goa 🌅"
                />
              </div>
              <div className="form-group">
                <label>Location</label>
                <input
                  type="text"
                  value={storyForm.location}
                  onChange={(e) => setStoryForm({ ...storyForm, location: e.target.value })}
                  placeholder="e.g. Anjuna Beach, Goa"
                />
              </div>
              <button type="submit" className="btn-primary w-full mt-4" disabled={isSubmitting}>
                <Send size={16} /> {isSubmitting ? 'Sharing...' : 'Share to Story'}
              </button>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default TravelStoriesViewer;
