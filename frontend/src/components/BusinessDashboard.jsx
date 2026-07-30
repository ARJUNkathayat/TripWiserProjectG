import React, { useState, useEffect, useContext } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  LayoutDashboard, Building2, UtensilsCrossed, Map, Car, Users, TreePalm, Home,
  Plus, Edit3, Trash2, X, Save, Shield, Loader2, CheckCircle, AlertCircle,
  Search, Star, Clock, DollarSign, Image, MapPin, Globe, Settings,
  MoreHorizontal
} from 'lucide-react';
import { AuthContext } from '../context/AuthContext';
import { getMyBusinessProfile, getFileUrl } from '../services/api';
import './BusinessDashboard.css';

const BUSINESS_TYPE_CONFIG = {
  HOTEL: { icon: Building2, label: 'Hotel', color: '#60a5fa', features: ['Manage Rooms', 'Pricing', 'Amenities', 'Room Availability', 'Images'] },
  RESTAURANT: { icon: UtensilsCrossed, label: 'Restaurant', color: '#f472b6', features: ['Manage Menu', 'Categories', 'Pricing', 'Offers', 'Food Images'] },
  TRAVEL_AGENCY: { icon: Map, label: 'Travel Agency', color: '#34d399', features: ['Tour Packages', 'Itineraries', 'Destinations', 'Pricing', 'Bookings'] },
  TOUR_GUIDE: { icon: Users, label: 'Tour Guide', color: '#fbbf24', features: ['Tour Listings', 'Schedule', 'Pricing', 'Reviews'] },
  CAR_RENTAL: { icon: Car, label: 'Car Rental', color: '#a78bfa', features: ['Vehicles', 'Pricing', 'Availability', 'Images'] },
  RESORT: { icon: TreePalm, label: 'Resort', color: '#2dd4bf', features: ['Rooms', 'Activities', 'Packages', 'Dining', 'Images'] },
  HOMESTAY: { icon: Home, label: 'Homestay', color: '#fb923c', features: ['Rooms', 'Amenities', 'Pricing', 'Photos'] },
  OTHER: { icon: MoreHorizontal, label: 'Other', color: '#94a3b8', features: ['Services', 'Pricing', 'Description'] },
};

