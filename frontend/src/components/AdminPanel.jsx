import React, { useState, useEffect, useContext } from 'react';
import {
  Shield, MapPin, Plus, Edit3, Trash2, X, Save,
  UtensilsCrossed, LayoutDashboard, Globe, Star,
  Clock, DollarSign, Image, ChevronDown, ChevronUp,
  Search, AlertCircle, CheckCircle, Loader2,
  Briefcase, Eye, ThumbsUp, ThumbsDown, FileText, Building2, Filter,
  Trophy, Coins, Flame, Gift, Zap, Tag
} from 'lucide-react';
import { AuthContext } from '../context/AuthContext';
import {
  fetchAllDestinations, createDestination, updateDestination, deleteDestination,
  fetchRestaurants, createRestaurant, updateRestaurant, deleteRestaurant,
  fetchAllBusinesses, fetchPendingBusinesses, approveBusinessProfile, rejectBusinessProfile, getFileUrl,
  fetchAdminGamificationAnalytics, fetchAdminAchievements, createAdminAchievement, updateAdminAchievement,
  deleteAdminAchievement, fetchAdminXpRules, updateAdminXpRule, fetchAdminRewardCoupons,
  createAdminRewardCoupon, deleteAdminRewardCoupon,
  fetchExchangeRates, refreshExchangeRatesAdmin
} from '../services/api';
import './AdminPanel.css';

