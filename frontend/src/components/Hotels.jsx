import React, { useState, useContext } from 'react';
import { useNavigate } from 'react-router-dom';
import { Star, MapPin, Building, ArrowRight, Search, X, ChevronRight, Globe, Database, Loader2 } from 'lucide-react';
import { CurrencyContext } from '../context/CurrencyContext';
import { searchHotelsWithFallback } from '../services/api';
import './Hotels.css';

const luxuryHotels = [
  {
    id: 'rambagh-palace',
    name: 'Rambagh Palace',
    location: 'Jaipur, Rajasthan',
    image: '/images/hotels/rambagh-palace_1.jpg',
    photos: [
      '/images/hotels/rambagh-palace_1.jpg',
      '/images/hotels/rambagh-palace_2.jpg',
      '/images/hotels/rambagh-palace_3.jpg',
      '/images/hotels/rambagh-palace_4.jpg'
    ],
    rating: 5.0,
    reviews: 1450,
    price: '₹35,000',
    perks: ['Royal Butler Service', 'Heritage Architecture', 'Peacock Gardens']
  },
  {
    id: 'oberoi-rajvilas',
    name: 'The Oberoi Rajvilas',
    location: 'Jaipur, Rajasthan',
    image: '/images/hotels/oberoi-rajvilas_1.jpg',
    photos: [
      '/images/hotels/oberoi-rajvilas_1.jpg',
      '/images/hotels/oberoi-rajvilas_2.jpg',
      '/images/hotels/oberoi-rajvilas_3.jpg',
      '/images/hotels/oberoi-rajvilas_4.jpg'
    ],
    rating: 4.9,
    reviews: 1120,
    price: '₹32,000',
    perks: ['Luxury Tents', 'Private Pool Villas', 'Ayurvedic Spa']
  },
  {
    id: 'taj-mahal-palace',
    name: 'The Taj Mahal Palace',
    location: 'Mumbai, Maharashtra',
    image: '/images/hotels/taj-mahal-palace_1.jpg',
    photos: [
      '/images/hotels/taj-mahal-palace_1.jpg',
      '/images/hotels/taj-mahal-palace_2.jpg',
      '/images/hotels/taj-mahal-palace_3.jpg',
      '/images/hotels/taj-mahal-palace_4.jpg'
    ],
    rating: 4.9,
    reviews: 4500,
    price: '₹22,000',
    perks: ['Gateway of India View', 'Heritage Wing', 'Jiva Spa']
  },
  {
    id: 'taj-lake-palace',
    name: 'Taj Lake Palace',
    location: 'Udaipur, Rajasthan',
    image: '/images/hotels/taj-lake-palace_1.jpg',
    photos: [
      '/images/hotels/taj-lake-palace_1.jpg',
      '/images/hotels/taj-lake-palace_2.jpg',
      '/images/hotels/taj-lake-palace_3.jpg',
      '/images/hotels/taj-lake-palace_4.jpg'
    ],
    rating: 5.0,
    reviews: 2100,
    price: '₹45,000',
    perks: ['Island Palace', 'Boat Transfers', 'Royal Dining']
  },
  {
    id: 'leela-palace-udaipur',
    name: 'The Leela Palace Udaipur',
    location: 'Udaipur, Rajasthan',
    image: '/images/hotels/leela-palace-udaipur_1.jpg',
    photos: [
      '/images/hotels/leela-palace-udaipur_1.jpg',
      '/images/hotels/leela-palace-udaipur_2.jpg',
      '/images/hotels/leela-palace-udaipur_3.jpg',
      '/images/hotels/leela-palace-udaipur_4.jpg'
    ],
    rating: 4.9,
    reviews: 1250,
    price: '₹38,000',
    perks: ['Lake Pichola Views', 'Espa Spa', 'Traditional Boat Cruises']
  },
  {
    id: 'leela-goa',
    name: 'The Leela Goa',
    location: 'Goa, India',
    image: '/images/hotels/leela-goa_1.jpg',
    photos: [
      '/images/hotels/leela-goa_1.jpg',
      '/images/hotels/leela-goa_2.jpg',
      '/images/hotels/leela-goa_3.jpg',
      '/images/hotels/leela-goa_4.jpg'
    ],
    rating: 4.8,
    reviews: 1850,
    price: '₹20,000',
    perks: ['Private Beach', 'Lagoon Views', 'Golf Course']
  },
  {
    id: 'taj-exotica-goa',
    name: 'Taj Exotica Resort & Spa',
    location: 'Goa, India',
    image: '/images/hotels/taj-exotica-goa_1.jpg',
    photos: [
      '/images/hotels/taj-exotica-goa_1.jpg',
      '/images/hotels/taj-exotica-goa_2.jpg',
      '/images/hotels/taj-exotica-goa_3.jpg',
      '/images/hotels/taj-exotica-goa_4.jpg'
    ],
    rating: 4.9,
    reviews: 1980,
    price: '₹22,000',
    perks: ['Mediterranean Style', 'Benaulim Beach Front', 'Taj Jiva Spa']
  },
  {
    id: 'itc-grand-chola',
    name: 'ITC Grand Chola',
    location: 'Chennai, Tamil Nadu',
    image: '/images/hotels/itc-grand-chola_1.jpg',
    photos: [
      '/images/hotels/itc-grand-chola_1.jpg',
      '/images/hotels/itc-grand-chola_2.jpg',
      '/images/hotels/itc-grand-chola_3.jpg',
      '/images/hotels/itc-grand-chola_4.jpg'
    ],
    rating: 4.8,
    reviews: 2800,
    price: '₹14,000',
    perks: ['Chola Architecture', 'Kaya Kalp Spa', '10 Dining Options']
  },
  {
    id: 'oberoi-amarvilas',
    name: 'The Oberoi Amarvilas',
    location: 'Agra, Uttar Pradesh',
    image: '/images/hotels/oberoi-amarvilas_1.jpg',
    photos: [
      '/images/hotels/oberoi-amarvilas_1.jpg',
      '/images/hotels/oberoi-amarvilas_2.jpg',
      '/images/hotels/oberoi-amarvilas_3.jpg',
      '/images/hotels/oberoi-amarvilas_4.jpg'
    ],
    rating: 5.0,
    reviews: 1890,
    price: '₹36,000',
    perks: ['Taj Mahal View from Rooms', 'Royal Mughal Gardens', '24-hour Butler Service']
  },
  {
    id: 'leela-palace-delhi',
    name: 'The Leela Palace New Delhi',
    location: 'Delhi, Delhi NCR',
    image: '/images/hotels/leela-palace-delhi_1.jpg',
    photos: [
      '/images/hotels/leela-palace-delhi_1.jpg',
      '/images/hotels/leela-palace-delhi_2.jpg',
      '/images/hotels/leela-palace-delhi_3.jpg',
      '/images/hotels/leela-palace-delhi_4.jpg'
    ],
    rating: 4.9,
    reviews: 2150,
    price: '₹24,000',
    perks: ['Diplomatic Enclave', 'Rooftop Infinity Pool', 'Royal Spa']
  },
  {
    id: 'oberoi-grand-kolkata',
    name: 'The Oberoi Grand',
    location: 'Kolkata, West Bengal',
    image: '/images/hotels/oberoi-grand-kolkata_1.jpg',
    photos: [
      '/images/hotels/oberoi-grand-kolkata_1.jpg',
      '/images/hotels/oberoi-grand-kolkata_2.jpg',
      '/images/hotels/oberoi-grand-kolkata_3.jpg',
      '/images/hotels/oberoi-grand-kolkata_4.jpg'
    ],
    rating: 4.8,
    reviews: 1720,
    price: '₹12,000',
    perks: ['Colonial Architecture', 'Quadrangular Courtyard Pool', 'Thai Spa']
  },
  {
    id: 'leela-palace-bangalore',
    name: 'The Leela Palace Bengaluru',
    location: 'Bangalore, Karnataka',
    image: '/images/hotels/leela-palace-bangalore_1.jpg',
    photos: [
      '/images/hotels/leela-palace-bangalore_1.jpg',
      '/images/hotels/leela-palace-bangalore_2.jpg',
      '/images/hotels/leela-palace-bangalore_3.jpg',
      '/images/hotels/leela-palace-bangalore_4.jpg'
    ],
    rating: 4.9,
    reviews: 2450,
    price: '₹18,000',
    perks: ['Vijayanagara Palace Style', 'Lush Gardens', 'Award-Winning Dining']
  },
  {
    id: 'wildflower-hall-shimla',
    name: 'Wildflower Hall, An Oberoi Resort',
    location: 'Shimla, Himachal Pradesh',
    image: '/images/hotels/wildflower-hall-shimla_1.jpg',
    photos: [
      '/images/hotels/wildflower-hall-shimla_1.jpg',
      '/images/hotels/wildflower-hall-shimla_2.jpg',
      '/images/hotels/wildflower-hall-shimla_3.jpg',
      '/images/hotels/wildflower-hall-shimla_4.jpg'
    ],
    rating: 5.0,
    reviews: 980,
    price: '₹28,000',
    perks: ['Outdoor Heated Whirlpool', 'Himalayan Views', 'Forest Treks']
  },
  {
    id: 'span-resort-manali',
    name: 'Span Resort & Spa',
    location: 'Manali, Himachal Pradesh',
    image: '/images/hotels/span-resort-manali_1.jpg',
    photos: [
      '/images/hotels/span-resort-manali_1.jpg',
      '/images/hotels/span-resort-manali_2.jpg',
      '/images/hotels/span-resort-manali_3.jpg',
      '/images/hotels/span-resort-manali_4.jpg'
    ],
    rating: 4.8,
    reviews: 870,
    price: '₹15,000',
    perks: ['Beas River Frontage', 'Luxury Cottages', 'Himalayan Spa']
  },
  {
    id: 'khyber-resort-gulmarg',
    name: 'The Khyber Himalayan Resort & Spa',
    location: 'Srinagar, Jammu & Kashmir',
    image: '/images/hotels/khyber-resort-gulmarg_1.jpg',
    photos: [
      '/images/hotels/khyber-resort-gulmarg_1.jpg',
      '/images/hotels/khyber-resort-gulmarg_2.jpg',
      '/images/hotels/khyber-resort-gulmarg_3.jpg',
      '/images/hotels/khyber-resort-gulmarg_4.jpg'
    ],
    rating: 4.9,
    reviews: 1340,
    price: '₹26,000',
    perks: ['Gulmarg Gondola View', 'Heated Indoor Pool', 'Ski Resort access']
  },
  {
    id: 'ananda-himalayas-rishikesh',
    name: 'Ananda in the Himalayas',
    location: 'Rishikesh, Uttarakhand',
    image: '/images/hotels/ananda-himalayas-rishikesh_1.jpg',
    photos: [
      '/images/hotels/ananda-himalayas-rishikesh_1.jpg',
      '/images/hotels/ananda-himalayas-rishikesh_2.jpg',
      '/images/hotels/ananda-himalayas-rishikesh_3.jpg',
      '/images/hotels/ananda-himalayas-rishikesh_4.jpg'
    ],
    rating: 4.9,
    reviews: 950,
    price: '₹42,000',
    perks: ['Viceregal Palace Wellness Resort', 'Yoga & Ayurveda Retreats', 'Himalayan Ridge view']
  },
  {
    id: 'kumarakom-lake-resort-kerala',
    name: 'Kumarakom Lake Resort',
    location: 'Kerala, India',
    image: '/images/hotels/kumarakom-lake-resort-kerala_1.jpg',
    photos: [
      '/images/hotels/kumarakom-lake-resort-kerala_1.jpg',
      '/images/hotels/kumarakom-lake-resort-kerala_2.jpg',
      '/images/hotels/kumarakom-lake-resort-kerala_3.jpg',
      '/images/hotels/kumarakom-lake-resort-kerala_4.jpg'
    ],
    rating: 4.9,
    reviews: 1420,
    price: '₹22,000',
    perks: ['Heritage Villas', 'Meandering Pool access', 'Houseboat Cruises']
  },
  {
    id: 'taj-exotica-havelock-andaman',
    name: 'Taj Exotica Resort & Spa, Havelock',
    location: 'Andaman, India',
    image: '/images/hotels/taj-exotica-havelock-andaman_1.jpg',
    photos: [
      '/images/hotels/taj-exotica-havelock-andaman_1.jpg',
      '/images/hotels/taj-exotica-havelock-andaman_2.jpg',
      '/images/hotels/taj-exotica-havelock-andaman_3.jpg',
      '/images/hotels/taj-exotica-havelock-andaman_4.jpg'
    ],
    rating: 4.9,
    reviews: 740,
    price: '₹36,000',
    perks: ['Radhanagar Beach access', 'Luxury Villas', 'Rainforest setting']
  }
];