const BusinessDashboard = () => {
  const { user, verificationStatus, businessType } = useContext(AuthContext);
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState('dashboard');
  const [profile, setProfile] = useState(null);
  const [loading, setLoading] = useState(true);
  const [notification, setNotification] = useState(null);

  useEffect(() => {
    if (!user || user.role !== 'BUSINESS_PARTNER') {
      navigate('/profile');
      return;
    }
    if (verificationStatus !== 'APPROVED') {
      navigate('/business/pending');
      return;
    }
    loadProfile();
  }, [user, verificationStatus]);

  const loadProfile = async () => {
    setLoading(true);
    const data = await getMyBusinessProfile();
    setProfile(data);
    setLoading(false);
  };

  const showNotif = (message, type = 'success') => {
    setNotification({ message, type });
    setTimeout(() => setNotification(null), 3000);
  };

  const config = BUSINESS_TYPE_CONFIG[profile?.businessType || businessType] || BUSINESS_TYPE_CONFIG.OTHER;
  const TypeIcon = config.icon;

  if (!user || user.role !== 'BUSINESS_PARTNER') {
    return (
      <section className="bd-section">
        <div className="bd-denied glass-panel animate-fade-in">
          <Shield size={48} className="denied-icon" />
          <h2>Access Denied</h2>
          <p>Only approved business partners can access this dashboard.</p>
        </div>
      </section>
    );
  }

  return (
    <section className="bd-section">
      {/* Notification */}
      {notification && (
        <div className={`bd-notif ${notification.type}`}>
          {notification.type === 'success' ? <CheckCircle size={18} /> : <AlertCircle size={18} />}
          {notification.message}
        </div>
      )}

      <div className="bd-container">
        {/* Sidebar */}
        <aside className="bd-sidebar glass-panel">
          <div className="bd-sidebar-header">
            <div className="bd-business-icon" style={{ background: `${config.color}22`, color: config.color }}>
              <TypeIcon size={24} />
            </div>
            <div>
              <h3 className="bd-business-name">{profile?.businessName || 'My Business'}</h3>
              <span className="bd-business-type">{config.label}</span>
            </div>
          </div>

          <div className="bd-status-badge">
            <CheckCircle size={14} />
            <span>Verified & Active</span>
          </div>

          <nav className="bd-sidebar-nav">
            <button
              className={`bd-sidebar-btn ${activeTab === 'dashboard' ? 'active' : ''}`}
              onClick={() => setActiveTab('dashboard')}
            >
              <LayoutDashboard size={18} /> Dashboard
            </button>
            <button
              className={`bd-sidebar-btn ${activeTab === 'manage' ? 'active' : ''}`}
              onClick={() => setActiveTab('manage')}
            >
              <TypeIcon size={18} /> Manage {config.label}
            </button>
            <button
              className={`bd-sidebar-btn ${activeTab === 'profile' ? 'active' : ''}`}
              onClick={() => setActiveTab('profile')}
            >
              <Settings size={18} /> Business Profile
            </button>
          </nav>
        </aside>

        {/* Main Content */}
        <main className="bd-main">
          {loading ? (
            <div className="bd-loading">
              <Loader2 size={40} className="spin" />
              <p>Loading dashboard...</p>
            </div>
          ) : (
            <>
              {/* Dashboard Tab */}
              {activeTab === 'dashboard' && (
                <div className="bd-dashboard animate-fade-in">
                  <h2 className="bd-title">
                    Welcome, <span className="text-gradient">{profile?.ownerName || user.name}</span>
                  </h2>
                  <p className="bd-subtitle">Manage your {config.label.toLowerCase()} from this dashboard.</p>

                  {/* Stats */}
                  <div className="bd-stats-grid">
                    <div className="bd-stat-card glass-panel">
                      <TypeIcon size={32} style={{ color: config.color }} />
                      <div>
                        <h3>Active</h3>
                        <p>Business Status</p>
                      </div>
                    </div>
                    <div className="bd-stat-card glass-panel">
                      <MapPin size={32} className="text-gradient" />
                      <div>
                        <h3>{profile?.city || '—'}</h3>
                        <p>Location</p>
                      </div>
                    </div>
                    <div className="bd-stat-card glass-panel">
                      <Clock size={32} style={{ color: '#fbbf24' }} />
                      <div>
                        <h3>{profile?.openingTime ? `${profile.openingTime} – ${profile.closingTime}` : '—'}</h3>
                        <p>Operating Hours</p>
                      </div>
                    </div>
                    <div className="bd-stat-card glass-panel">
                      <DollarSign size={32} style={{ color: '#22c55e' }} />
                      <div>
                        <h3>{profile?.priceRange || '—'}</h3>
                        <p>Price Range</p>
                      </div>
                    </div>
                  </div>

                  {/* Quick actions */}
                  <div className="bd-quick-section">
                    <h3>Available Features</h3>
                    <div className="bd-features-grid">
                      {config.features.map((feature, idx) => (
                        <div key={idx} className="bd-feature-card glass-panel" onClick={() => setActiveTab('manage')}>
                          <span>{feature}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              )}

              {/* Manage Tab */}
              {activeTab === 'manage' && (
                <div className="bd-manage animate-fade-in">
                  <div className="bd-tab-header">
                    <h2><TypeIcon size={24} /> Manage Your {config.label}</h2>
                    <button className="bd-btn-add">
                      <Plus size={18} /> Add New
                    </button>
                  </div>

                  <div className="bd-manage-placeholder glass-panel">
                    <TypeIcon size={64} style={{ color: config.color, opacity: 0.3 }} />
                    <h3>Start Managing Your {config.label}</h3>
                    <p>Add your {config.features[0]?.toLowerCase() || 'items'} to get started. Your listings will appear to travelers on Tripwiser.</p>
                    <div className="bd-feature-list">
                      {config.features.map((feature, idx) => (
                        <span key={idx} className="bd-feature-tag">
                          <CheckCircle size={14} /> {feature}
                        </span>
                      ))}
                    </div>
                    <button className="bd-btn-start" onClick={() => showNotif('Feature coming soon! Stay tuned.')}>
                      <Plus size={18} /> Add Your First Listing
                    </button>
                  </div>
                </div>
              )}

              {/* Business Profile Tab */}
              {activeTab === 'profile' && profile && (
                <div className="bd-profile-tab animate-fade-in">
                  <h2><Settings size={24} /> Business Profile</h2>

                  <div className="bd-profile-card glass-panel">
                    {/* Cover image */}
                    {profile.coverImageUrl && (
                      <div className="bd-cover-image">
                        <img src={getFileUrl(profile.coverImageUrl)} alt="Cover" />
                      </div>
                    )}

                    <div className="bd-profile-content">
                      {/* Logo + Name */}
                      <div className="bd-profile-header">
                        {profile.businessLogoUrl ? (
                          <img src={getFileUrl(profile.businessLogoUrl)} alt="Logo" className="bd-logo" />
                        ) : (
                          <div className="bd-logo-placeholder" style={{ background: `${config.color}22`, color: config.color }}>
                            <TypeIcon size={32} />
                          </div>
                        )}
                        <div>
                          <h3>{profile.businessName}</h3>
                          <span className="bd-type-tag" style={{ color: config.color }}>{config.label}</span>
                        </div>
                      </div>

                      {/* Details grid */}
                      <div className="bd-details-grid">
                        <div className="bd-detail">
                          <span>Owner</span>
                          <strong>{profile.ownerName}</strong>
                        </div>
                        <div className="bd-detail">
                          <span>Email</span>
                          <strong>{profile.email}</strong>
                        </div>
                        <div className="bd-detail">
                          <span>Phone</span>
                          <strong>{profile.phone}</strong>
                        </div>
                        <div className="bd-detail">
                          <span>Address</span>
                          <strong>{profile.businessAddress}</strong>
                        </div>
                        <div className="bd-detail">
                          <span>City</span>
                          <strong>{profile.city}, {profile.state} - {profile.pincode}</strong>
                        </div>
                        {profile.gstNumber && (
                          <div className="bd-detail">
                            <span>GST Number</span>
                            <strong>{profile.gstNumber}</strong>
                          </div>
                        )}
                        {profile.businessRegistrationNumber && (
                          <div className="bd-detail">
                            <span>Registration No.</span>
                            <strong>{profile.businessRegistrationNumber}</strong>
                          </div>
                        )}
                        {profile.website && (
                          <div className="bd-detail">
                            <span>Website</span>
                            <strong><a href={profile.website} target="_blank" rel="noopener noreferrer">{profile.website}</a></strong>
                          </div>
                        )}
                      </div>

                      {profile.businessDescription && (
                        <div className="bd-description">
                          <span>Description</span>
                          <p>{profile.businessDescription}</p>
                        </div>
                      )}

                      {profile.categories && profile.categories.length > 0 && (
                        <div className="bd-categories">
                          <span>Categories</span>
                          <div className="bd-cat-tags">
                            {profile.categories.map((cat, idx) => (
                              <span key={idx} className="bd-cat-tag">{cat}</span>
                            ))}
                          </div>
                        </div>
                      )}
                    </div>
                  </div>
                </div>
              )}
            </>
          )}
        </main>
      </div>
    </section>
  );
};

export default BusinessDashboard;
