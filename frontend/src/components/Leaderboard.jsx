import React, { useState, useEffect } from 'react';
import { Trophy, Award, Star, Compass, Flame, Medal } from 'lucide-react';
import { fetchLeaderboard } from '../services/api';
import './Leaderboard.css';

const Leaderboard = () => {
  const [activeTab, setActiveTab] = useState('XP');
  const [leaderboardData, setLeaderboardData] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadLeaderboard(activeTab);
  }, [activeTab]);

  const loadLeaderboard = async (type) => {
    setLoading(true);
    const data = await fetchLeaderboard(type);
    setLeaderboardData(data);
    setLoading(false);
  };

  const topThree = leaderboardData.slice(0, 3);
  const remaining = leaderboardData.slice(3);

  return (
    <section className="leaderboard-section">
      <div className="leaderboard-container">
        <div className="leaderboard-header text-center">
          <Trophy size={48} className="leaderboard-trophy-icon" />
          <h1 className="leaderboard-title">Traveler <span className="text-gradient">Leaderboard</span></h1>
          <p className="leaderboard-subtitle">Recognizing the top explorers, reviewers, and journey masters in our community.</p>
        </div>

        {/* Tab Filters */}
        <div className="leaderboard-tabs">
          <button
            className={`lb-tab ${activeTab === 'XP' ? 'active' : ''}`}
            onClick={() => setActiveTab('XP')}
          >
            <Trophy size={18} /> Highest XP
          </button>
          <button
            className={`lb-tab ${activeTab === 'TRIPS' ? 'active' : ''}`}
            onClick={() => setActiveTab('TRIPS')}
          >
            <Compass size={18} /> Most Trips
          </button>
          <button
            className={`lb-tab ${activeTab === 'REVIEWS' ? 'active' : ''}`}
            onClick={() => setActiveTab('REVIEWS')}
          >
            <Star size={18} /> Most Reviews
          </button>
        </div>

        {loading ? (
          <div className="lb-loading glass-panel">Loading rankings...</div>
        ) : (
          <>
            {/* Top 3 Podium */}
            {topThree.length > 0 && (
              <div className="podium-grid">
                {/* 2nd Place */}
                {topThree[1] && (
                  <div className="podium-card rank-2 glass-panel">
                    <div className="podium-badge"><Medal size={24} color="#c0c0c0" /></div>
                    <div className="podium-avatar">{(topThree[1].userName || 'Traveler').charAt(0)}</div>
                    <h3 className="podium-name">{topThree[1].userName || 'Explorer'}</h3>
                    <span className="podium-level">Lvl {topThree[1].level}</span>
                    <div className="podium-metric">
                      {activeTab === 'XP' && `${topThree[1].xp} XP`}
                      {activeTab === 'TRIPS' && `${topThree[1].tripsCount || 0} Trips`}
                      {activeTab === 'REVIEWS' && `${topThree[1].reviewsCount || 0} Reviews`}
                    </div>
                  </div>
                )}

                {/* 1st Place */}
                {topThree[0] && (
                  <div className="podium-card rank-1 glass-panel">
                    <div className="podium-badge"><Trophy size={32} color="#ffd700" /></div>
                    <div className="podium-avatar gold">{(topThree[0].userName || 'Traveler').charAt(0)}</div>
                    <h3 className="podium-name">{topThree[0].userName || 'Master Explorer'}</h3>
                    <span className="podium-level">Lvl {topThree[0].level}</span>
                    <div className="podium-metric gold-text">
                      {activeTab === 'XP' && `${topThree[0].xp} XP`}
                      {activeTab === 'TRIPS' && `${topThree[0].tripsCount || 0} Trips`}
                      {activeTab === 'REVIEWS' && `${topThree[0].reviewsCount || 0} Reviews`}
                    </div>
                  </div>
                )}

                {/* 3rd Place */}
                {topThree[2] && (
                  <div className="podium-card rank-3 glass-panel">
                    <div className="podium-badge"><Medal size={24} color="#cd7f32" /></div>
                    <div className="podium-avatar">{(topThree[2].userName || 'Traveler').charAt(0)}</div>
                    <h3 className="podium-name">{topThree[2].userName || 'Adventurer'}</h3>
                    <span className="podium-level">Lvl {topThree[2].level}</span>
                    <div className="podium-metric">
                      {activeTab === 'XP' && `${topThree[2].xp} XP`}
                      {activeTab === 'TRIPS' && `${topThree[2].tripsCount || 0} Trips`}
                      {activeTab === 'REVIEWS' && `${topThree[2].reviewsCount || 0} Reviews`}
                    </div>
                  </div>
                )}
              </div>
            )}

            {/* Remaining Ranking List */}
            <div className="lb-list glass-panel">
              {leaderboardData.length === 0 ? (
                <div className="lb-empty">No ranking data available yet. Start exploring to claim your place!</div>
              ) : (
                leaderboardData.map((item, idx) => (
                  <div key={item.id || idx} className="lb-row">
                    <div className="lb-rank">#{idx + 1}</div>
                    <div className="lb-user">
                      <div className="lb-avatar">{item.userName?.charAt(0) || 'U'}</div>
                      <div>
                        <div className="lb-name">{item.userName || 'Traveler'}</div>
                        <div className="lb-sub">Level {item.level} • {item.currentStreak || 0} day streak 🔥</div>
                      </div>
                    </div>
                    <div className="lb-val">
                      {activeTab === 'XP' && <strong>{item.xp} XP</strong>}
                      {activeTab === 'TRIPS' && <strong>{item.tripsCount || 0} Completed Trips</strong>}
                      {activeTab === 'REVIEWS' && <strong>{item.reviewsCount || 0} Reviews Written</strong>}
                    </div>
                  </div>
                ))
              )}
            </div>
          </>
        )}
      </div>
    </section>
  );
};

export default Leaderboard;
