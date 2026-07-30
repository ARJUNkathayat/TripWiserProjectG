import React, { useState, useEffect, useContext } from 'react';
import {
  UtensilsCrossed, MapPin, Star, Search, X, Clock,
  DollarSign, Filter, Loader2, ChevronRight
} from 'lucide-react';
import { fetchRestaurants } from '../services/api';
import { CurrencyContext } from '../context/CurrencyContext';
import './Restaurants.css';

const CITIES = ['All Cities', 'Delhi', 'Mumbai', 'Goa', 'Jaipur', 'Bangalore', 'Kerala', 'Kolkata', 'Hyderabad', 'Amritsar', 'Udaipur', 'Varanasi'];

const Restaurants = () => {
  const { formatPrice } = useContext(CurrencyContext);
  const [restaurants, setRestaurants] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectedCity, setSelectedCity] = useState('All Cities');
  const [searchQuery, setSearchQuery] = useState('');
  const [vegFilter, setVegFilter] = useState(null); // null = all, true = veg, false = non-veg
  const [selectedRestaurant, setSelectedRestaurant] = useState(null);
  const [mainPhotoIndex, setMainPhotoIndex] = useState(0);

  useEffect(() => {
    loadRestaurants();
  }, [selectedCity]);

  const loadRestaurants = async () => {
    setLoading(true);
    const city = selectedCity === 'All Cities' ? '' : selectedCity;
    const data = await fetchRestaurants(city);
    setRestaurants(data);
    setLoading(false);
  };

  const filteredRestaurants = restaurants.filter(r => {
    const matchesSearch = r.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      r.cuisine.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesVeg = vegFilter === null ? true : r.isVeg === vegFilter;
    return matchesSearch && matchesVeg;
  });

  const openModal = (restaurant) => {
    setSelectedRestaurant(restaurant);
    setMainPhotoIndex(0);
    document.body.style.overflow = 'hidden';
  };

  const closeModal = () => {
    setSelectedRestaurant(null);
    document.body.style.overflow = 'auto';
  };

  return (
    <section className="restaurants-section">
      {/* Header */}
      <div className="rest-header animate-fade-in">
        <UtensilsCrossed size={40} className="text-gradient" />
        <h2 className="premium-title">Discover <span className="text-gradient">Restaurants</span></h2>
        <p className="premium-subtitle">Curated dining experiences across India's top cities</p>
      </div>

      {/* Filters */}
      <div className="rest-filters animate-fade-in animate-delay-1">
        {/* City Pills */}
        <div className="city-pills">
          {CITIES.map(city => (
            <button
              key={city}
              className={`city-pill ${selectedCity === city ? 'active' : ''}`}
              onClick={() => setSelectedCity(city)}
            >
              {city}
            </button>
          ))}
        </div>

        {/* Search + Filters Row */}
        <div className="filter-row">
          <div className="rest-search glass-panel">
            <Search size={18} />
            <input
              type="text"
              placeholder="Search restaurants or cuisine..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
            {searchQuery && (
              <button className="clear-search" onClick={() => setSearchQuery('')}>
                <X size={16} />
              </button>
            )}
          </div>

          <div className="veg-filter">
            <button
              className={`veg-btn ${vegFilter === null ? 'active' : ''}`}
              onClick={() => setVegFilter(null)}
            >
              All
            </button>
            <button
              className={`veg-btn veg ${vegFilter === true ? 'active' : ''}`}
              onClick={() => setVegFilter(true)}
            >
              🟢 Veg
            </button>
            <button
              className={`veg-btn non-veg ${vegFilter === false ? 'active' : ''}`}
              onClick={() => setVegFilter(false)}
            >
              🔴 Non-Veg
            </button>
          </div>
        </div>
      </div>

      {/* Restaurant Grid */}
      {loading ? (
        <div className="rest-loading">
          <Loader2 size={40} className="spin" />
          <p>Loading restaurants...</p>
        </div>
      ) : (
        <>
          <p className="rest-count">{filteredRestaurants.length} restaurant{filteredRestaurants.length !== 1 ? 's' : ''} found</p>
          <div className="rest-grid">
            {filteredRestaurants.map((rest, index) => (
              <div
                key={rest.id}
                className={`rest-card glass-panel animate-fade-in animate-delay-${Math.min(index % 3 + 1, 3)}`}
                onClick={() => openModal(rest)}
              >
                <div className="rest-card-image">
                  <img src={rest.imageUrl} alt={rest.name} loading="lazy" />
                  <div className="rest-card-badge">
                    <Star size={12} fill="currentColor" /> {rest.rating}
                  </div>
                  {rest.isVeg && <div className="rest-veg-badge">Pure Veg</div>}
                  <div className="rest-card-hover">
                    <span>View Details <ChevronRight size={16} /></span>
                  </div>
                </div>
                <div className="rest-card-body">
                  <h3 className="rest-card-name">{rest.name}</h3>
                  <div className="rest-card-meta">
                    <span className="rest-cuisine-tag">{rest.cuisine}</span>
                    <span className="rest-city-tag"><MapPin size={12} /> {rest.city}</span>
                  </div>
                  <div className="rest-card-footer">
                    <span className="rest-price">
                      {formatPrice(rest.priceForTwo)} for two
                    </span>
                    <span className="rest-reviews">
                      {rest.reviewCount?.toLocaleString()} reviews
                    </span>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {filteredRestaurants.length === 0 && (
            <div className="rest-empty">
              <UtensilsCrossed size={48} />
              <h3>No restaurants found</h3>
              <p>Try a different city or search term</p>
            </div>
          )}
        </>
      )}

      {/* Restaurant Detail Modal */}
      {selectedRestaurant && (
        <div className="rest-modal-overlay" onClick={closeModal}>
          <div className="rest-modal glass-panel" onClick={e => e.stopPropagation()}>
            <button className="modal-close" onClick={closeModal}>
              <X size={24} />
            </button>

            <div className="rest-modal-layout">
              {/* Gallery */}
              <div className="rest-modal-gallery">
                <div className="rest-main-photo">
                  <img
                    src={(selectedRestaurant.photos && selectedRestaurant.photos[mainPhotoIndex]) || selectedRestaurant.imageUrl}
                    alt={selectedRestaurant.name}
                    key={mainPhotoIndex}
                    className="animate-fade-in"
                  />
                </div>
                {selectedRestaurant.photos && selectedRestaurant.photos.length > 1 && (
                  <div className="rest-thumbnails">
                    {selectedRestaurant.photos.map((photo, idx) => (
                      <div
                        key={idx}
                        className={`rest-thumb ${idx === mainPhotoIndex ? 'active' : ''}`}
                        onClick={() => setMainPhotoIndex(idx)}
                      >
                        <img src={photo} alt={`${selectedRestaurant.name} ${idx + 1}`} />
                      </div>
                    ))}
                  </div>
                )}
              </div>

              {/* Details */}
              <div className="rest-modal-details">
                <div className="rest-modal-header">
                  {selectedRestaurant.isVeg && <span className="modal-veg-tag">🟢 Pure Vegetarian</span>}
                  <h2>{selectedRestaurant.name}</h2>
                  <div className="rest-modal-rating">
                    <Star size={18} fill="currentColor" className="star-icon" />
                    <span className="rating-val">{selectedRestaurant.rating}</span>
                    <span className="rating-count">({selectedRestaurant.reviewCount?.toLocaleString()} reviews)</span>
                  </div>
                </div>

                <div className="rest-modal-info">
                  <div className="info-item">
                    <MapPin size={16} />
                    <span>{selectedRestaurant.address}, {selectedRestaurant.city}</span>
                  </div>
                  <div className="info-item">
                    <Clock size={16} />
                    <span>{selectedRestaurant.openingHours}</span>
                  </div>
                  <div className="info-item">
                    <DollarSign size={16} />
                    <span>{formatPrice(selectedRestaurant.priceForTwo)} for two</span>
                  </div>
                  <div className="info-item">
                    <UtensilsCrossed size={16} />
                    <span>{selectedRestaurant.cuisine}</span>
                  </div>
                </div>

                <p className="rest-modal-desc">{selectedRestaurant.description}</p>

                {selectedRestaurant.popularDishes && selectedRestaurant.popularDishes.length > 0 && (
                  <div className="popular-dishes">
                    <h4>Popular Dishes</h4>
                    <div className="dish-tags">
                      {selectedRestaurant.popularDishes.map((dish, i) => (
                        <span key={i} className="dish-tag">{dish}</span>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};

export default Restaurants;
