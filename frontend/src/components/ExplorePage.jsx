import React, { useState, useEffect } from 'react';
import { Search, Compass, Users, MapPin, Hash, BookOpen, Star, Camera } from 'lucide-react';
import { fetchExploreData, searchSocialAll } from '../services/api';
import './ExplorePage.css';

const ExplorePage = () => {
  const [query, setQuery] = useState('');
  const [exploreData, setExploreData] = useState(null);
  const [searchResults, setSearchResults] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadExplore();
  }, []);

  const loadExplore = async () => {
    setLoading(true);
    const data = await fetchExploreData();
    setExploreData(data);
    setLoading(false);
  };

  const handleSearch = async (e) => {
    e.preventDefault();
    if (!query.trim()) {
      setSearchResults(null);
      return;
    }
    const res = await searchSocialAll(query.trim());
    setSearchResults(res);
  };

  return (
    <section className="explore-section">
      <div className="explore-container">
        {/* Search Header */}
        <div className="explore-header">
          <h1 className="explore-title"><Compass size={32} className="title-icon" /> Explore <span className="text-gradient">Tripwiser</span></h1>
          <p className="explore-subtitle">Search travelers, trending destinations, photos, and hashtags worldwide.</p>

          <form onSubmit={handleSearch} className="explore-search-bar glass-panel">
            <Search size={20} className="search-icon" />
            <input
              type="text"
              placeholder="Search by user, destination (e.g. Goa), hashtag (#beach), or country..."
              value={query}
              onChange={(e) => setQuery(e.target.value)}
            />
            <button type="submit" className="btn-primary-sm">Search</button>
          </form>
        </div>

        {/* Search Results Display */}
        {searchResults ? (
          <div className="search-results-box glass-panel animate-fade-in">
            <h2 className="section-heading">Search Results for "{query}"</h2>

            {/* Users */}
            {searchResults.users && searchResults.users.length > 0 && (
              <div className="res-group">
                <h3><Users size={18} /> Travelers Found</h3>
                <div className="user-res-grid">
                  {searchResults.users.map(u => (
                    <div key={u.id} className="user-res-card">
                      <div className="u-avatar">{(u.name || 'U').charAt(0)}</div>
                      <div>
                        <strong>{u.name}</strong>
                        <span className="u-email">{u.email}</span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Posts */}
            {searchResults.posts && searchResults.posts.length > 0 && (
              <div className="res-group">
                <h3><Camera size={18} /> Destination Posts</h3>
                <div className="photo-explore-grid">
                  {searchResults.posts.map(p => (
                    <div key={p.id} className="photo-card">
                      {p.mediaUrls && p.mediaUrls[0] && <img src={p.mediaUrls[0]} alt="" />}
                      <div className="photo-caption-overlay">{p.destination || p.caption}</div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Blogs */}
            {searchResults.blogs && searchResults.blogs.length > 0 && (
              <div className="res-group">
                <h3><BookOpen size={18} /> Travel Blogs</h3>
                <div className="blog-res-grid">
                  {searchResults.blogs.map(b => (
                    <div key={b.id} className="blog-res-item">
                      <strong>{b.title}</strong>
                      <span className="b-author">By {b.authorName}</span>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        ) : (
          /* Default Trending Explore View */
          exploreData && (
            <div className="explore-grid-layout">
              {/* Popular Travel Photos */}
              <div className="explore-section-block">
                <h2 className="section-heading"><Camera size={20} /> Top Travel Photos</h2>
                <div className="photo-explore-grid">
                  {exploreData.popularPosts && exploreData.popularPosts.map(post => (
                    <div key={post.id} className="photo-card glass-panel">
                      {post.mediaUrls && post.mediaUrls[0] && <img src={post.mediaUrls[0]} alt="" />}
                      <div className="photo-caption-overlay">
                        <span>{post.destination || 'Travel Spot'}</span>
                        <small>❤️ {post.likesCount || 0}</small>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Trending Travelers */}
              <div className="explore-section-block">
                <h2 className="section-heading"><Users size={20} /> Popular Explorers</h2>
                <div className="explorers-grid">
                  {exploreData.trendingTravelers && exploreData.trendingTravelers.map(tUser => (
                    <div key={tUser.id} className="explorer-card glass-panel">
                      <div className="explorer-avatar">{(tUser.userId || 'U').charAt(0).toUpperCase()}</div>
                      <h4>Traveler #{tUser.userId.substring(0, 6)}</h4>
                      <span className="explorer-count">{tUser.followersCount || 0} Followers</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )
        )}
      </div>
    </section>
  );
};

export default ExplorePage;
