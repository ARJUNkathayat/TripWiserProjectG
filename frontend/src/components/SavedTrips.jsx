import React, { useState, useEffect } from 'react';
import { Bookmark, Trash2, MapPin, Calendar, Users, DollarSign, ChevronRight, Clock, AlertCircle } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import './SavedTrips.css';

const SavedTrips = () => {
  const [trips, setTrips] = useState([]);
  const [selectedTrip, setSelectedTrip] = useState(null);
  const navigate = useNavigate();

  useEffect(() => {
    loadTrips();
  }, []);

  const loadTrips = () => {
    const saved = JSON.parse(localStorage.getItem('saved_itineraries') || '[]');
    setTrips(saved);
  };

  const deleteTrip = (id, e) => {
    e.stopPropagation();
    const updated = trips.filter(t => t.id !== id);
    localStorage.setItem('saved_itineraries', JSON.stringify(updated));
    setTrips(updated);
    if (selectedTrip?.id === id) setSelectedTrip(null);
  };

  const formatDate = (isoString) => {
    return new Date(isoString).toLocaleDateString('en-IN', {
      day: 'numeric',
      month: 'short',
      year: 'numeric',
    });
  };

  return (
    <section className="saved-trips-section">
      <div className="saved-trips-container">
        <div className="saved-header animate-fade-in">
          <Bookmark size={32} style={{ color: 'var(--accent-primary)' }} />
          <h2>Saved <span className="text-gradient">Trips</span></h2>
          <p className="saved-subtitle">Your AI-generated itineraries, saved for later.</p>
        </div>

        {trips.length === 0 ? (
          <div className="empty-saved glass-panel animate-fade-in">
            <AlertCircle size={48} style={{ color: 'var(--text-muted)', marginBottom: 16 }} />
            <h3>No Saved Trips Yet</h3>
            <p>Generate an AI itinerary and click "Save Trip" to see it here.</p>
            <button className="btn-ai-generate" style={{ marginTop: 20 }} onClick={() => navigate('/planner')}>
              Go to AI Planner <ChevronRight size={18} />
            </button>
          </div>
        ) : (
          <div className="saved-grid animate-fade-in">
            {trips.map((trip) => (
              <div
                key={trip.id}
                className={`saved-card glass-panel ${selectedTrip?.id === trip.id ? 'active' : ''}`}
                onClick={() => setSelectedTrip(selectedTrip?.id === trip.id ? null : trip)}
              >
                <div className="saved-card-header">
                  <div className="saved-card-dest">
                    <MapPin size={16} style={{ color: 'var(--accent-primary)' }} />
                    <span className="saved-card-location">{trip.destination}</span>
                  </div>
                  <button className="btn-delete-trip" onClick={(e) => deleteTrip(trip.id, e)} title="Delete trip">
                    <Trash2 size={15} />
                  </button>
                </div>

                <h3 className="saved-card-title">{trip.itinerary.title}</h3>

                <div className="saved-card-meta">
                  <span><Calendar size={13} /> {trip.days} Days</span>
                  <span><Users size={13} /> {trip.travelers}</span>
                  <span><DollarSign size={13} /> ₹{trip.budget}/pp</span>
                </div>

                <div className="saved-card-footer">
                  <span className="saved-card-date">
                    <Clock size={12} /> {formatDate(trip.createdAt)}
                  </span>
                  <span className="saved-card-style">{trip.style}</span>
                </div>

                {/* Expanded Detail */}
                {selectedTrip?.id === trip.id && (
                  <div className="saved-detail animate-fade-in" onClick={(e) => e.stopPropagation()}>
                    <div className="saved-detail-divider"></div>
                    <p className="saved-detail-summary">{trip.itinerary.summary}</p>

                    <div className="saved-detail-days">
                      {(trip.itinerary.days || []).map((day, i) => (
                        <div key={i} className="saved-day-item">
                          <span className="saved-day-badge">Day {day.day}</span>
                          <span className="saved-day-title">{day.title}</span>
                          <span className="saved-day-count">{day.activities?.length || 0} activities</span>
                        </div>
                      ))}
                    </div>

                    {trip.itinerary.totalEstimatedCost && (
                      <div className="saved-detail-cost">
                        Total: {trip.itinerary.totalEstimatedCost}
                      </div>
                    )}
                  </div>
                )}
              </div>
            ))}
          </div>
        )}
      </div>
    </section>
  );
};

export default SavedTrips;