const FALLBACK_HOTEL_IMAGES = [
  'https://images.unsplash.com/photo-1566073771259-6a8506099945?q=80&w=1000&auto=format&fit=crop',
  'https://images.unsplash.com/photo-1582719508461-905c673771fd?q=80&w=1000&auto=format&fit=crop',
  'https://images.unsplash.com/photo-1520250497591-112f2f40a3f4?q=80&w=1000&auto=format&fit=crop',
  'https://images.unsplash.com/photo-1571896349842-33c89424de2d?q=80&w=1000&auto=format&fit=crop',
  'https://images.unsplash.com/photo-1590490360182-c33d57733427?q=80&w=1000&auto=format&fit=crop',
  'https://images.unsplash.com/photo-1618221118493-9cfa1a1c00da?q=80&w=1000&auto=format&fit=crop',
  'https://images.unsplash.com/photo-1584622650111-993a426fbf0a?q=80&w=1000&auto=format&fit=crop',
  'https://images.unsplash.com/photo-1544148103-0773bf10d330?q=80&w=1000&auto=format&fit=crop'
];

const Hotels = () => {
  const { formatPrice } = useContext(CurrencyContext);
  const navigate = useNavigate();
  const [searchQuery, setSearchQuery] = useState('');
  const [displayedHotels, setDisplayedHotels] = useState(luxuryHotels);
  const [dataSource, setDataSource] = useState('INTERNAL_DB'); // 'THIRD_PARTY_API' or 'INTERNAL_DB'
  const [isSearching, setIsSearching] = useState(false);
  const [showModal, setShowModal] = useState(false);
  const [selectedHotel, setSelectedHotel] = useState(null);
  const [mainPhotoIndex, setMainPhotoIndex] = useState(0);

  const parsePrice = (priceStr) => {
    if (typeof priceStr === 'number') return priceStr;
    if (!priceStr) return 0;
    return parseInt(priceStr.replace(/[^\d]/g, ''), 10);
  };

  const handleSearch = async () => {
    if (!searchQuery.trim()) {
      setDisplayedHotels(luxuryHotels);
      setDataSource('INTERNAL_DB');
      return;
    }

    setIsSearching(true);

    // Step 1: Try searching via Third-Party OYO API
    const apiResult = await searchHotelsWithFallback(searchQuery);

    if (apiResult.source === 'THIRD_PARTY_API' && apiResult.hotels && apiResult.hotels.length > 0) {
      setDisplayedHotels(apiResult.hotels);
      setDataSource('THIRD_PARTY_API');
      setIsSearching(false);
      return;
    }

    // Step 2: Fallback to Internal DB / Curated List
    setDataSource('INTERNAL_DB');
    const query = searchQuery.toLowerCase();
    const filtered = luxuryHotels.filter(h => 
      h.name.toLowerCase().includes(query) || h.location.toLowerCase().includes(query)
    );

    if (filtered.length > 0) {
      setDisplayedHotels(filtered);
    } else {
      // Dynamically create a hotel if none found in our curated list using high-quality Unsplash image subsets
      const formattedName = searchQuery.charAt(0).toUpperCase() + searchQuery.slice(1);
      const newHotel = {
        id: `dynamic-${Date.now()}`,
        name: `The Grand ${formattedName} Resort`,
        location: `${formattedName}, India`,
        image: FALLBACK_HOTEL_IMAGES[0],
        photos: [
          FALLBACK_HOTEL_IMAGES[0],
          FALLBACK_HOTEL_IMAGES[4],
          FALLBACK_HOTEL_IMAGES[6],
          FALLBACK_HOTEL_IMAGES[7]
        ],
        rating: (Math.random() * (5.0 - 4.5) + 4.5).toFixed(1),
        reviews: Math.floor(Math.random() * 900) + 150,
        price: `₹${Math.floor(Math.random() * 20) + 15},000`,
        perks: ['Executive Suites', 'Infinity Pool', '24/7 Concierge']
      };
      setDisplayedHotels([newHotel]);
    }
    setIsSearching(false);
  };

  const handleCardClick = (hotel) => {
    setSelectedHotel(hotel);
    setMainPhotoIndex(0);
    setShowModal(true);
    document.body.style.overflow = 'hidden';
  };

  const closeModal = () => {
    setShowModal(false);
    setSelectedHotel(null);
    document.body.style.overflow = 'auto';
  };

  const handleBook = (hotelId) => {
    // Navigate to bookings page, optionally passing the hotel id
    navigate('/bookings?type=hotel&id=' + hotelId);
  };

  return (
    <section className="hotels-section">
      <div className="hotels-header text-center animate-fade-in">
        <Building className="header-icon text-gradient" size={40} />
        <h2 className="premium-title">Exclusive <span className="text-gradient">Resorts</span></h2>
        <p className="premium-subtitle">Partnering with the world's most prestigious properties.</p>
        
        <div className="hotel-search-container" style={{ maxWidth: '600px', margin: '2rem auto 0', display: 'flex', gap: '12px' }}>
          <input 
            type="text" 
            placeholder="Search for a city or hotel name..." 
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            onKeyDown={(e) => e.key === 'Enter' && handleSearch()}
            style={{ 
              flex: 1, 
              padding: '14px 24px', 
              borderRadius: '30px', 
              border: '1px solid rgba(255,255,255,0.1)', 
              background: 'rgba(15, 23, 42, 0.6)', 
              color: 'white',
              fontSize: '1rem',
              backdropFilter: 'blur(10px)'
            }}
          />
          <button 
            onClick={handleSearch}
            className="btn-primary"
            disabled={isSearching}
            style={{ borderRadius: '30px', padding: '14px 28px' }}
          >
            {isSearching ? <Loader2 size={18} className="animate-spin" /> : <Search size={18} />} 
            {isSearching ? 'Searching...' : 'Search'}
          </button>
        </div>

        {/* Data Source Status Banner */}
        <div style={{ maxWidth: '600px', margin: '1.2rem auto 0', textAlign: 'center' }}>
          {dataSource === 'THIRD_PARTY_API' ? (
            <span style={{ 
              display: 'inline-flex', 
              alignItems: 'center', 
              gap: '8px', 
              padding: '6px 16px', 
              borderRadius: '20px', 
              background: 'rgba(37, 99, 235, 0.15)', 
              border: '1px solid rgba(37, 99, 235, 0.4)', 
              color: '#60a5fa', 
              fontSize: '0.85rem', 
              fontWeight: '600' 
            }}>
              <Globe size={14} /> Data Source: Third-Party API (OYO Rooms)
            </span>
          ) : (
            <span style={{ 
              display: 'inline-flex', 
              alignItems: 'center', 
              gap: '8px', 
              padding: '6px 16px', 
              borderRadius: '20px', 
              background: 'rgba(16, 185, 129, 0.15)', 
              border: '1px solid rgba(16, 185, 129, 0.4)', 
              color: '#34d399', 
              fontSize: '0.85rem', 
              fontWeight: '600' 
            }}>
              <Database size={14} /> Data Source: TripWiser Internal Database
            </span>
          )}
        </div>
      </div>

      <div className="hotels-grid" style={{ marginTop: '3rem' }}>
        {displayedHotels.map((hotel, index) => (
          <div 
            key={hotel.id} 
            className={`hotel-card glass-panel animate-fade-in animate-delay-${Math.min(index + 1, 5)}`}
            onClick={() => handleCardClick(hotel)}
            style={{ cursor: 'pointer' }}
          >
            <div className="hotel-image-container">
              <img src={hotel.image} alt={hotel.name} className="hotel-image" />
              <div className="hotel-price-badge">
                <span className="price">{formatPrice(parsePrice(hotel.price))}</span>
                <span className="per-night">/night</span>
              </div>
              <div className="card-hover-overlay">
                <span>View Gallery & Details</span>
              </div>
            </div>
            
            <div className="hotel-content">
              <div className="hotel-location">
                <MapPin size={14} className="location-icon" />
                <span>{hotel.location}</span>
              </div>
              
              <h3 className="hotel-name">{hotel.name}</h3>
              
              <div className="hotel-rating">
                <Star size={16} className="star-icon" fill="currentColor" />
                <span>{hotel.rating}</span>
                <span className="review-count">({hotel.reviews} reviews)</span>
              </div>

              <div className="hotel-perks">
                {hotel.perks.map((perk, i) => (
                  <span key={i} className="perk-badge">{perk}</span>
                ))}
              </div>
              
              <button 
                className="btn-primary w-full mt-4"
                onClick={(e) => {
                  e.stopPropagation();
                  handleBook(hotel.id);
                }}
              >
                Book Room <ArrowRight size={18} />
              </button>
            </div>
          </div>
        ))}
      </div>

      {/* Reusing Modal logic for Hotel Photo Gallery */}
      {showModal && selectedHotel && (
        <div className="location-modal-overlay" onClick={closeModal}>
          <div className="location-modal-content glass-panel" onClick={(e) => e.stopPropagation()}>
            <button className="modal-close" onClick={closeModal}><X size={24} /></button>
            
            <div className="modal-layout">
              <div className="modal-gallery">
                <div className="main-photo-container">
                  <img 
                    src={selectedHotel.photos[mainPhotoIndex]} 
                    alt={selectedHotel.name} 
                    className="main-photo animate-fade-in"
                    key={mainPhotoIndex} 
                  />
                </div>
                <div className="thumbnail-list">
                  {selectedHotel.photos.map((photo, idx) => (
                    <div 
                      key={idx} 
                      className={`thumbnail ${idx === mainPhotoIndex ? 'active' : ''}`}
                      onClick={() => setMainPhotoIndex(idx)}
                    >
                      <img src={photo} alt={`${selectedHotel.name} interior ${idx + 1}`} />
                    </div>
                  ))}
                </div>
              </div>
              
              <div className="modal-details">
                <div className="modal-header-info">
                  <div className="card-location">
                    <MapPin size={16} className="location-icon" />
                    <span>{selectedHotel.location}</span>
                  </div>
                  <h2>{selectedHotel.name}</h2>
                  <div className="modal-rating-price">
                    <div className="card-rating">
                      <Star size={18} className="star-icon" fill="currentColor" />
                      <span className="rating-value">{selectedHotel.rating}</span>
                      <span className="rating-count">({selectedHotel.reviews} reviews)</span>
                    </div>
                    <div className="card-price large">
                      <span className="price-value">{formatPrice(parsePrice(selectedHotel.price))}</span>
                      <span className="price-label">/night</span>
                    </div>
                  </div>
                </div>

                <div className="hotel-perks" style={{ marginBottom: '1.5rem', flexWrap: 'wrap' }}>
                  {selectedHotel.perks.map((perk, i) => (
                    <span key={i} className="perk-badge" style={{ fontSize: '0.9rem', padding: '6px 12px' }}>{perk}</span>
                  ))}
                </div>
                
                <p className="modal-description">
                  Experience world-class luxury at {selectedHotel.name}. Enjoy premium amenities, exquisite dining, and unparalleled service designed to make your stay truly unforgettable.
                </p>
                
                <div className="modal-actions">
                  <button className="btn-primary w-full" onClick={() => handleBook(selectedHotel.id)}>
                    Book this Hotel <ChevronRight size={18} />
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

export default Hotels;
