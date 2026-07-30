import React, { useContext, useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { AuthContext } from '../context/AuthContext';
import { getUserBookings, updateBookingStatus, fetchGamificationProfile, claimDailyCheckin } from '../services/api';
import {
  User, Mail, Calendar, Plane, CreditCard, LogOut, Compass, MapPin, Award,
  Trophy, Coins, Flame, Star, CheckCircle, Gift, Shield, Sparkles, Tag
} from 'lucide-react';
import './Profile.css';

const Profile = () => {
  const { user, logout } = useContext(AuthContext);
  const navigate = useNavigate();
  const [bookings, setBookings] = useState([]);
  const [gamData, setGamData] = useState(null);
  const [activeTab, setActiveTab] = useState('bookings');
  const [isLoading, setIsLoading] = useState(true);
  const [streakClaimedMsg, setStreakClaimedMsg] = useState(null);

  useEffect(() => {
    if (!user) {
      navigate('/profile');
      return;
    }

    const loadProfileData = async () => {
      try {
        const [bData, gData] = await Promise.all([
          getUserBookings(user.id),
          fetchGamificationProfile()
        ]);
        setBookings(bData || []);
        setGamData(gData);
      } catch (err) {
        console.error("Failed to load profile data", err);
      } finally {
        setIsLoading(false);
      }
    };

    loadProfileData();
  }, [user, navigate]);

  const handleCancel = async (bookingId) => {
    try {
      await updateBookingStatus(bookingId, 'CANCELLED');
      const data = await getUserBookings(user.id);
      setBookings(data || []);
    } catch (err) {
      console.error("Failed to cancel booking", err);
    }
  };

  const handleDailyCheckin = async () => {
    try {
      const res = await claimDailyCheckin();
      if (res.claimed) {
        setStreakClaimedMsg(`Check-in complete! Gained +${res.xpGained} XP & +${res.coinsGained} Coins! 🔥`);
      } else {
        setStreakClaimedMsg(res.message);
      }
      const updatedGam = await fetchGamificationProfile();
      setGamData(updatedGam);
      setTimeout(() => setStreakClaimedMsg(null), 4000);
    } catch (err) {
      console.error("Failed daily checkin", err);
    }
  };

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  if (!user) return null;

  const gam = gamData?.gamification || {};
  const unlockedIds = gam.unlockedAchievementIds || [];
  const allAchievements = gamData?.allAchievements || [];
  const myCoupons = gamData?.myCoupons || [];
  const progressPercent = gamData?.progressPercent || 0;
  const nextLevelXp = gamData?.nextLevelXp || 100;

  const formatCurrency = (value) => {
    return new Intl.NumberFormat('en-IN', {
      style: 'currency',
      currency: 'INR',
      maximumFractionDigits: 0
    }).format(value);
  };

  const formatBookingPrice = (booking) => {
    if (booking.currencyUsed && booking.convertedPrice) {
      const symbols = {
        INR: '₹', USD: '$', EUR: '€', GBP: '£', AED: 'د.إ',
        JPY: '¥', AUD: 'A$', CAD: 'C$', SGD: 'S$'
      };
      const symbol = symbols[booking.currencyUsed] || '₹';
      return `${symbol}${Math.round(booking.convertedPrice).toLocaleString()}`;
    }
    return formatCurrency(booking.amount || 0);
  };

  const getTransportIcon = (type, bType) => {
    if (bType === 'hotel') {
      return <span className="transport-badge hotel">🏨 Hotel Stay</span>;
    }
    switch (type) {
      case 'private_jet': return <span className="transport-badge jet">✈️ Private Jet</span>;
      case 'first_flight': return <span className="transport-badge first">🎫 First Class</span>;
      case 'business_flight': return <span className="transport-badge business">💼 Business Class</span>;
      case 'economy_flight': return <span className="transport-badge economy">✈️ Economy Class</span>;
      default: return <span className="transport-badge flight">✈️ Flight</span>;
    }
  };

  return (
    <section className="profile-section">
      {/* Gamification Header Banner */}
      <div className="profile-gam-banner glass-panel animate-fade-in">
        <div className="gam-hero-left">
          <div className="profile-avatar-frame">
            {user.avatarUrl || user.photoUrl ? (
              <img src={user.avatarUrl || user.photoUrl} alt={user.name} className="profile-avatar-img" />
            ) : (
              <div className="profile-avatar gradient-avatar">
                {user.name ? user.name.charAt(0).toUpperCase() : 'U'}
              </div>
            )}
            <div className="level-badge-overlay">Lvl {gam.level || 1}</div>
          </div>

          <div className="profile-hero-info">
            <h2 className="profile-name">{user.name || 'Traveler'}</h2>
            <p className="profile-email">{user.email}</p>

            {/* XP Progress Bar */}
            <div className="xp-bar-container">
              <div className="xp-bar-header">
                <span>XP Progress</span>
                <strong>{gam.xp || 0} / {nextLevelXp} XP</strong>
              </div>
              <div className="xp-track">
                <div className="xp-fill" style={{ width: `${progressPercent}%` }}></div>
              </div>
            </div>
          </div>
        </div>

        <div className="gam-hero-right">
          <div className="gam-stat-pill">
            <Coins size={22} className="stat-icon-coin" />
            <div>
              <span className="stat-label">Travel Coins</span>
              <strong className="stat-value">{gam.coins || 0}</strong>
            </div>
          </div>

          <div className="gam-stat-pill">
            <Flame size={22} className="stat-icon-streak" />
            <div>
              <span className="stat-label">Daily Streak</span>
              <strong className="stat-value">{gam.currentStreak || 0} Days</strong>
            </div>
          </div>

          <button className="btn-checkin" onClick={handleDailyCheckin}>
            <Sparkles size={16} /> Claim Daily Reward
          </button>
        </div>
      </div>

      {streakClaimedMsg && (
        <div className="streak-toast animate-fade-in">
          <CheckCircle size={18} /> {streakClaimedMsg}
        </div>
      )}

      {/* Navigation Tabs */}
      <div className="profile-tabs">
        <button className={`prof-tab ${activeTab === 'bookings' ? 'active' : ''}`} onClick={() => setActiveTab('bookings')}>
          <Compass size={18} /> My Bookings ({bookings.length})
        </button>
        <button className={`prof-tab ${activeTab === 'badges' ? 'active' : ''}`} onClick={() => setActiveTab('badges')}>
          <Award size={18} /> Achievements & Badges ({unlockedIds.length}/{allAchievements.length})
        </button>
        <button className={`prof-tab ${activeTab === 'stats' ? 'active' : ''}`} onClick={() => setActiveTab('stats')}>
          <Trophy size={18} /> Travel Stats
        </button>
        <button className={`prof-tab ${activeTab === 'coupons' ? 'active' : ''}`} onClick={() => setActiveTab('coupons')}>
          <Tag size={18} /> My Discount Vouchers ({myCoupons.length})
        </button>
        <button className="prof-tab logout-tab" onClick={handleLogout}>
          <LogOut size={18} /> Log Out
        </button>
      </div>

      {/* Main Content Area */}
      <div className="profile-content">

        {/* Tab 1: Bookings */}
        {activeTab === 'bookings' && (
          <div className="bookings-card glass-panel animate-fade-in">
            <h3 className="card-title">Your Premium Bookings</h3>
            {isLoading ? (
              <div className="loading-state"><div className="spinner"></div><p>Fetching itinerary...</p></div>
            ) : bookings.length === 0 ? (
              <div className="empty-state">
                <Compass size={48} className="empty-icon" />
                <h4>No bookings found</h4>
                <p>Explore exclusive travel options and book your next premium getaway.</p>
                <button onClick={() => navigate('/')} className="btn-primary mt-4">Explore Destinations</button>
              </div>
            ) : (
              <div className="bookings-list">
                {bookings.map((booking) => (
                  <div key={booking.id} className="booking-item">
                    <div className="booking-main">
                      <div className="booking-dest-info">
                        <MapPin className="dest-icon" size={18} />
                        <div>
                          <h4 className="booking-destination">
                            {booking.bookingType === 'hotel' ? '🏨 ' : ''}
                            {booking.bookingType !== 'hotel' && booking.origin ? `${booking.origin.toUpperCase()} ➔ ` : ''}
                            {booking.destination ? booking.destination.toUpperCase() : 'Unknown'}
                          </h4>
                          <p className="booking-date">
                            <Calendar size={14} className="inline-icon" /> {booking.travelDate || 'Date TBD'}
                          </p>
                        </div>
                      </div>
                      <div className="booking-details-sub">
                        {getTransportIcon(booking.transportType, booking.bookingType)}
                        <span className={`status-badge ${booking.status ? booking.status.toLowerCase() : 'pending'}`}>
                          {booking.status || 'PENDING'}
                        </span>
                      </div>
                    </div>

                    <div className="booking-footer">
                      <div className="booking-meta" style={{ display: 'flex', flexDirection: 'column', gap: '4px', alignItems: 'flex-start' }}>
                        <div>
                          <span>Travelers: <strong>{booking.travelers || 1}</strong></span>
                          <span className="divider-dot">•</span>
                          <span>Amount: <strong>{formatBookingPrice(booking)}</strong></span>
                        </div>
                        {booking.currencyUsed && booking.currencyUsed !== 'INR' && (
                          <div style={{ fontSize: '0.78rem', color: 'var(--text-muted)', marginTop: '4px' }}>
                            Invoice: ₹{(booking.originalPrice || booking.amount).toLocaleString()} @ (1 INR = {booking.exchangeRate} {booking.currencyUsed})
                          </div>
                        )}
                      </div>
                      {booking.status !== 'CANCELLED' && (
                        <button onClick={() => handleCancel(booking.id)} className="btn-cancel-booking">Cancel Booking</button>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}

        {/* Tab 2: Achievements & Badges */}
        {activeTab === 'badges' && (
          <div className="badges-card glass-panel animate-fade-in">
            <h3 className="card-title">Achievement Badges ({unlockedIds.length} Unlocked)</h3>
            <div className="badges-grid">
              {allAchievements.map((ach) => {
                const isUnlocked = unlockedIds.includes(ach.id);
                return (
                  <div key={ach.id} className={`badge-item ${isUnlocked ? 'unlocked' : 'locked'}`}>
                    <div className="badge-icon-box">
                      <Award size={28} className="badge-icon" />
                      {isUnlocked && <CheckCircle size={16} className="unlocked-check" />}
                    </div>
                    <h4 className="badge-name">{ach.title}</h4>
                    <p className="badge-desc">{ach.description}</p>
                    <div className="badge-reward">+{ach.xpReward} XP • +{ach.coinReward} Coins</div>
                  </div>
                );
              })}
            </div>
          </div>
        )}

        {/* Tab 3: Travel Stats */}
        {activeTab === 'stats' && (
          <div className="stats-card glass-panel animate-fade-in">
            <h3 className="card-title">Your Travel Statistics</h3>
            <div className="stats-overview-grid">
              <div className="stat-box">
                <Compass size={28} className="stat-box-icon" />
                <h4>{gam.tripsCount || 0}</h4>
                <p>Trips Completed</p>
              </div>
              <div className="stat-box">
                <Star size={28} className="stat-box-icon" />
                <h4>{gam.reviewsCount || 0}</h4>
                <p>Reviews Written</p>
              </div>
              <div className="stat-box">
                <Flame size={28} className="stat-box-icon" />
                <h4>{gam.longestStreak || 0} Days</h4>
                <p>Longest Login Streak</p>
              </div>
              <div className="stat-box">
                <Trophy size={28} className="stat-box-icon" />
                <h4>Level {gam.level || 1}</h4>
                <p>Current Explorer Rank</p>
              </div>
            </div>
          </div>
        )}

        {/* Tab 4: My Discount Vouchers */}
        {activeTab === 'coupons' && (
          <div className="coupons-card glass-panel animate-fade-in">
            <h3 className="card-title">My Claimed Discount Vouchers</h3>
            {myCoupons.length === 0 ? (
              <div className="empty-state">
                <Gift size={48} className="empty-icon" />
                <h4>No Vouchers Claimed</h4>
                <p>Spend your Travel Coins in the Rewards Store to get exclusive discounts!</p>
                <button onClick={() => navigate('/rewards')} className="btn-primary mt-4">Visit Rewards Store</button>
              </div>
            ) : (
              <div className="user-coupons-grid">
                {myCoupons.map((c) => (
                  <div key={c.id} className="user-coupon-card glass-panel">
                    <div className="coupon-card-header">
                      <Tag size={20} className="text-accent" />
                      <span className="coupon-discount-val">
                        {c.discountType === 'PERCENTAGE' ? `${c.discountAmount}% OFF` : `₹${c.discountAmount} OFF`}
                      </span>
                    </div>
                    <h4 className="coupon-title">{c.title}</h4>
                    <p className="coupon-desc">{c.description}</p>
                    <div className="coupon-code-box">
                      <span className="code-label">PROMO CODE:</span>
                      <strong className="code-val">{c.couponCode}</strong>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}

      </div>
    </section>
  );
};

export default Profile;
