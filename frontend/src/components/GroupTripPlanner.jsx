import React, { useState, useEffect, useContext } from 'react';
import { AuthContext } from '../context/AuthContext';
import { 
  Users, Plus, ThumbsUp, ThumbsDown, DollarSign, Calendar, 
  MapPin, Copy, Check, MessageSquare, Compass, Shield, Award
} from 'lucide-react';
import { fetchUserGroupTrips, createGroupTrip, joinGroupTrip, proposeGroupActivity, voteGroupActivity, addGroupExpense } from '../services/api';
import './GroupTripPlanner.css';

const GroupTripPlanner = () => {
  const { user } = useContext(AuthContext);
  const [trips, setTrips] = useState([]);
  const [selectedTrip, setSelectedTrip] = useState(null);
  const [activeTab, setActiveTab] = useState('voting'); // 'voting', 'expenses', 'chat'
  const [showCreateModal, setShowCreateModal] = useState(false);
  const [showJoinModal, setShowJoinModal] = useState(false);
  const [copiedCode, setCopiedCode] = useState(false);

  // Form states
  const [newTrip, setNewTrip] = useState({ title: '', destination: '', startDate: '', endDate: '' });
  const [inviteCodeInput, setInviteCodeInput] = useState('');
  const [newActivity, setNewActivity] = useState({ title: '', category: 'sightseeing' });
  const [newExpense, setNewExpense] = useState({ description: '', amount: '' });

  useEffect(() => {
    loadUserTrips();
  }, [user]);

  const loadUserTrips = async () => {
    const userId = user ? user.id : 'demo-user-123';
    try {
      const data = await fetchUserGroupTrips(userId);
      setTrips(data || []);
      if (data && data.length > 0) {
        setSelectedTrip(data[0]);
      }
    } catch (err) {
      console.error("Error loading group trips:", err);
    }
  };

  const handleCreateTrip = async (e) => {
    e.preventDefault();
    const userId = user ? user.id : 'demo-user-123';
    const userName = user ? user.name : 'Traveler';
    try {
      const tripData = {
        ...newTrip,
        organizerId: userId,
        organizerName: userName,
        members: [userId]
      };
      const created = await createGroupTrip(tripData);
      setTrips([...trips, created]);
      setSelectedTrip(created);
      setShowCreateModal(false);
      setNewTrip({ title: '', destination: '', startDate: '', endDate: '' });
    } catch (err) {
      alert("Failed to create trip. Please try again.");
    }
  };

  const handleJoinTrip = async (e) => {
    e.preventDefault();
    const userId = user ? user.id : 'demo-user-123';
    try {
      const joined = await joinGroupTrip(userId, inviteCodeInput.trim());
      setTrips([...trips.filter(t => t.id !== joined.id), joined]);
      setSelectedTrip(joined);
      setShowJoinModal(false);
      setInviteCodeInput('');
    } catch (err) {
      alert("Invalid invite code or error joining trip.");
    }
  };

  const handleAddActivity = async (e) => {
    e.preventDefault();
    if (!selectedTrip) return;
    const userName = user ? user.name : 'Traveler';
    try {
      const updatedTrip = await proposeGroupActivity(selectedTrip.id, {
        ...newActivity,
        proposedBy: userName
      });
      setSelectedTrip(updatedTrip);
      setNewActivity({ title: '', category: 'sightseeing' });
    } catch (err) {
      console.error("Error proposing activity:", err);
    }
  };

  const handleVote = async (activityId, isUpvote) => {
    if (!selectedTrip) return;
    const userId = user ? user.id : 'demo-user-123';
    try {
      const updatedTrip = await voteGroupActivity(selectedTrip.id, activityId, userId, isUpvote);
      setSelectedTrip(updatedTrip);
    } catch (err) {
      console.error("Error voting:", err);
    }
  };

  const handleAddExpense = async (e) => {
    e.preventDefault();
    if (!selectedTrip) return;
    const userId = user ? user.id : 'demo-user-123';
    const userName = user ? user.name : 'Traveler';
    try {
      const updatedTrip = await addGroupExpense(selectedTrip.id, {
        description: newExpense.description,
        amount: parseFloat(newExpense.amount),
        paidBy: userId,
        paidByName: userName,
        date: new Date().toISOString().split('T')[0]
      });
      setSelectedTrip(updatedTrip);
      setNewExpense({ description: '', amount: '' });
    } catch (err) {
      console.error("Error adding expense:", err);
    }
  };

  const copyInviteCode = () => {
    if (!selectedTrip) return;
    navigator.clipboard.writeText(selectedTrip.inviteCode);
    setCopiedCode(true);
    setTimeout(() => setCopiedCode(false), 2000);
  };

  // Compute expense balances
  const computeExpenseSummary = () => {
    if (!selectedTrip || !selectedTrip.expenses || selectedTrip.expenses.length === 0) {
      return { total: 0, perPerson: 0, paidSummary: {} };
    }
    const total = selectedTrip.expenses.reduce((sum, e) => sum + e.amount, 0);
    const memberCount = Math.max(1, selectedTrip.members ? selectedTrip.members.length : 1);
    const perPerson = total / memberCount;

    const paidSummary = {};
    selectedTrip.expenses.forEach(e => {
      paidSummary[e.paidByName] = (paidSummary[e.paidByName] || 0) + e.amount;
    });

    return { total, perPerson, paidSummary };
  };

  const { total, perPerson, paidSummary } = computeExpenseSummary();

  return (
    <div className="group-planner-page animate-fade-in">
      <div className="group-planner-container">
        {/* Header */}
        <div className="group-planner-header glass-panel">
          <div>
            <span className="badge-tag">Collaborative Mode</span>
            <h2>Group Trip Planner</h2>
            <p>Plan itineraries, vote on spots, and split expenses seamlessly with friends.</p>
          </div>
          <div className="planner-header-actions">
            <button className="btn-primary" onClick={() => setShowCreateModal(true)}>
              <Plus size={16} /> Create Group Trip
            </button>
            <button className="btn-secondary" onClick={() => setShowJoinModal(true)}>
              <Users size={16} /> Join with Code
            </button>
          </div>
        </div>

        {/* Workspace Layout */}
        <div className="group-workspace">
          {/* Sidebar - Trip Selector */}
          <aside className="trips-sidebar glass-panel">
            <h3>Your Group Trips</h3>
            {trips.length === 0 ? (
              <p className="no-data-msg">No active group trips yet. Create or join one!</p>
            ) : (
              <div className="trips-list">
                {trips.map(trip => (
                  <div 
                    key={trip.id} 
                    className={`trip-card-item ${selectedTrip && selectedTrip.id === trip.id ? 'active' : ''}`}
                    onClick={() => setSelectedTrip(trip)}
                  >
                    <div className="trip-card-info">
                      <h4>{trip.title}</h4>
                      <span><MapPin size={12} /> {trip.destination}</span>
                    </div>
                    <span className="members-count"><Users size={12} /> {trip.members ? trip.members.length : 1}</span>
                  </div>
                ))}
              </div>
            )}
          </aside>

          {/* Main Trip Workspace */}
          <main className="trip-main-content">
            {selectedTrip ? (
              <>
                {/* Trip Banner */}
                <div className="trip-banner glass-panel">
                  <div className="banner-details">
                    <h3>{selectedTrip.title}</h3>
                    <p><MapPin size={16} /> {selectedTrip.destination} • Organizer: {selectedTrip.organizerName || 'Organizer'}</p>
                    <div className="invite-box">
                      <span>Invite Code: <strong>{selectedTrip.inviteCode}</strong></span>
                      <button className="btn-icon" onClick={copyInviteCode}>
                        {copiedCode ? <Check size={14} color="#10b981" /> : <Copy size={14} />}
                      </button>
                    </div>
                  </div>

                  {/* Tabs */}
                  <div className="workspace-tabs">
                    <button className={`tab-btn ${activeTab === 'voting' ? 'active' : ''}`} onClick={() => setActiveTab('voting')}>
                      <ThumbsUp size={16} /> Activity Voting
                    </button>
                    <button className={`tab-btn ${activeTab === 'expenses' ? 'active' : ''}`} onClick={() => setActiveTab('expenses')}>
                      <DollarSign size={16} /> Expense Splitter
                    </button>
                  </div>
                </div>

                {/* TAB 1: Activity Voting */}
                {activeTab === 'voting' && (
                  <div className="tab-section animate-fade-in">
                    <div className="propose-activity-box glass-panel">
                      <h4>Propose an Activity or Spot</h4>
                      <form onSubmit={handleAddActivity} className="inline-form">
                        <input 
                          type="text" 
                          placeholder="e.g. Scuba Diving at Grand Island, Sunset Dinner at Thalassa..." 
                          value={newActivity.title}
                          onChange={(e) => setNewActivity({ ...newActivity, title: e.target.value })}
                          required
                          className="form-input"
                        />
                        <select 
                          value={newActivity.category}
                          onChange={(e) => setNewActivity({ ...newActivity, category: e.target.value })}
                          className="form-select"
                        >
                          <option value="sightseeing">Sightseeing</option>
                          <option value="food">Dining & Food</option>
                          <option value="adventure">Adventure</option>
                          <option value="hotel">Stay & Hotel</option>
                        </select>
                        <button type="submit" className="btn-primary">Propose Spot</button>
                      </form>
                    </div>

                    <div className="activities-grid">
                      {(!selectedTrip.activities || selectedTrip.activities.length === 0) ? (
                        <div className="glass-panel empty-state">
                          <Compass size={32} />
                          <p>No activities proposed yet. Be the first to suggest a spot!</p>
                        </div>
                      ) : (
                        selectedTrip.activities.map(act => (
                          <div key={act.id} className="activity-vote-card glass-panel">
                            <div className="act-header">
                              <span className={`cat-pill ${act.category}`}>{act.category}</span>
                              <span className="proposed-by">Proposed by {act.proposedBy}</span>
                            </div>
                            <h4>{act.title}</h4>
                            <div className="vote-actions">
                              <button 
                                className={`vote-btn upvote ${act.upvotedUsers && act.upvotedUsers.includes(user ? user.id : 'demo-user-123') ? 'voted' : ''}`}
                                onClick={() => handleVote(act.id, true)}
                              >
                                <ThumbsUp size={16} /> {act.upvotes || 0}
                              </button>
                              <button 
                                className={`vote-btn downvote ${act.downvotedUsers && act.downvotedUsers.includes(user ? user.id : 'demo-user-123') ? 'voted' : ''}`}
                                onClick={() => handleVote(act.id, false)}
                              >
                                <ThumbsDown size={16} /> {act.downvotes || 0}
                              </button>
                            </div>
                          </div>
                        ))
                      )}
                    </div>
                  </div>
                )}

                {/* TAB 2: Expense Splitter */}
                {activeTab === 'expenses' && (
                  <div className="tab-section animate-fade-in">
                    <div className="expense-summary-grid">
                      <div className="summary-card glass-panel">
                        <span>Total Trip Spend</span>
                        <h3 className="number-tabular">₹{total.toLocaleString()}</h3>
                      </div>
                      <div className="summary-card glass-panel">
                        <span>Cost Per Member</span>
                        <h3 className="number-tabular">₹{Math.round(perPerson).toLocaleString()}</h3>
                      </div>
                    </div>

                    <div className="expense-content-grid">
                      {/* Log Expense Form */}
                      <div className="log-expense-box glass-panel">
                        <h4>Log Shared Expense</h4>
                        <form onSubmit={handleAddExpense} className="stack-form">
                          <div className="form-group">
                            <label>Expense Description</label>
                            <input 
                              type="text" 
                              placeholder="e.g. Villa Booking Deposit, Dinner Bill..."
                              value={newExpense.description}
                              onChange={(e) => setNewExpense({ ...newExpense, description: e.target.value })}
                              required
                              className="form-input"
                            />
                          </div>
                          <div className="form-group">
                            <label>Amount (INR ₹)</label>
                            <input 
                              type="number" 
                              placeholder="3500"
                              value={newExpense.amount}
                              onChange={(e) => setNewExpense({ ...newExpense, amount: e.target.value })}
                              required
                              className="form-input"
                            />
                          </div>
                          <button type="submit" className="btn-primary w-full">Record Expense</button>
                        </form>
                      </div>

                      {/* Expenses List & Balances */}
                      <div className="expenses-list-box glass-panel">
                        <h4>Expense Log</h4>
                        {(!selectedTrip.expenses || selectedTrip.expenses.length === 0) ? (
                          <p className="no-data-msg">No expenses recorded yet.</p>
                        ) : (
                          <div className="expense-items">
                            {selectedTrip.expenses.map(exp => (
                              <div key={exp.id} className="expense-item-row">
                                <div>
                                  <strong>{exp.description}</strong>
                                  <span className="exp-sub">Paid by {exp.paidByName} on {exp.date}</span>
                                </div>
                                <span className="exp-amount number-tabular">₹{exp.amount.toLocaleString()}</span>
                              </div>
                            ))}
                          </div>
                        )}
                      </div>
                    </div>
                  </div>
                )}
              </>
            ) : (
              <div className="no-trip-selected glass-panel">
                <Compass size={48} />
                <h3>Select a Group Trip to start planning</h3>
                <p>Choose an existing trip from the sidebar or create a new group trip with friends.</p>
              </div>
            )}
          </main>
        </div>
      </div>

      {/* Modal: Create Group Trip */}
      {showCreateModal && (
        <div className="modal-overlay" onClick={() => setShowCreateModal(false)}>
          <div className="modal-content glass-panel" onClick={(e) => e.stopPropagation()}>
            <h3>Create Group Trip</h3>
            <form onSubmit={handleCreateTrip} className="stack-form mt-4">
              <div className="form-group">
                <label>Trip Title</label>
                <input 
                  type="text" 
                  placeholder="e.g. Goa Beach Vacation 2026" 
                  value={newTrip.title}
                  onChange={(e) => setNewTrip({ ...newTrip, title: e.target.value })}
                  required 
                  className="form-input" 
                />
              </div>
              <div className="form-group">
                <label>Destination City</label>
                <input 
                  type="text" 
                  placeholder="e.g. Goa, Manali, Shimla..." 
                  value={newTrip.destination}
                  onChange={(e) => setNewTrip({ ...newTrip, destination: e.target.value })}
                  required 
                  className="form-input" 
                />
              </div>
              <div className="modal-actions">
                <button type="button" className="btn-secondary" onClick={() => setShowCreateModal(false)}>Cancel</button>
                <button type="submit" className="btn-primary">Create Trip</button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Modal: Join Group Trip */}
      {showJoinModal && (
        <div className="modal-overlay" onClick={() => setShowJoinModal(false)}>
          <div className="modal-content glass-panel" onClick={(e) => e.stopPropagation()}>
            <h3>Join Group Trip</h3>
            <form onSubmit={handleJoinTrip} className="stack-form mt-4">
              <div className="form-group">
                <label>Enter Invite Code</label>
                <input 
                  type="text" 
                  placeholder="e.g. AB12CD34" 
                  value={inviteCodeInput}
                  onChange={(e) => setInviteCodeInput(e.target.value)}
                  required 
                  className="form-input" 
                />
              </div>
              <div className="modal-actions">
                <button type="button" className="btn-secondary" onClick={() => setShowJoinModal(false)}>Cancel</button>
                <button type="submit" className="btn-primary">Join Trip</button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default GroupTripPlanner;
