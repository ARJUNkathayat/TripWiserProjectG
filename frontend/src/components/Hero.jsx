import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Search, MapPin, X, ChevronRight, Star, Sparkles } from 'lucide-react';
import { DESTINATION_VISUALS } from './Recommendations';
import RotatingText from './ui/RotatingText';
import './Hero.css';

const Hero = () => {
  const [searchQuery, setSearchQuery] = useState('');
  const [showModal, setShowModal] = useState(false);
  const [selectedDest, setSelectedDest] = useState(null);
  const [mainPhotoIndex, setMainPhotoIndex] = useState(0);
  const navigate = useNavigate();

  const handleSearch = () => {
    if (searchQuery.trim()) {
      const locationKey = Object.keys(DESTINATION_VISUALS).find(k => k.toLowerCase() === searchQuery.trim().toLowerCase());
      let destData;
      
      if (locationKey) {
        destData = { location: locationKey, ...DESTINATION_VISUALS[locationKey] };
      } else {
        const safeQuery = encodeURIComponent(searchQuery.trim().toLowerCase());
        destData = { 
          location: searchQuery, 
          image: `https://loremflickr.com/1000/800/${safeQuery},travel/all`,
          photos: [
            `https://loremflickr.com/1000/800/${safeQuery},landscape/all?random=1`,
            `https://loremflickr.com/1000/800/${safeQuery},city/all?random=2`,
            `https://loremflickr.com/1000/800/${safeQuery},architecture/all?random=3`,
            `https://loremflickr.com/1000/800/${safeQuery},tourist/all?random=4`
          ],
          rating: (Math.random() * (5.0 - 4.2) + 4.2).toFixed(1),
          reviews: Math.floor(Math.random() * 800) + 100,
          price: `₹${Math.floor(Math.random() * 50) + 20},000`,
          title: `Discover ${searchQuery.charAt(0).toUpperCase() + searchQuery.slice(1)}` 
        };
      }
      
      setSelectedDest(destData);
      setMainPhotoIndex(0);
      setShowModal(true);
      document.body.style.overflow = 'hidden';
    }
  };

  const closeModal = () => {
    setShowModal(false);
    document.body.style.overflow = 'auto';
  };

  const navigateToBooking = (location) => {
    closeModal();
    navigate('/bookings', { state: { destination: location.toLowerCase() } });
  };

  const navigateToPlanner = (location) => {
    closeModal();
    navigate('/planner', { state: { destination: location } });
  };

  return (
    <section className="hero">
      <div className="hero-content animate-fade-in">
        <span className="hero-badge">
          <Sparkles size={14} /> Plan & Travel Without Limits
        </span>

        <h1 className="hero-title">
          Travel <RotatingText texts={['Differently.', 'Seamlessly.', 'Together.', 'in Luxury.']} mainClassName="hero-rotate-text" />
        </h1>

        <p className="hero-subtitle">
          Discover handpicked destinations, collaborative group trips, and AI-driven personalized itineraries.
        </p>
        
        <div className="hero-search glass-panel animate-fade-in animate-delay-2">
          <div className="search-input-group">
            <MapPin className="search-icon" size={20} />
            <input 
              type="text" 
              placeholder="Where is your next adventure?" 
              className="search-input" 
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              onKeyDown={(e) => e.key === 'Enter' && handleSearch()}
            />
          </div>
          <button className="search-button" onClick={handleSearch}>
            <Search size={18} /> Explore
          </button>
        </div>
        
        <div className="hero-stats animate-fade-in animate-delay-3">
          <div className="stat-item">
            <h3>10k+</h3>
            <p>Destinations</p>
          </div>
          <div className="stat-item">
            <h3>50k+</h3>
            <p>Happy Travelers</p>
          </div>
          <div className="stat-item">
            <h3>4.9 ★</h3>
            <p>Average Rating</p>
          </div>
        </div>
      </div>

      {showModal && selectedDest && (
        <div className="location-modal-overlay" onClick={closeModal}>
          <div className="location-modal-content glass-panel" onClick={(e) => e.stopPropagation()}>
            <button className="modal-close" onClick={closeModal}><X size={24} /></button>
            
            <div className="modal-layout">
              <div className="modal-gallery">
                <div className="main-photo-container">
                  <img 
                    src={selectedDest.photos[mainPhotoIndex]} 
                    alt={selectedDest.title} 
                    className="main-photo animate-fade-in"
                    key={mainPhotoIndex} 
                  />
                </div>
                <div className="thumbnail-list">
                  {selectedDest.photos.map((photo, idx) => (
                    <div 
                      key={idx} 
                      className={`thumbnail ${idx === mainPhotoIndex ? 'active' : ''}`}
                      onClick={() => setMainPhotoIndex(idx)}
                    >
                      <img src={photo} alt={`${selectedDest.title} ${idx + 1}`} />
                    </div>
                  ))}
                </div>
              </div>
              
              <div className="modal-details">
                <div className="modal-header-info">
                  <div className="card-location">
                    <MapPin size={16} className="location-icon" />
                    <span>{selectedDest.location}</span>
                  </div>
                  <h2>{selectedDest.title}</h2>
                  <div className="modal-rating-price">
                    <div className="card-rating">
                      <Star size={18} className="star-icon" fill="currentColor" />
                      <span className="rating-value">{selectedDest.rating}</span>
                      <span className="rating-count">({selectedDest.reviews} reviews)</span>
                    </div>
                    <div className="card-price large">
                      <span className="price-value">{selectedDest.price}</span>
                    </div>
                  </div>
                </div>
                
                <p className="modal-description">
                  Get ready to explore {selectedDest.title}! Start by organizing your custom AI-driven itinerary, or secure your luxury reservations now.
                </p>
                
                <div className="modal-actions">
                  <button className="btn-primary w-full" onClick={() => navigateToBooking(selectedDest.location)}>
                    Book Now <ChevronRight size={18} />
                  </button>
                  <button className="btn-secondary w-full" onClick={() => navigateToPlanner(selectedDest.location)}>
                    Make a Plan
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};

export default Hero;
