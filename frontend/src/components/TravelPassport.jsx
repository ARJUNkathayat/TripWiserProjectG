import React, { useState, useEffect, useContext } from 'react';
import { AuthContext } from '../context/AuthContext';
import { 
  Award, Globe, MapPin, CheckCircle, Lock, Compass, Shield, 
  Sparkles, Star, Calendar, Bookmark, Stamp
} from 'lucide-react';
import { fetchUserPassport, claimPassportStamp } from '../services/api';
import './TravelPassport.css';

const TravelPassport = () => {
  const { user } = useContext(AuthContext);
  const [passportData, setPassportData] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadPassport();
  }, [user]);

  const loadPassport = async () => {
    setLoading(true);
    try {
      const data = await fetchUserPassport();
      setPassportData(data);
    } catch (err) {
      console.error("Error loading passport:", err);
    } finally {
      setLoading(false);
    }
  };

  const handleClaimStamp = async (stampId) => {
    try {
      const updatedPassport = await claimPassportStamp(stampId);
      setPassportData(prev => ({
        ...prev,
        passport: updatedPassport
      }));
    } catch (err) {
      console.error("Error claiming stamp:", err);
    }
  };

  const passport = passportData?.passport || {
    passportNumber: 'TW-78492015',
    travelerRank: 'Explorer',
    totalMiles: 1250,
    totalTrips: 3,
    issueDate: '2026-01-15',
    unlockedStampIds: ['STAMP_GOA', 'STAMP_JAIPUR']
  };

  const allStamps = passportData?.allStamps || [
    { id: 'STAMP_GOA', name: 'Goa Sun & Surf', city: 'Goa', country: 'India', category: 'beach', iconSymbol: '🏖️', description: 'Explored the golden beaches of Goa', stampColor: 'emerald' },
    { id: 'STAMP_MANALI', name: 'Manali Snow Peak', city: 'Manali', country: 'India', category: 'mountain', iconSymbol: '🏔️', description: 'Conquered the Himalayan mountain passes', stampColor: 'navy' },
    { id: 'STAMP_JAIPUR', name: 'Jaipur Royal Heritage', city: 'Jaipur', country: 'India', category: 'heritage', iconSymbol: '🏰', description: 'Visited the Pink City palaces and forts', stampColor: 'amber' },
    { id: 'STAMP_KERALA', name: 'Kerala Backwaters', city: 'Alleppey', country: 'India', category: 'nature', iconSymbol: '🌴', description: 'Sailed the serene backwaters of God\'s own country', stampColor: 'emerald' },
    { id: 'STAMP_DELHI', name: 'Delhi Foodie Master', city: 'Delhi', country: 'India', category: 'food', iconSymbol: '🥘', description: 'Tasted historic street foods of Chandni Chowk', stampColor: 'ruby' },
    { id: 'STAMP_MUMBAI', name: 'Mumbai Coastal Drive', city: 'Mumbai', country: 'India', category: 'city', iconSymbol: '🏙️', description: 'Experienced the bustling Marine Drive skyline', stampColor: 'navy' }
  ];

  const unlockedCount = passport.unlockedStampIds ? passport.unlockedStampIds.length : 0;

  return (
    <div className="passport-page animate-fade-in">
      <div className="passport-container">
        
        {/* Title Header */}
        <div className="passport-header text-center">
          <span className="badge-tag">Official Traveler Document</span>
          <h2>Digital Travel Passport</h2>
          <p>Collect authentic destination visa stamps as you explore cities and complete bookings.</p>
        </div>

        {/* Passport Booklet Experience */}
        <div className="passport-booklet glass-panel">
          
          {/* Left Page: Identification & Credentials */}
          <div className="passport-page-left">
            <div className="passport-emblem">
              <Globe size={40} className="emblem-icon" />
              <h3>REPUBLIC OF TRIPWISER</h3>
              <span className="sub-emblem">PASSPORT • PASSEPORT</span>
            </div>

            <div className="passport-id-card">
              <div className="user-photo-box">
                {user && user.avatar ? (
                  <img src={user.avatar} alt="Traveler" className="user-avatar-img" />
                ) : (
                  <div className="avatar-placeholder">
                    {user ? user.name?.charAt(0) : 'T'}
                  </div>
                )}
                <span className="official-seal">VALID</span>
              </div>

              <div className="id-fields-grid">
                <div className="id-field">
                  <span>DOCUMENT NO.</span>
                  <strong>{passport.passportNumber}</strong>
                </div>
                <div className="id-field">
                  <span>TRAVELER RANK</span>
                  <strong className="rank-text">{passport.travelerRank}</strong>
                </div>
                <div className="id-field">
                  <span>NAME OF HOLDER</span>
                  <strong>{user ? user.name : 'Globetrotter Traveler'}</strong>
                </div>
                <div className="id-field">
                  <span>NATIONALITY</span>
                  <strong>INDIAN (IND)</strong>
                </div>
                <div className="id-field">
                  <span>DATE OF ISSUE</span>
                  <strong>{passport.issueDate}</strong>
                </div>
                <div className="id-field">
                  <span>MILES TRAVELED</span>
                  <strong className="number-tabular">{passport.totalMiles} MILES</strong>
                </div>
              </div>
            </div>

            <div className="passport-footer-notes">
              <p>This passport authorizes the holder to collect digital stamps across all TripWiser partner destinations.</p>
            </div>
          </div>

          {/* Right Page: Visa Stamps Gallery */}
          <div className="passport-page-right">
            <div className="stamps-header">
              <h4>VISAS & DESTINATION STAMPS</h4>
              <span className="stamps-progress">
                Unlocked {unlockedCount} of {allStamps.length} Stamps
              </span>
            </div>

            <div className="stamps-grid">
              {allStamps.map(stamp => {
                const isUnlocked = passport.unlockedStampIds && passport.unlockedStampIds.includes(stamp.id);
                return (
                  <div 
                    key={stamp.id} 
                    className={`stamp-item ${isUnlocked ? 'unlocked' : 'locked'} color-${stamp.stampColor}`}
                  >
                    <div className="stamp-seal-circle">
                      <span className="stamp-emoji">{stamp.iconSymbol}</span>
                      <div className="stamp-ring-text">TRIPWISER OFFICIAL SEAL</div>
                    </div>

                    <div className="stamp-info">
                      <h5>{stamp.name}</h5>
                      <span className="stamp-city"><MapPin size={12} /> {stamp.city}, {stamp.country}</span>
                      <p>{stamp.description}</p>
                      
                      {isUnlocked ? (
                        <span className="claimed-badge"><CheckCircle size={12} /> COLLECTED</span>
                      ) : (
                        <button className="claim-stamp-btn" onClick={() => handleClaimStamp(stamp.id)}>
                          <Sparkles size={12} /> Claim Stamp
                        </button>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

        </div>

      </div>
    </div>
  );
};

export default TravelPassport;
