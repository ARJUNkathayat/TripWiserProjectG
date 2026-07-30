import React, { useState, useEffect, useContext } from 'react';
import { BookOpen, Plus, Clock, DollarSign, Lightbulb, Heart, Eye, Tag, X, Send } from 'lucide-react';
import { AuthContext } from '../context/AuthContext';
import { fetchTravelBlogs, createTravelBlog } from '../services/api';
import './TravelBlogs.css';

const CATEGORIES = ['ALL', 'Solo Travel', 'Luxury', 'Budget', 'Food & Dining', 'Adventure', 'Cultural'];

const TravelBlogs = () => {
  const { user } = useContext(AuthContext);
  const [blogs, setBlogs] = useState([]);
  const [activeCategory, setActiveCategory] = useState('ALL');
  const [selectedBlog, setSelectedBlog] = useState(null);
  const [showCreateModal, setShowCreateModal] = useState(false);
  const [loading, setLoading] = useState(true);

  const [blogForm, setBlogForm] = useState({
    title: '',
    content: '',
    coverImage: '',
    category: 'Solo Travel',
    destination: '',
    estimatedCost: '',
    tips: ''
  });
  const [isSubmitting, setIsSubmitting] = useState(false);

  useEffect(() => {
    loadBlogs(activeCategory);
  }, [activeCategory]);

  const loadBlogs = async (cat) => {
    setLoading(true);
    const data = await fetchTravelBlogs(cat === 'ALL' ? '' : cat);
    setBlogs(data || []);
    setLoading(false);
  };

  const handlePublishBlog = async (e) => {
    e.preventDefault();
    if (!blogForm.title.trim() || !blogForm.content.trim()) return;
    setIsSubmitting(true);

    try {
      const payload = {
        title: blogForm.title.trim(),
        content: blogForm.content.trim(),
        coverImage: blogForm.coverImage.trim() || 'https://images.unsplash.com/photo-1488646953014-85cb44e25828',
        category: blogForm.category,
        destination: blogForm.destination.trim(),
        estimatedCost: blogForm.estimatedCost.trim(),
        tips: blogForm.tips.split(',').map(t => t.trim()).filter(Boolean)
      };

      await createTravelBlog(payload);
      setShowCreateModal(false);
      setBlogForm({ title: '', content: '', coverImage: '', category: 'Solo Travel', destination: '', estimatedCost: '', tips: '' });
      loadBlogs(activeCategory);
    } catch (err) {
      console.error("Failed to create blog", err);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section className="blogs-section">
      <div className="blogs-container">
        {/* Header */}
        <div className="blogs-header">
          <div>
            <h1 className="blogs-title"><BookOpen size={32} className="title-icon" /> Traveler <span className="text-gradient">Blogs</span></h1>
            <p className="blogs-subtitle">In-depth travel guides, cost breakdowns, and real experiences written by global explorers.</p>
          </div>

          {user && (
            <button className="btn-primary" onClick={() => setShowCreateModal(true)}>
              <Plus size={18} /> Write Travel Blog
            </button>
          )}
        </div>

        {/* Category Bar */}
        <div className="blog-categories">
          {CATEGORIES.map(cat => (
            <button
              key={cat}
              className={`cat-btn ${activeCategory === cat ? 'active' : ''}`}
              onClick={() => setActiveCategory(cat)}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Blog Reading Modal / Detail View */}
        {selectedBlog ? (
          <div className="blog-reader glass-panel animate-fade-in">
            <button className="blog-back-btn" onClick={() => setSelectedBlog(null)}>← Back to Guides</button>
            <div className="blog-cover-box">
              <img src={selectedBlog.coverImage} alt={selectedBlog.title} />
              <span className="blog-cat-badge">{selectedBlog.category}</span>
            </div>

            <div className="blog-reader-content">
              <h1 className="reader-title">{selectedBlog.title}</h1>
              <div className="reader-meta">
                <span>By <strong>{selectedBlog.authorName}</strong></span>
                {selectedBlog.destination && <span>• Destination: <strong>{selectedBlog.destination}</strong></span>}
                {selectedBlog.estimatedCost && <span className="cost-tag"><DollarSign size={14} /> Cost: <strong>{selectedBlog.estimatedCost}</strong></span>}
              </div>

              <div className="reader-body">
                {selectedBlog.content.split('\n').map((paragraph, i) => (
                  <p key={i}>{paragraph}</p>
                ))}
              </div>

              {selectedBlog.tips && selectedBlog.tips.length > 0 && (
                <div className="blog-tips-box">
                  <h3><Lightbulb size={20} className="tip-icon" /> Insider Travel Tips</h3>
                  <ul>
                    {selectedBlog.tips.map((tip, idx) => (
                      <li key={idx}>{tip}</li>
                    ))}
                  </ul>
                </div>
              )}
            </div>
          </div>
        ) : (
          /* Blogs Grid */
          <div className="blogs-grid">
            {loading ? (
              <div className="blogs-loading glass-panel">Loading travel guides...</div>
            ) : blogs.length === 0 ? (
              <div className="blogs-empty glass-panel">No blogs published in this category yet. Be the first to share your journey!</div>
            ) : (
              blogs.map(blog => (
                <article key={blog.id} className="blog-card glass-panel" onClick={() => setSelectedBlog(blog)}>
                  <div className="blog-card-img">
                    <img src={blog.coverImage || 'https://images.unsplash.com/photo-1488646953014-85cb44e25828'} alt={blog.title} />
                    <span className="blog-card-cat">{blog.category}</span>
                  </div>

                  <div className="blog-card-body">
                    <h3 className="blog-card-title">{blog.title}</h3>
                    <p className="blog-card-excerpt">{blog.content.substring(0, 120)}...</p>

                    <div className="blog-card-footer">
                      <span className="blog-author">{blog.authorName}</span>
                      {blog.estimatedCost && <span className="blog-cost">{blog.estimatedCost}</span>}
                    </div>
                  </div>
                </article>
              ))
            )}
          </div>
        )}
      </div>

      {/* Write Blog Modal */}
      {showCreateModal && (
        <div className="story-modal-overlay" onClick={() => setShowCreateModal(false)}>
          <div className="admin-modal glass-panel" onClick={e => e.stopPropagation()}>
            <div className="modal-header">
              <h3><BookOpen size={20} /> Publish Travel Blog</h3>
              <button className="btn-icon" onClick={() => setShowCreateModal(false)}><X size={20} /></button>
            </div>

            <form onSubmit={handlePublishBlog} className="admin-form">
              <div className="form-group">
                <label>Blog Title *</label>
                <input
                  type="text"
                  required
                  value={blogForm.title}
                  onChange={e => setBlogForm({ ...blogForm, title: e.target.value })}
                  placeholder="e.g. 7 Days Ultimate Backpacking Guide to Himachal"
                />
              </div>

              <div className="form-grid">
                <div className="form-group">
                  <label>Category</label>
                  <select
                    value={blogForm.category}
                    onChange={e => setBlogForm({ ...blogForm, category: e.target.value })}
                  >
                    <option value="Solo Travel">Solo Travel</option>
                    <option value="Luxury">Luxury</option>
                    <option value="Budget">Budget</option>
                    <option value="Food & Dining">Food & Dining</option>
                    <option value="Adventure">Adventure</option>
                    <option value="Cultural">Cultural</option>
                  </select>
                </div>

                <div className="form-group">
                  <label>Destination</label>
                  <input
                    type="text"
                    value={blogForm.destination}
                    onChange={e => setBlogForm({ ...blogForm, destination: e.target.value })}
                    placeholder="e.g. Manali & Kasol"
                  />
                </div>
              </div>

              <div className="form-grid">
                <div className="form-group">
                  <label>Estimated Cost</label>
                  <input
                    type="text"
                    value={blogForm.estimatedCost}
                    onChange={e => setBlogForm({ ...blogForm, estimatedCost: e.target.value })}
                    placeholder="e.g. ₹15,000 / person"
                  />
                </div>

                <div className="form-group">
                  <label>Cover Image URL</label>
                  <input
                    type="url"
                    value={blogForm.coverImage}
                    onChange={e => setBlogForm({ ...blogForm, coverImage: e.target.value })}
                    placeholder="https://images.unsplash.com/photo-..."
                  />
                </div>
              </div>

              <div className="form-group full-width">
                <label>Blog Guide Content *</label>
                <textarea
                  rows={6}
                  required
                  value={blogForm.content}
                  onChange={e => setBlogForm({ ...blogForm, content: e.target.value })}
                  placeholder="Write your detailed travel itinerary, places to visit, stay recommendations..."
                />
              </div>

              <div className="form-group full-width">
                <label>Insider Tips (comma separated)</label>
                <input
                  type="text"
                  value={blogForm.tips}
                  onChange={e => setBlogForm({ ...blogForm, tips: e.target.value })}
                  placeholder="Book Volvo buses in advance, Carry cash for local cafes"
                />
              </div>

              <div className="form-actions">
                <button type="button" className="btn-cancel" onClick={() => setShowCreateModal(false)}>Cancel</button>
                <button type="submit" className="btn-primary" disabled={isSubmitting}>
                  {isSubmitting ? 'Publishing...' : 'Publish Guide'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </section>
  );
};

export default TravelBlogs;