const AdminPanel = () => {
  const { user } = useContext(AuthContext);
  const [activeTab, setActiveTab] = useState('dashboard');
  const [destinations, setDestinations] = useState([]);
  const [restaurants, setRestaurants] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showForm, setShowForm] = useState(false);
  const [editingItem, setEditingItem] = useState(null);
  const [formType, setFormType] = useState('destination'); // 'destination' or 'restaurant'
  const [searchQuery, setSearchQuery] = useState('');
  const [notification, setNotification] = useState(null);

  // Business verification state
  const [businesses, setBusinesses] = useState([]);
  const [businessStatusFilter, setBusinessStatusFilter] = useState('PENDING');
  const [selectedBusiness, setSelectedBusiness] = useState(null);
  const [showRejectModal, setShowRejectModal] = useState(false);
  const [rejectReason, setRejectReason] = useState('');
  const [rejectingId, setRejectingId] = useState(null);
  const [actionLoading, setActionLoading] = useState(false);

  // Gamification admin state
  const [gamAnalytics, setGamAnalytics] = useState(null);
  const [adminAchievements, setAdminAchievements] = useState([]);
  const [adminRules, setAdminRules] = useState([]);
  const [adminCoupons, setAdminCoupons] = useState([]);
  const [gamTab, setGamTab] = useState('achievements'); // 'achievements', 'rules', 'coupons'

  // Modals for gamification
  const [showAchModal, setShowAchModal] = useState(false);
  const [achForm, setAchForm] = useState({ title: '', description: '', icon: 'Award', category: 'EXPLORATION', requiredValue: 1, xpReward: 100, coinReward: 50 });

  const [showCouponModal, setShowCouponModal] = useState(false);
  const [couponForm, setCouponForm] = useState({ title: '', description: '', codePrefix: 'DISC', discountAmount: 500, discountType: 'FLAT', coinCost: 300, category: 'ALL' });

  const loadGamificationAdminData = async () => {
    try {
      const [analytics, achs, rules, coupons] = await Promise.all([
        fetchAdminGamificationAnalytics(),
        fetchAdminAchievements(),
        fetchAdminXpRules(),
        fetchAdminRewardCoupons()
      ]);
      setGamAnalytics(analytics);
      setAdminAchievements(achs);
      setAdminRules(rules);
      setAdminCoupons(coupons);
    } catch (e) {
      console.error("Error loading gamification admin data", e);
    }
  };

  // Currency Admin State
  const [adminRates, setAdminRates] = useState(null);
  const [isRefreshingRates, setIsRefreshingRates] = useState(false);

  const loadCurrencyAdminRates = async () => {
    try {
      const response = await fetchExchangeRates();
      setAdminRates(response);
    } catch (e) {
      console.error("Error loading currency admin rates", e);
    }
  };

  const handleRefreshRates = async () => {
    setIsRefreshingRates(true);
    try {
      const updated = await refreshExchangeRatesAdmin();
      setAdminRates(updated);
      showNotif("Exchange rates refreshed successfully!");
    } catch (e) {
      console.error("Error refreshing exchange rates", e);
      showNotif("Failed to refresh exchange rates", "error");
    } finally {
      setIsRefreshingRates(false);
    }
  };

  const handleCreateAchievement = async (e) => {
    e.preventDefault();
    try {
      await createAdminAchievement(achForm);
      showNotif('Achievement created successfully!');
      setShowAchModal(false);
      loadGamificationAdminData();
    } catch (err) {
      showNotif('Error creating achievement', 'error');
    }
  };

  const handleDeleteAchievement = async (id) => {
    if (!confirm('Delete this achievement?')) return;
    try {
      await deleteAdminAchievement(id);
      showNotif('Achievement deleted');
      loadGamificationAdminData();
    } catch (err) {
      showNotif('Error deleting achievement', 'error');
    }
  };

  const handleUpdateRule = async (rule) => {
    try {
      await updateAdminXpRule(rule.id, rule);
      showNotif('XP Reward Rule updated successfully!');
      loadGamificationAdminData();
    } catch (err) {
      showNotif('Error updating XP rule', 'error');
    }
  };

  const handleCreateCoupon = async (e) => {
    e.preventDefault();
    try {
      await createAdminRewardCoupon(couponForm);
      showNotif('Reward coupon created!');
      setShowCouponModal(false);
      loadGamificationAdminData();
    } catch (err) {
      showNotif('Error creating reward coupon', 'error');
    }
  };

  const handleDeleteCoupon = async (id) => {
    if (!confirm('Delete this reward coupon?')) return;
    try {
      await deleteAdminRewardCoupon(id);
      showNotif('Coupon deleted');
      loadGamificationAdminData();
    } catch (err) {
      showNotif('Error deleting coupon', 'error');
    }
  };

  // Destination form state
  const [destForm, setDestForm] = useState({
    name: '', location: '', city: '', state: '', country: 'India',
    budget: '', type: 'city', season: 'all', description: '',
    bestTimeToVisit: '', entryFare: '', imageUrl: '',
    photos: '', highlights: '', rating: '', reviews: '',
    pricePerPerson: '', category: '', latitude: '', longitude: ''
  });

  // Restaurant form state
  const [restForm, setRestForm] = useState({
    name: '', city: '', address: '', cuisine: '', rating: '',
    priceForTwo: '', imageUrl: '', photos: '', isVeg: false,
    openingHours: '', popularDishes: '', description: '', reviewCount: ''
  });

  useEffect(() => {
    loadData();
  }, []);

  const loadData = async () => {
    setLoading(true);
    const [dests, rests, biz] = await Promise.all([
      fetchAllDestinations(),
      fetchRestaurants(),
      fetchPendingBusinesses()
    ]);
    setDestinations(dests);
    setRestaurants(rests);
    setBusinesses(biz);
    setLoading(false);
  };

  const loadBusinesses = async (status = businessStatusFilter) => {
    const data = await fetchAllBusinesses(status);
    setBusinesses(data);
  };

  const handleBusinessStatusFilter = (status) => {
    setBusinessStatusFilter(status);
    loadBusinesses(status);
  };

  const handleApprove = async (id) => {
    if (!confirm('Are you sure you want to approve this business?')) return;
    setActionLoading(true);
    try {
      await approveBusinessProfile(id);
      showNotif('Business approved successfully!');
      loadBusinesses();
      setSelectedBusiness(null);
    } catch (err) {
      showNotif('Error approving business', 'error');
    }
    setActionLoading(false);
  };

  const openRejectModal = (id) => {
    setRejectingId(id);
    setRejectReason('');
    setShowRejectModal(true);
  };

  const handleReject = async () => {
    if (!rejectReason.trim()) {
      showNotif('Please provide a rejection reason', 'error');
      return;
    }
    setActionLoading(true);
    try {
      await rejectBusinessProfile(rejectingId, rejectReason);
      showNotif('Business rejected.');
      setShowRejectModal(false);
      loadBusinesses();
      setSelectedBusiness(null);
    } catch (err) {
      showNotif('Error rejecting business', 'error');
    }
    setActionLoading(false);
  };

  const pendingCount = businesses.filter(b => b.verificationStatus === 'PENDING').length;

  const showNotif = (message, type = 'success') => {
    setNotification({ message, type });
    setTimeout(() => setNotification(null), 3000);
  };

  // ===== Destination CRUD =====
  const handleDestSubmit = async (e) => {
    e.preventDefault();
    const data = {
      ...destForm,
      budget: parseInt(destForm.budget) || 0,
      rating: parseFloat(destForm.rating) || 0,
      reviews: parseInt(destForm.reviews) || 0,
      latitude: parseFloat(destForm.latitude) || 0,
      longitude: parseFloat(destForm.longitude) || 0,
      photos: destForm.photos ? destForm.photos.split(',').map(s => s.trim()) : [],
      highlights: destForm.highlights ? destForm.highlights.split(',').map(s => s.trim()) : []
    };

    try {
      if (editingItem) {
        await updateDestination(editingItem.id, data);
        showNotif('Destination updated successfully!');
      } else {
        await createDestination(data);
        showNotif('Destination created successfully!');
      }
      resetForm();
      loadData();
    } catch (err) {
      showNotif('Error saving destination', 'error');
    }
  };

  const handleDestEdit = (dest) => {
    setFormType('destination');
    setEditingItem(dest);
    setDestForm({
      name: dest.name || '', location: dest.location || '',
      city: dest.city || '', state: dest.state || '', country: dest.country || 'India',
      budget: dest.budget || '', type: dest.type || 'city', season: dest.season || 'all',
      description: dest.description || '', bestTimeToVisit: dest.bestTimeToVisit || '',
      entryFare: dest.entryFare || '', imageUrl: dest.imageUrl || '',
      photos: (dest.photos || []).join(', '), highlights: (dest.highlights || []).join(', '),
      rating: dest.rating || '', reviews: dest.reviews || '',
      pricePerPerson: dest.pricePerPerson || '', category: dest.category || '',
      latitude: dest.latitude || '', longitude: dest.longitude || ''
    });
    setShowForm(true);
  };

  const handleDestDelete = async (id) => {
    if (!confirm('Are you sure you want to delete this destination?')) return;
    try {
      await deleteDestination(id);
      showNotif('Destination deleted.');
      loadData();
    } catch (err) {
      showNotif('Error deleting destination', 'error');
    }
  };

  // ===== Restaurant CRUD =====
  const handleRestSubmit = async (e) => {
    e.preventDefault();
    const data = {
      ...restForm,
      rating: parseFloat(restForm.rating) || 0,
      priceForTwo: parseInt(restForm.priceForTwo) || 0,
      reviewCount: parseInt(restForm.reviewCount) || 0,
      photos: restForm.photos ? restForm.photos.split(',').map(s => s.trim()) : [],
      popularDishes: restForm.popularDishes ? restForm.popularDishes.split(',').map(s => s.trim()) : []
    };

    try {
      if (editingItem) {
        await updateRestaurant(editingItem.id, data);
        showNotif('Restaurant updated successfully!');
      } else {
        await createRestaurant(data);
        showNotif('Restaurant created successfully!');
      }
      resetForm();
      loadData();
    } catch (err) {
      showNotif('Error saving restaurant', 'error');
    }
  };

  const handleRestEdit = (rest) => {
    setFormType('restaurant');
    setEditingItem(rest);
    setRestForm({
      name: rest.name || '', city: rest.city || '', address: rest.address || '',
      cuisine: rest.cuisine || '', rating: rest.rating || '',
      priceForTwo: rest.priceForTwo || '', imageUrl: rest.imageUrl || '',
      photos: (rest.photos || []).join(', '), isVeg: rest.isVeg || false,
      openingHours: rest.openingHours || '',
      popularDishes: (rest.popularDishes || []).join(', '),
      description: rest.description || '', reviewCount: rest.reviewCount || ''
    });
    setShowForm(true);
  };

  const handleRestDelete = async (id) => {
    if (!confirm('Are you sure you want to delete this restaurant?')) return;
    try {
      await deleteRestaurant(id);
      showNotif('Restaurant deleted.');
      loadData();
    } catch (err) {
      showNotif('Error deleting restaurant', 'error');
    }
  };

  const resetForm = () => {
    setShowForm(false);
    setEditingItem(null);
    setDestForm({
      name: '', location: '', city: '', state: '', country: 'India',
      budget: '', type: 'city', season: 'all', description: '',
      bestTimeToVisit: '', entryFare: '', imageUrl: '',
      photos: '', highlights: '', rating: '', reviews: '',
      pricePerPerson: '', category: '', latitude: '', longitude: ''
    });
    setRestForm({
      name: '', city: '', address: '', cuisine: '', rating: '',
      priceForTwo: '', imageUrl: '', photos: '', isVeg: false,
      openingHours: '', popularDishes: '', description: '', reviewCount: ''
    });
  };

  const openAddForm = (type) => {
    resetForm();
    setFormType(type);
    setShowForm(true);
  };

  const filteredDestinations = destinations.filter(d =>
    (d.name || '').toLowerCase().includes(searchQuery.toLowerCase()) ||
    (d.city || '').toLowerCase().includes(searchQuery.toLowerCase())
  );

  const filteredRestaurants = restaurants.filter(r =>
    (r.name || '').toLowerCase().includes(searchQuery.toLowerCase()) ||
    (r.city || '').toLowerCase().includes(searchQuery.toLowerCase())
  );

  if (!user || user.role !== 'ADMIN') {
    return (
      <section className="admin-section">
        <div className="admin-denied glass-panel animate-fade-in">
          <Shield size={48} className="denied-icon" />
          <h2>Access Denied</h2>
          <p>You need admin privileges to access this panel.</p>
          <p className="admin-credentials">Login with: <strong>admin@tripwiser.com</strong> / <strong>admin123</strong></p>
        </div>
      </section>
    );
  }

  return (
    <section className="admin-section">
      {/* Notification */}
      {notification && (
        <div className={`admin-notif ${notification.type}`}>
          {notification.type === 'success' ? <CheckCircle size={18} /> : <AlertCircle size={18} />}
          {notification.message}
        </div>
      )}

      <div className="admin-container">
        {/* Sidebar */}
        <aside className="admin-sidebar glass-panel">
          <div className="sidebar-header">
            <Shield size={24} className="text-gradient" />
            <h3>Admin Panel</h3>
          </div>
          <nav className="sidebar-nav">
            <button
              className={`sidebar-btn ${activeTab === 'dashboard' ? 'active' : ''}`}
              onClick={() => setActiveTab('dashboard')}
            >
              <LayoutDashboard size={18} /> Dashboard
            </button>
            <button
              className={`sidebar-btn ${activeTab === 'destinations' ? 'active' : ''}`}
              onClick={() => setActiveTab('destinations')}
            >
              <Globe size={18} /> Destinations
            </button>
            <button
              className={`sidebar-btn ${activeTab === 'restaurants' ? 'active' : ''}`}
              onClick={() => setActiveTab('restaurants')}
            >
              <UtensilsCrossed size={18} /> Restaurants
            </button>
            <button
              className={`sidebar-btn ${activeTab === 'verification' ? 'active' : ''}`}
              onClick={() => { setActiveTab('verification'); loadBusinesses(); }}
            >
              <Briefcase size={18} /> Verification
              {pendingCount > 0 && <span className="sidebar-badge">{pendingCount}</span>}
            </button>
            <button
              className={`sidebar-btn ${activeTab === 'gamification' ? 'active' : ''}`}
              onClick={() => { setActiveTab('gamification'); loadGamificationAdminData(); }}
            >
              <Trophy size={18} /> Gamification
            </button>
            <button
              className={`sidebar-btn ${activeTab === 'currency' ? 'active' : ''}`}
              onClick={() => { setActiveTab('currency'); loadCurrencyAdminRates(); }}
            >
              <Coins size={18} /> Currency System
            </button>
          </nav>
        </aside>

        {/* Main Content */}
        <main className="admin-main">
          {loading ? (
            <div className="admin-loading">
              <Loader2 size={40} className="spin" />
              <p>Loading data...</p>
            </div>
          ) : (
            <>
              {/* Dashboard Tab */}
              {activeTab === 'dashboard' && businesses && (
                <div className="admin-dashboard animate-fade-in">
                  <h2 className="admin-title">Welcome back, <span className="text-gradient">{user.name}</span></h2>
                  <div className="dashboard-stats">
                    <div className="stat-card glass-panel">
                      <Globe size={32} className="stat-icon dest-icon" />
                      <div>
                        <h3>{destinations.length}</h3>
                        <p>Destinations</p>
                      </div>
                    </div>
                    <div className="stat-card glass-panel">
                      <UtensilsCrossed size={32} className="stat-icon rest-icon" />
                      <div>
                        <h3>{restaurants.length}</h3>
                        <p>Restaurants</p>
                      </div>
                    </div>
                    <div className="stat-card glass-panel">
                      <MapPin size={32} className="stat-icon city-icon" />
                      <div>
                        <h3>{[...new Set(restaurants.map(r => r.city))].length}</h3>
                        <p>Cities Covered</p>
                      </div>
                    </div>
                    <div className="stat-card glass-panel">
                      <Briefcase size={32} className="stat-icon biz-icon" />
                      <div>
                        <h3>{pendingCount}</h3>
                        <p>Pending Applications</p>
                      </div>
                    </div>
                  </div>

                  <div className="dashboard-quick-actions">
                    <h3>Quick Actions</h3>
                    <div className="quick-actions-grid">
                      <button className="quick-action glass-panel" onClick={() => { setActiveTab('destinations'); openAddForm('destination'); }}>
                        <Plus size={24} /> Add Destination
                      </button>
                      <button className="quick-action glass-panel" onClick={() => { setActiveTab('restaurants'); openAddForm('restaurant'); }}>
                        <Plus size={24} /> Add Restaurant
                      </button>
                    </div>
                  </div>

                  <div className="dashboard-recent">
                    <h3>Recent Destinations</h3>
                    <div className="recent-list">
                      {destinations.slice(-5).reverse().map(d => (
                        <div key={d.id} className="recent-item glass-panel">
                          <MapPin size={16} className="text-gradient" />
                          <span className="recent-name">{d.name}</span>
                          <span className="recent-loc">{d.location}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              )}

              {/* Destinations Tab */}
              {activeTab === 'destinations' && (
                <div className="admin-tab-content animate-fade-in">
                  <div className="tab-header">
                    <h2><Globe size={24} /> Manage Destinations</h2>
                    <button className="btn-add" onClick={() => openAddForm('destination')}>
                      <Plus size={18} /> Add Destination
                    </button>
                  </div>

                  <div className="admin-search-bar glass-panel">
                    <Search size={18} />
                    <input
                      type="text"
                      placeholder="Search destinations..."
                      value={searchQuery}
                      onChange={(e) => setSearchQuery(e.target.value)}
                    />
                  </div>

                  <div className="admin-table-container">
                    <table className="admin-table">
                      <thead>
                        <tr>
                          <th>Name</th>
                          <th>Location</th>
                          <th>Type</th>
                          <th>Budget</th>
                          <th>Rating</th>
                          <th>Best Time</th>
                          <th>Actions</th>
                        </tr>
                      </thead>
                      <tbody>
                        {filteredDestinations.map(dest => (
                          <tr key={dest.id}>
                            <td>
                              <div className="cell-with-img">
                                {dest.imageUrl && <img src={dest.imageUrl} alt={dest.name} className="cell-thumb" />}
                                <span>{dest.name}</span>
                              </div>
                            </td>
                            <td>{dest.location}</td>
                            <td><span className="badge badge-type">{dest.type}</span></td>
                            <td>₹{dest.budget?.toLocaleString()}</td>
                            <td>
                              <div className="cell-rating">
                                <Star size={14} fill="currentColor" /> {dest.rating || '-'}
                              </div>
                            </td>
                            <td>{dest.bestTimeToVisit || '-'}</td>
                            <td>
                              <div className="cell-actions">
                                <button className="btn-icon edit" onClick={() => handleDestEdit(dest)} title="Edit">
                                  <Edit3 size={16} />
                                </button>
                                <button className="btn-icon delete" onClick={() => handleDestDelete(dest.id)} title="Delete">
                                  <Trash2 size={16} />
                                </button>
                              </div>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                    {filteredDestinations.length === 0 && (
                      <div className="empty-state">
                        <Globe size={48} />
                        <p>No destinations found. Add your first destination!</p>
                      </div>
                    )}
                  </div>
                </div>
              )}

              {/* Restaurants Tab */}
              {activeTab === 'restaurants' && (
                <div className="admin-tab-content animate-fade-in">
                  <div className="tab-header">
                    <h2><UtensilsCrossed size={24} /> Manage Restaurants</h2>
                    <button className="btn-add" onClick={() => openAddForm('restaurant')}>
                      <Plus size={18} /> Add Restaurant
                    </button>
                  </div>

                  <div className="admin-search-bar glass-panel">
                    <Search size={18} />
                    <input
                      type="text"
                      placeholder="Search restaurants..."
                      value={searchQuery}
                      onChange={(e) => setSearchQuery(e.target.value)}
                    />
                  </div>

                  <div className="admin-table-container">
                    <table className="admin-table">
                      <thead>
                        <tr>
                          <th>Name</th>
                          <th>City</th>
                          <th>Cuisine</th>
                          <th>Price for Two</th>
                          <th>Rating</th>
                          <th>Veg</th>
                          <th>Actions</th>
                        </tr>
                      </thead>
                      <tbody>
                        {filteredRestaurants.map(rest => (
                          <tr key={rest.id}>
                            <td>
                              <div className="cell-with-img">
                                {rest.imageUrl && <img src={rest.imageUrl} alt={rest.name} className="cell-thumb" />}
                                <span>{rest.name}</span>
                              </div>
                            </td>
                            <td>{rest.city}</td>
                            <td><span className="badge badge-cuisine">{rest.cuisine}</span></td>
                            <td>₹{rest.priceForTwo?.toLocaleString()}</td>
                            <td>
                              <div className="cell-rating">
                                <Star size={14} fill="currentColor" /> {rest.rating}
                              </div>
                            </td>
                            <td>
                              <span className={`badge ${rest.isVeg ? 'badge-veg' : 'badge-nonveg'}`}>
                                {rest.isVeg ? '🟢 Veg' : '🔴 Non-Veg'}
                              </span>
                            </td>
                            <td>
                              <div className="cell-actions">
                                <button className="btn-icon edit" onClick={() => handleRestEdit(rest)} title="Edit">
                                  <Edit3 size={16} />
                                </button>
                                <button className="btn-icon delete" onClick={() => handleRestDelete(rest.id)} title="Delete">
                                  <Trash2 size={16} />
                                </button>
                              </div>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                    {filteredRestaurants.length === 0 && (
                      <div className="empty-state">
                        <UtensilsCrossed size={48} />
                        <p>No restaurants found. Add your first restaurant!</p>
                      </div>
                    )}
                  </div>
                </div>
              )}

              {/* Business Verification Tab */}
              {activeTab === 'verification' && (
                <div className="admin-tab-content animate-fade-in">
                  <div className="tab-header">
                    <h2><Briefcase size={24} /> Business Verification</h2>
                    <div className="bv-filter-group">
                      {['PENDING', 'APPROVED', 'REJECTED'].map(status => (
                        <button
                          key={status}
                          className={`bv-filter-btn ${businessStatusFilter === status ? 'active' : ''} bv-${status.toLowerCase()}`}
                          onClick={() => handleBusinessStatusFilter(status)}
                        >
                          {status === 'PENDING' && <Clock size={14} />}
                          {status === 'APPROVED' && <CheckCircle size={14} />}
                          {status === 'REJECTED' && <AlertCircle size={14} />}
                          {status}
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* Selected business detail view */}
                  {selectedBusiness ? (
                    <div className="bv-detail glass-panel animate-fade-in">
                      <div className="bv-detail-header">
                        <button className="bv-back-btn" onClick={() => setSelectedBusiness(null)}>
                          ← Back to List
                        </button>
                        <span className={`bv-status-badge bv-status-${selectedBusiness.verificationStatus?.toLowerCase()}`}>
                          {selectedBusiness.verificationStatus}
                        </span>
                      </div>

                      <div className="bv-detail-body">
                        {/* Business header */}
                        <div className="bv-biz-header">
                          {selectedBusiness.businessLogoUrl && (
                            <img src={getFileUrl(selectedBusiness.businessLogoUrl)} alt="Logo" className="bv-logo" />
                          )}
                          <div>
                            <h3>{selectedBusiness.businessName}</h3>
                            <span className="bv-type-tag">{selectedBusiness.businessType?.replace(/_/g, ' ')}</span>
                          </div>
                        </div>

                        {/* Info grid */}
                        <div className="bv-info-grid">
                          <div><span>Owner</span><strong>{selectedBusiness.ownerName}</strong></div>
                          <div><span>Email</span><strong>{selectedBusiness.email}</strong></div>
                          <div><span>Phone</span><strong>{selectedBusiness.phone}</strong></div>
                          <div><span>City</span><strong>{selectedBusiness.city}, {selectedBusiness.state}</strong></div>
                          <div><span>Pincode</span><strong>{selectedBusiness.pincode}</strong></div>
                          <div><span>Address</span><strong>{selectedBusiness.businessAddress}</strong></div>
                          {selectedBusiness.gstNumber && <div><span>GST</span><strong>{selectedBusiness.gstNumber}</strong></div>}
                          {selectedBusiness.businessRegistrationNumber && <div><span>Reg. No.</span><strong>{selectedBusiness.businessRegistrationNumber}</strong></div>}
                          {selectedBusiness.licenseNumber && <div><span>License</span><strong>{selectedBusiness.licenseNumber}</strong></div>}
                          {selectedBusiness.openingTime && <div><span>Hours</span><strong>{selectedBusiness.openingTime} – {selectedBusiness.closingTime}</strong></div>}
                          {selectedBusiness.priceRange && <div><span>Price Range</span><strong>{selectedBusiness.priceRange}</strong></div>}
                          {selectedBusiness.website && <div><span>Website</span><strong><a href={selectedBusiness.website} target="_blank" rel="noopener noreferrer">{selectedBusiness.website}</a></strong></div>}
                          {selectedBusiness.googleMapsLocation && <div><span>Maps</span><strong><a href={selectedBusiness.googleMapsLocation} target="_blank" rel="noopener noreferrer">View on Maps</a></strong></div>}
                        </div>

                        {selectedBusiness.businessDescription && (
                          <div className="bv-description">
                            <span>Description</span>
                            <p>{selectedBusiness.businessDescription}</p>
                          </div>
                        )}

                        {selectedBusiness.rejectionReason && (
                          <div className="bv-rejection-box">
                            <AlertCircle size={16} />
                            <div>
                              <strong>Rejection Reason:</strong>
                              <p>{selectedBusiness.rejectionReason}</p>
                            </div>
                          </div>
                        )}

                        {/* Documents */}
                        <div className="bv-documents">
                          <h4><FileText size={18} /> Uploaded Documents</h4>
                          <div className="bv-doc-grid">
                            {selectedBusiness.coverImageUrl && (
                              <div className="bv-doc-card">
                                <span>Cover Image</span>
                                <img src={getFileUrl(selectedBusiness.coverImageUrl)} alt="Cover" />
                              </div>
                            )}
                            {selectedBusiness.identityProofUrl && (
                              <div className="bv-doc-card">
                                <span>Identity Proof</span>
                                {selectedBusiness.identityProofUrl.endsWith('.pdf') ? (
                                  <a href={getFileUrl(selectedBusiness.identityProofUrl)} target="_blank" rel="noopener noreferrer" className="bv-pdf-link">
                                    <FileText size={32} /> View PDF
                                  </a>
                                ) : (
                                  <img src={getFileUrl(selectedBusiness.identityProofUrl)} alt="ID" />
                                )}
                              </div>
                            )}
                            {selectedBusiness.businessDocumentUrls && selectedBusiness.businessDocumentUrls.map((docUrl, idx) => (
                              <div key={idx} className="bv-doc-card">
                                <span>Document {idx + 1}</span>
                                {docUrl.endsWith('.pdf') ? (
                                  <a href={getFileUrl(docUrl)} target="_blank" rel="noopener noreferrer" className="bv-pdf-link">
                                    <FileText size={32} /> View PDF
                                  </a>
                                ) : (
                                  <img src={getFileUrl(docUrl)} alt={`Doc ${idx + 1}`} />
                                )}
                              </div>
                            ))}
                          </div>
                        </div>

                        {/* Action buttons */}
                        {selectedBusiness.verificationStatus === 'PENDING' && (
                          <div className="bv-action-buttons">
                            <button className="bv-btn-approve" onClick={() => handleApprove(selectedBusiness.id)} disabled={actionLoading}>
                              <ThumbsUp size={18} /> Approve
                            </button>
                            <button className="bv-btn-reject" onClick={() => openRejectModal(selectedBusiness.id)} disabled={actionLoading}>
                              <ThumbsDown size={18} /> Reject
                            </button>
                          </div>
                        )}
                      </div>
                    </div>
                  ) : (
                    /* Business list */
                    <div className="bv-list">
                      {businesses.length === 0 ? (
                        <div className="empty-state">
                          <Briefcase size={48} />
                          <p>No {businessStatusFilter.toLowerCase()} business applications found.</p>
                        </div>
                      ) : (
                        businesses.map(biz => (
                          <div key={biz.id} className="bv-card glass-panel" onClick={() => setSelectedBusiness(biz)}>
                            <div className="bv-card-left">
                              {biz.businessLogoUrl ? (
                                <img src={getFileUrl(biz.businessLogoUrl)} alt="" className="bv-card-logo" />
                              ) : (
                                <div className="bv-card-logo-placeholder">
                                  <Building2 size={24} />
                                </div>
                              )}
                              <div>
                                <h4>{biz.businessName}</h4>
                                <span className="bv-card-type">{biz.businessType?.replace(/_/g, ' ')}</span>
                                <span className="bv-card-location">{biz.city}, {biz.state}</span>
                              </div>
                            </div>
                            <div className="bv-card-right">
                              <span className={`bv-status-badge bv-status-${biz.verificationStatus?.toLowerCase()}`}>
                                {biz.verificationStatus}
                              </span>
                              <button className="bv-view-btn">
                                <Eye size={16} /> View Details
                              </button>
                            </div>
                          </div>
                        ))
                      )}
                    </div>
                  )}
                </div>
              )}
              {/* Gamification System Tab */}
              {activeTab === 'gamification' && (
                <div className="admin-tab-content animate-fade-in">
                  <div className="tab-header">
                    <h2><Trophy size={24} /> Gamification System Control</h2>
                  </div>

                  {/* Analytics Stats */}
                  {gamAnalytics && (
                    <div className="dashboard-stats mb-6">
                      <div className="stat-card glass-panel">
                        <Trophy size={32} className="stat-icon dest-icon" />
                        <div>
                          <h3>{gamAnalytics.totalGamifiedUsers || 0}</h3>
                          <p>Gamified Users</p>
                        </div>
                      </div>
                      <div className="stat-card glass-panel">
                        <Zap size={32} className="stat-icon rest-icon" />
                        <div>
                          <h3>{gamAnalytics.totalXpAwarded || 0}</h3>
                          <p>Total XP Awarded</p>
                        </div>
                      </div>
                      <div className="stat-card glass-panel">
                        <Coins size={32} className="stat-icon city-icon" />
                        <div>
                          <h3>{gamAnalytics.totalCoinsInCirculation || 0}</h3>
                          <p>Coins in Circulation</p>
                        </div>
                      </div>
                      <div className="stat-card glass-panel">
                        <Flame size={32} className="stat-icon biz-icon" />
                        <div>
                          <h3>{gamAnalytics.activeLoginStreaks || 0}</h3>
                          <p>Active Daily Streaks</p>
                        </div>
                      </div>
                    </div>
                  )}

                  {/* Sub-tabs */}
                  <div className="bv-filter-group mb-6">
                    <button
                      className={`bv-filter-btn ${gamTab === 'achievements' ? 'active' : ''}`}
                      onClick={() => setGamTab('achievements')}
                    >
                      <Award size={14} /> Achievements Badges ({adminAchievements.length})
                    </button>
                    <button
                      className={`bv-filter-btn ${gamTab === 'rules' ? 'active' : ''}`}
                      onClick={() => setGamTab('rules')}
                    >
                      <Zap size={14} /> XP & Coin Rules ({adminRules.length})
                    </button>
                    <button
                      className={`bv-filter-btn ${gamTab === 'coupons' ? 'active' : ''}`}
                      onClick={() => setGamTab('coupons')}
                    >
                      <Gift size={14} /> Rewards Store Coupons ({adminCoupons.length})
                    </button>
                  </div>

                  {/* Subtab 1: Achievements */}
                  {gamTab === 'achievements' && (
                    <div>
                      <div className="tab-header mb-4">
                        <h3>Achievement Badges</h3>
                        <button className="btn-primary" onClick={() => setShowAchModal(true)}>
                          <Plus size={16} /> Add Achievement
                        </button>
                      </div>
                      <div className="table-container glass-panel">
                        <table className="admin-table">
                          <thead>
                            <tr>
                              <th>Badge</th>
                              <th>Category</th>
                              <th>Requirement</th>
                              <th>XP Reward</th>
                              <th>Coins</th>
                              <th>Actions</th>
                            </tr>
                          </thead>
                          <tbody>
                            {adminAchievements.map((ach) => (
                              <tr key={ach.id}>
                                <td>
                                  <strong>{ach.title}</strong>
                                  <div className="table-sub">{ach.description}</div>
                                </td>
                                <td><span className="badge-tag">{ach.category}</span></td>
                                <td>{ach.requiredValue} Count</td>
                                <td>+{ach.xpReward} XP</td>
                                <td>+{ach.coinReward} Coins</td>
                                <td>
                                  <button className="btn-icon delete" onClick={() => handleDeleteAchievement(ach.id)}>
                                    <Trash2 size={16} />
                                  </button>
                                </td>
                              </tr>
                            ))}
                          </tbody>
                        </table>
                      </div>
                    </div>
                  )}

                  {/* Subtab 2: Rules */}
                  {gamTab === 'rules' && (
                    <div className="table-container glass-panel">
                      <table className="admin-table">
                        <thead>
                          <tr>
                            <th>Action Type</th>
                            <th>Description</th>
                            <th>XP Reward</th>
                            <th>Coin Reward</th>
                            <th>Update</th>
                          </tr>
                        </thead>
                        <tbody>
                          {adminRules.map((rule) => (
                            <tr key={rule.id}>
                              <td><strong>{rule.actionType}</strong></td>
                              <td>{rule.description}</td>
                              <td>
                                <input
                                  type="number"
                                  className="form-input-sm"
                                  value={rule.xpReward}
                                  onChange={(e) => {
                                    const val = parseInt(e.target.value) || 0;
                                    setAdminRules(adminRules.map(r => r.id === rule.id ? { ...r, xpReward: val } : r));
                                  }}
                                /> XP
                              </td>
                              <td>
                                <input
                                  type="number"
                                  className="form-input-sm"
                                  value={rule.coinReward}
                                  onChange={(e) => {
                                    const val = parseInt(e.target.value) || 0;
                                    setAdminRules(adminRules.map(r => r.id === rule.id ? { ...r, coinReward: val } : r));
                                  }}
                                /> Coins
                              </td>
                              <td>
                                <button className="btn-primary-sm" onClick={() => handleUpdateRule(rule)}>
                                  <Save size={14} /> Save
                                </button>
                              </td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  )}

                  {/* Subtab 3: Coupons */}
                  {gamTab === 'coupons' && (
                    <div>
                      <div className="tab-header mb-4">
                        <h3>Reward Coupons</h3>
                        <button className="btn-primary" onClick={() => setShowCouponModal(true)}>
                          <Plus size={16} /> Add Reward Coupon
                        </button>
                      </div>
                      <div className="table-container glass-panel">
                        <table className="admin-table">
                          <thead>
                            <tr>
                              <th>Coupon Title</th>
                              <th>Prefix</th>
                              <th>Discount</th>
                              <th>Coin Cost</th>
                              <th>Category</th>
                              <th>Actions</th>
                            </tr>
                          </thead>
                          <tbody>
                            {adminCoupons.map((c) => (
                              <tr key={c.id}>
                                <td>
                                  <strong>{c.title}</strong>
                                  <div className="table-sub">{c.description}</div>
                                </td>
                                <td><code>{c.codePrefix}</code></td>
                                <td>{c.discountType === 'PERCENTAGE' ? `${c.discountAmount}% OFF` : `₹${c.discountAmount} OFF`}</td>
                                <td>{c.coinCost} Coins</td>
                                <td><span className="badge-tag">{c.category}</span></td>
                                <td>
                                  <button className="btn-icon delete" onClick={() => handleDeleteCoupon(c.id)}>
                                    <Trash2 size={16} />
                                  </button>
                                </td>
                              </tr>
                            ))}
                          </tbody>
                        </table>
                      </div>
                    </div>
                  )}
                </div>
              )}

              {/* Currency Tab */}
              {activeTab === 'currency' && (
                <div className="admin-tab-content animate-fade-in">
                  <div className="tab-header" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '24px' }}>
                    <h2 style={{ display: 'flex', alignItems: 'center', gap: '10px' }}><Coins size={24} /> Currency System Control</h2>
                    <button
                      className="btn-primary"
                      onClick={handleRefreshRates}
                      disabled={isRefreshingRates}
                    >
                      {isRefreshingRates ? 'Refreshing Live Rates...' : 'Refresh Live Exchange Rates'}
                    </button>
                  </div>

                  <div className="dashboard-stats mb-6" style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: '20px', marginBottom: '24px' }}>
                    <div className="stat-card glass-panel" style={{ display: 'flex', alignItems: 'center', gap: '16px', padding: '20px', borderRadius: '12px' }}>
                      <Globe size={32} className="stat-icon dest-icon" style={{ color: 'var(--accent-primary)' }} />
                      <div>
                        <h3>INR (₹)</h3>
                        <p>Default Base Currency</p>
                      </div>
                    </div>
                    <div className="stat-card glass-panel" style={{ display: 'flex', alignItems: 'center', gap: '16px', padding: '20px', borderRadius: '12px' }}>
                      <Coins size={32} className="stat-icon rest-icon" style={{ color: '#38bdf8' }} />
                      <div>
                        <h3>{adminRates?.rates ? Object.keys(adminRates.rates).length : 9} Currencies</h3>
                        <p>Total Supported</p>
                      </div>
                    </div>
                    <div className="stat-card glass-panel" style={{ display: 'flex', alignItems: 'center', gap: '16px', padding: '20px', borderRadius: '12px' }}>
                      <Clock size={32} className="stat-icon city-icon" style={{ color: '#eab308' }} />
                      <div>
                        <h3 style={{ fontSize: '1.05rem', whiteSpace: 'nowrap' }}>
                          {adminRates?.lastUpdated ? new Date(adminRates.lastUpdated).toLocaleDateString() : 'N/A'}
                        </h3>
                        <p>Last Rates Sync Time</p>
                      </div>
                    </div>
                  </div>

                  <div className="table-container glass-panel" style={{ padding: '20px', borderRadius: '12px' }}>
                    <h3>Live Rates (Base: 1 INR)</h3>
                    <table className="admin-table" style={{ width: '100%', marginTop: '16px', borderCollapse: 'collapse' }}>
                      <thead>
                        <tr style={{ borderBottom: '1px solid rgba(255,255,255,0.1)', paddingBottom: '10px' }}>
                          <th style={{ textAlign: 'left', padding: '10px 0' }}>Target Currency</th>
                          <th style={{ textAlign: 'left', padding: '10px 0' }}>ISO Code</th>
                          <th style={{ textAlign: 'left', padding: '10px 0' }}>Exchange Rate</th>
                          <th style={{ textAlign: 'left', padding: '10px 0' }}>Value of 100 INR</th>
                        </tr>
                      </thead>
                      <tbody>
                        {adminRates?.rates ? (
                          Object.entries(adminRates.rates).map(([curr, val]) => (
                            <tr key={curr} style={{ borderBottom: '1px solid rgba(255,255,255,0.05)' }}>
                              <td style={{ padding: '12px 0' }}>
                                <strong>{curr}</strong>
                              </td>
                              <td style={{ padding: '12px 0' }}><code>{curr}</code></td>
                              <td style={{ padding: '12px 0' }}>{val}</td>
                              <td style={{ padding: '12px 0' }}>{(val * 100).toFixed(2)} {curr}</td>
                            </tr>
                          ))
                        ) : (
                          <tr>
                            <td colSpan="4" style={{ padding: '20px 0', textAlign: 'center' }}>No live rates loaded. Refresh to load from open.er-api.com.</td>
                          </tr>
                        )}
                      </tbody>
                    </table>
                  </div>
                </div>
              )}
            </>
          )}
        </main>
      </div>

      {/* Form Modal */}
      {showForm && (
        <div className="admin-modal-overlay" onClick={() => resetForm()}>
          <div className="admin-modal glass-panel" onClick={e => e.stopPropagation()}>
            <div className="modal-header">
              <h3>{editingItem ? 'Edit' : 'Add'} {formType === 'destination' ? 'Destination' : 'Restaurant'}</h3>
              <button className="btn-icon" onClick={() => resetForm()}><X size={20} /></button>
            </div>

            {formType === 'destination' ? (
              <form onSubmit={handleDestSubmit} className="admin-form">
                <div className="form-grid">
                  <div className="form-group">
                    <label>Name *</label>
                    <input type="text" required value={destForm.name}
                      onChange={e => setDestForm({...destForm, name: e.target.value})}
                      placeholder="e.g. Red Fort" />
                  </div>
                  <div className="form-group">
                    <label>Location *</label>
                    <input type="text" required value={destForm.location}
                      onChange={e => setDestForm({...destForm, location: e.target.value})}
                      placeholder="e.g. Delhi, India" />
                  </div>
                  <div className="form-group">
                    <label>City</label>
                    <input type="text" value={destForm.city}
                      onChange={e => setDestForm({...destForm, city: e.target.value})}
                      placeholder="e.g. Delhi" />
                  </div>
                  <div className="form-group">
                    <label>State</label>
                    <input type="text" value={destForm.state}
                      onChange={e => setDestForm({...destForm, state: e.target.value})}
                      placeholder="e.g. Delhi" />
                  </div>
                  <div className="form-group">
                    <label>Country</label>
                    <input type="text" value={destForm.country}
                      onChange={e => setDestForm({...destForm, country: e.target.value})}
                      placeholder="India" />
                  </div>
                  <div className="form-group">
                    <label>Budget (₹)</label>
                    <input type="number" value={destForm.budget}
                      onChange={e => setDestForm({...destForm, budget: e.target.value})}
                      placeholder="15000" />
                  </div>
                  <div className="form-group">
                    <label>Type</label>
                    <select value={destForm.type} onChange={e => setDestForm({...destForm, type: e.target.value})}>
                      <option value="city">City</option>
                      <option value="beach">Beach</option>
                      <option value="mountain">Mountain</option>
                      <option value="luxury">Luxury</option>
                      <option value="heritage">Heritage</option>
                      <option value="religious">Religious</option>
                      <option value="adventure">Adventure</option>
                    </select>
                  </div>
                  <div className="form-group">
                    <label>Season</label>
                    <select value={destForm.season} onChange={e => setDestForm({...destForm, season: e.target.value})}>
                      <option value="all">All Year</option>
                      <option value="summer">Summer</option>
                      <option value="winter">Winter</option>
                      <option value="monsoon">Monsoon</option>
                    </select>
                  </div>
                  <div className="form-group">
                    <label>Category</label>
                    <input type="text" value={destForm.category}
                      onChange={e => setDestForm({...destForm, category: e.target.value})}
                      placeholder="e.g. heritage, nature" />
                  </div>
                  <div className="form-group">
                    <label>Best Time to Visit</label>
                    <input type="text" value={destForm.bestTimeToVisit}
                      onChange={e => setDestForm({...destForm, bestTimeToVisit: e.target.value})}
                      placeholder="e.g. October - March" />
                  </div>
                  <div className="form-group">
                    <label>Entry Fare</label>
                    <input type="text" value={destForm.entryFare}
                      onChange={e => setDestForm({...destForm, entryFare: e.target.value})}
                      placeholder="e.g. ₹35 (Indians), ₹500 (Foreigners)" />
                  </div>
                  <div className="form-group">
                    <label>Price Per Person</label>
                    <input type="text" value={destForm.pricePerPerson}
                      onChange={e => setDestForm({...destForm, pricePerPerson: e.target.value})}
                      placeholder="e.g. ₹12,000" />
                  </div>
                  <div className="form-group">
                    <label>Rating</label>
                    <input type="number" step="0.1" min="0" max="5" value={destForm.rating}
                      onChange={e => setDestForm({...destForm, rating: e.target.value})}
                      placeholder="4.5" />
                  </div>
                  <div className="form-group">
                    <label>Reviews Count</label>
                    <input type="number" value={destForm.reviews}
                      onChange={e => setDestForm({...destForm, reviews: e.target.value})}
                      placeholder="420" />
                  </div>
                  <div className="form-group">
                    <label>Latitude</label>
                    <input type="number" step="any" value={destForm.latitude}
                      onChange={e => setDestForm({...destForm, latitude: e.target.value})}
                      placeholder="28.6562" />
                  </div>
                  <div className="form-group">
                    <label>Longitude</label>
                    <input type="number" step="any" value={destForm.longitude}
                      onChange={e => setDestForm({...destForm, longitude: e.target.value})}
                      placeholder="77.2410" />
                  </div>
                </div>
                <div className="form-group full-width">
                  <label>Image URL</label>
                  <input type="url" value={destForm.imageUrl}
                    onChange={e => setDestForm({...destForm, imageUrl: e.target.value})}
                    placeholder="https://images.unsplash.com/..." />
                </div>
                <div className="form-group full-width">
                  <label>Photo URLs (comma separated)</label>
                  <textarea value={destForm.photos}
                    onChange={e => setDestForm({...destForm, photos: e.target.value})}
                    placeholder="https://url1.com, https://url2.com" rows={2} />
                </div>
                <div className="form-group full-width">
                  <label>Highlights (comma separated)</label>
                  <textarea value={destForm.highlights}
                    onChange={e => setDestForm({...destForm, highlights: e.target.value})}
                    placeholder="Historical significance, Mughal architecture, Light & Sound show" rows={2} />
                </div>
                <div className="form-group full-width">
                  <label>Description</label>
                  <textarea value={destForm.description}
                    onChange={e => setDestForm({...destForm, description: e.target.value})}
                    placeholder="Describe this destination..." rows={3} />
                </div>
                <div className="form-actions">
                  <button type="button" className="btn-cancel" onClick={() => resetForm()}>Cancel</button>
                  <button type="submit" className="btn-save">
                    <Save size={16} /> {editingItem ? 'Update' : 'Create'} Destination
                  </button>
                </div>
              </form>
            ) : (
              <form onSubmit={handleRestSubmit} className="admin-form">
                <div className="form-grid">
                  <div className="form-group">
                    <label>Name *</label>
                    <input type="text" required value={restForm.name}
                      onChange={e => setRestForm({...restForm, name: e.target.value})}
                      placeholder="e.g. Karim's" />
                  </div>
                  <div className="form-group">
                    <label>City *</label>
                    <input type="text" required value={restForm.city}
                      onChange={e => setRestForm({...restForm, city: e.target.value})}
                      placeholder="e.g. Delhi" />
                  </div>
                  <div className="form-group">
                    <label>Cuisine *</label>
                    <input type="text" required value={restForm.cuisine}
                      onChange={e => setRestForm({...restForm, cuisine: e.target.value})}
                      placeholder="e.g. Mughlai" />
                  </div>
                  <div className="form-group">
                    <label>Price for Two (₹)</label>
                    <input type="number" value={restForm.priceForTwo}
                      onChange={e => setRestForm({...restForm, priceForTwo: e.target.value})}
                      placeholder="800" />
                  </div>
                  <div className="form-group">
                    <label>Rating</label>
                    <input type="number" step="0.1" min="0" max="5" value={restForm.rating}
                      onChange={e => setRestForm({...restForm, rating: e.target.value})}
                      placeholder="4.5" />
                  </div>
                  <div className="form-group">
                    <label>Review Count</label>
                    <input type="number" value={restForm.reviewCount}
                      onChange={e => setRestForm({...restForm, reviewCount: e.target.value})}
                      placeholder="4200" />
                  </div>
                  <div className="form-group">
                    <label>Opening Hours</label>
                    <input type="text" value={restForm.openingHours}
                      onChange={e => setRestForm({...restForm, openingHours: e.target.value})}
                      placeholder="11:00 AM - 11:00 PM" />
                  </div>
                  <div className="form-group">
                    <label className="checkbox-label">
                      <input type="checkbox" checked={restForm.isVeg}
                        onChange={e => setRestForm({...restForm, isVeg: e.target.checked})} />
                      Pure Vegetarian
                    </label>
                  </div>
                </div>
                <div className="form-group full-width">
                  <label>Address</label>
                  <input type="text" value={restForm.address}
                    onChange={e => setRestForm({...restForm, address: e.target.value})}
                    placeholder="Full address" />
                </div>
                <div className="form-group full-width">
                  <label>Image URL</label>
                  <input type="url" value={restForm.imageUrl}
                    onChange={e => setRestForm({...restForm, imageUrl: e.target.value})}
                    placeholder="https://images.unsplash.com/..." />
                </div>
                <div className="form-group full-width">
                  <label>Photo URLs (comma separated)</label>
                  <textarea value={restForm.photos}
                    onChange={e => setRestForm({...restForm, photos: e.target.value})}
                    placeholder="https://url1.com, https://url2.com" rows={2} />
                </div>
                <div className="form-group full-width">
                  <label>Popular Dishes (comma separated)</label>
                  <textarea value={restForm.popularDishes}
                    onChange={e => setRestForm({...restForm, popularDishes: e.target.value})}
                    placeholder="Mutton Burra, Chicken Jahangiri, Seekh Kebab" rows={2} />
                </div>
                <div className="form-group full-width">
                  <label>Description</label>
                  <textarea value={restForm.description}
                    onChange={e => setRestForm({...restForm, description: e.target.value})}
                    placeholder="Describe this restaurant..." rows={3} />
                </div>
                <div className="form-actions">
                  <button type="button" className="btn-cancel" onClick={() => resetForm()}>Cancel</button>
                  <button type="submit" className="btn-save">
                    <Save size={16} /> {editingItem ? 'Update' : 'Create'} Restaurant
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>
      )}

      {/* Reject Reason Modal */}
      {showRejectModal && (
        <div className="admin-modal-overlay" onClick={() => setShowRejectModal(false)}>
          <div className="admin-modal glass-panel bv-reject-modal" onClick={e => e.stopPropagation()}>
            <div className="modal-header">
              <h3><ThumbsDown size={20} /> Reject Application</h3>
              <button className="btn-icon" onClick={() => setShowRejectModal(false)}><X size={20} /></button>
            </div>
            <div className="bv-reject-body">
              <p>Please provide a reason for rejection. This will be visible to the business owner.</p>
              <textarea
                value={rejectReason}
                onChange={(e) => setRejectReason(e.target.value)}
                placeholder="Enter reason for rejection..."
                rows={4}
              />
              <div className="bv-reject-actions">
                <button className="btn-cancel" onClick={() => setShowRejectModal(false)}>Cancel</button>
                <button className="bv-btn-reject" onClick={handleReject} disabled={actionLoading}>
                  {actionLoading ? 'Rejecting...' : 'Confirm Rejection'}
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
      {/* Achievement Creation Modal */}
      {showAchModal && (
        <div className="admin-modal-overlay" onClick={() => setShowAchModal(false)}>
          <div className="admin-modal glass-panel" onClick={e => e.stopPropagation()}>
            <div className="modal-header">
              <h3><Award size={20} /> Add New Achievement Badge</h3>
              <button className="btn-icon" onClick={() => setShowAchModal(false)}><X size={20} /></button>
            </div>
            <form onSubmit={handleCreateAchievement} className="admin-form">
              <div className="form-grid">
                <div className="form-group">
                  <label>Title *</label>
                  <input type="text" required value={achForm.title} onChange={e => setAchForm({ ...achForm, title: e.target.value })} placeholder="e.g. Master Explorer" />
                </div>
                <div className="form-group">
                  <label>Category</label>
                  <select value={achForm.category} onChange={e => setAchForm({ ...achForm, category: e.target.value })}>
                    <option value="EXPLORATION">EXPLORATION</option>
                    <option value="REVIEWS">REVIEWS</option>
                    <option value="BOOKINGS">BOOKINGS</option>
                    <option value="SPECIAL">SPECIAL</option>
                  </select>
                </div>
                <div className="form-group full-width">
                  <label>Description *</label>
                  <input type="text" required value={achForm.description} onChange={e => setAchForm({ ...achForm, description: e.target.value })} placeholder="e.g. Completed 5 luxury trips" />
                </div>
                <div className="form-group">
                  <label>Required Count</label>
                  <input type="number" required value={achForm.requiredValue} onChange={e => setAchForm({ ...achForm, requiredValue: parseInt(e.target.value) || 1 })} />
                </div>
                <div className="form-group">
                  <label>XP Reward</label>
                  <input type="number" required value={achForm.xpReward} onChange={e => setAchForm({ ...achForm, xpReward: parseInt(e.target.value) || 0 })} />
                </div>
                <div className="form-group">
                  <label>Coin Reward</label>
                  <input type="number" required value={achForm.coinReward} onChange={e => setAchForm({ ...achForm, coinReward: parseInt(e.target.value) || 0 })} />
                </div>
              </div>
              <div className="form-actions">
                <button type="button" className="btn-cancel" onClick={() => setShowAchModal(false)}>Cancel</button>
                <button type="submit" className="btn-primary"><Save size={16} /> Create Badge</button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Coupon Creation Modal */}
      {showCouponModal && (
        <div className="admin-modal-overlay" onClick={() => setShowCouponModal(false)}>
          <div className="admin-modal glass-panel" onClick={e => e.stopPropagation()}>
            <div className="modal-header">
              <h3><Gift size={20} /> Add Reward Coupon</h3>
              <button className="btn-icon" onClick={() => setShowCouponModal(false)}><X size={20} /></button>
            </div>
            <form onSubmit={handleCreateCoupon} className="admin-form">
              <div className="form-grid">
                <div className="form-group">
                  <label>Title *</label>
                  <input type="text" required value={couponForm.title} onChange={e => setCouponForm({ ...couponForm, title: e.target.value })} placeholder="e.g. ₹500 Off Hotel Stay" />
                </div>
                <div className="form-group">
                  <label>Code Prefix</label>
                  <input type="text" required value={couponForm.codePrefix} onChange={e => setCouponForm({ ...couponForm, codePrefix: e.target.value })} placeholder="e.g. HOTEL500" />
                </div>
                <div className="form-group full-width">
                  <label>Description *</label>
                  <input type="text" required value={couponForm.description} onChange={e => setCouponForm({ ...couponForm, description: e.target.value })} placeholder="e.g. Get ₹500 off any hotel booking" />
                </div>
                <div className="form-group">
                  <label>Discount Value</label>
                  <input type="number" required value={couponForm.discountAmount} onChange={e => setCouponForm({ ...couponForm, discountAmount: parseInt(e.target.value) || 0 })} />
                </div>
                <div className="form-group">
                  <label>Discount Type</label>
                  <select value={couponForm.discountType} onChange={e => setCouponForm({ ...couponForm, discountType: e.target.value })}>
                    <option value="FLAT">FLAT (INR)</option>
                    <option value="PERCENTAGE">PERCENTAGE (%)</option>
                  </select>
                </div>
                <div className="form-group">
                  <label>Coin Cost</label>
                  <input type="number" required value={couponForm.coinCost} onChange={e => setCouponForm({ ...couponForm, coinCost: parseInt(e.target.value) || 0 })} />
                </div>
                <div className="form-group">
                  <label>Category</label>
                  <select value={couponForm.category} onChange={e => setCouponForm({ ...couponForm, category: e.target.value })}>
                    <option value="ALL">ALL</option>
                    <option value="HOTEL">HOTEL</option>
                    <option value="RESTAURANT">RESTAURANT</option>
                  </select>
                </div>
              </div>
              <div className="form-actions">
                <button type="button" className="btn-cancel" onClick={() => setShowCouponModal(false)}>Cancel</button>
                <button type="submit" className="btn-primary"><Save size={16} /> Save Coupon</button>
              </div>
            </form>
          </div>
        </div>
      )}
    </section>
  );
};

export default AdminPanel;
