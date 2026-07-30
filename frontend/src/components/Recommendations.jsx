import React, { useState, useEffect, useContext } from 'react';
import { Star, MapPin, Loader2, X, ChevronRight } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { fetchRecommendations } from '../services/api';
import { CurrencyContext } from '../context/CurrencyContext';
import './Recommendations.css';

// Expanded map of backend strings to premium visual data
export const DESTINATION_VISUALS = {
  'Goa': { 
    image: 'https://images.unsplash.com/photo-1512343879784-a960bf40e7f2?q=80&w=1000&auto=format&fit=crop', 
    photos: [
      'https://images.unsplash.com/photo-1512343879784-a960bf40e7f2?q=80&w=1000&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1596895111956-bf57bce19b5e?q=80&w=1000&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1625505826533-5c80aca7d157?q=80&w=1000&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1595815771614-ade9d652a65d?q=80&w=1000&auto=format&fit=crop'
    ],
    rating: 4.8, reviews: 420, price: '₹25,000', title: 'Sunny Goa Beach Retreat' 
  },
  'Kerala': { 
    image: 'https://images.unsplash.com/photo-1602216056096-3b40cc0c9944?q=80&w=1000&auto=format&fit=crop', 
    photos: [
      'https://images.unsplash.com/photo-1602216056096-3b40cc0c9944?q=80&w=1000&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1593693397690-362cb9666fc2?q=80&w=1000&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1603262110263-fb0112e7cc33?q=80&w=1000&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1583855282680-60b37f401f8f?q=80&w=1000&auto=format&fit=crop'
    ],
    rating: 4.9, reviews: 650, price: '₹30,000', title: 'Alleppey Backwaters & Munnar' 
  },
  'Manali': { 
    image: 'https://images.unsplash.com/photo-1626621341517-bbf3d9990a23?q=80&w=1000&auto=format&fit=crop', 
    photos: [
      'https://images.unsplash.com/photo-1626621341517-bbf3d9990a23?q=80&w=1000&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1605649487212-4d4ce3ce868e?q=80&w=1000&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1593181629936-11c602b70042?q=80&w=1000&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1605649487212-4d4ce3ce868e?q=80&w=1000&auto=format&fit=crop'
    ],
    rating: 4.7, reviews: 312, price: '₹20,000', title: 'Himalayan Manali Adventure' 
  },
  'Shimla': { 
    image: 'https://images.unsplash.com/photo-1597074866923-dc0589150358?q=80&w=1000&auto=format&fit=crop', 
    photos: [
      'https://images.unsplash.com/photo-1597074866923-dc0589150358?q=80&w=1000&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1563861826100-9cb868fd14e6?q=80&w=1000&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1626544827763-d516dce335e2?q=80&w=1000&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1627885061406-03f4ee2d4e73?q=80&w=1000&auto=format&fit=crop'
    ],
    rating: 4.6, reviews: 240, price: '₹15,000', title: 'Snowy Ridge of Shimla' 
  },
  'Delhi': { 
    image: 'https://images.unsplash.com/photo-1587474260584-136574528ed5?q=80&w=1000&auto=format&fit=crop', 
    photos: [
      'https://images.unsplash.com/photo-1587474260584-136574528ed5?q=80&w=1000&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1584852924151-5b71946db3cf?q=80&w=1000&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1585084335487-f653d0d82998?q=80&w=1000&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1555519889-72f107f91eb8?q=80&w=1000&auto=format&fit=crop'
    ],
    rating: 4.5, reviews: 560, price: '₹12,000', title: 'Historical Capitals of Delhi' 
  },
  'Mumbai': { 
    image: 'https://images.unsplash.com/photo-1522543884841-f7035ab2912f?q=80&w=1000&auto=format&fit=crop', 
    photos: [
      'https://images.unsplash.com/photo-1522543884841-f7035ab2912f?q=80&w=1000&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1570168007204-dfb528c6678f?q=80&w=1000&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1566552881560-0be862a7c445?q=80&w=1000&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1564507592224-2c09199d758f?q=80&w=1000&auto=format&fit=crop'
    ],
    rating: 4.6, reviews: 490, price: '₹22,000', title: 'Gateway of India & Marine Drive' 
  },
  'Andaman': { 
    image: 'https://images.unsplash.com/photo-1589308078059-be1415eab4c3?q=80&w=1000&auto=format&fit=crop', 
    photos: [
      'https://images.unsplash.com/photo-1589308078059-be1415eab4c3?q=80&w=1000&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1605649487212-4d4ce3ce868e?q=80&w=1000&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?q=80&w=1000&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1544735716-392fe2489ffa?q=80&w=1000&auto=format&fit=crop'
    ],
    rating: 4.9, reviews: 320, price: '₹55,000', title: 'Radhanagar Beach & Islands' 
  },
  'Pondicherry': { 
    image: 'https://images.unsplash.com/photo-1582510003544-4d00b7f74220?q=80&w=1000&auto=format&fit=crop', 
    photos: [
      'https://images.unsplash.com/photo-1582510003544-4d00b7f74220?q=80&w=1000&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1601999109332-542b18dbec57?q=80&w=1000&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1590001155093-a3c66ab0c3ff?q=80&w=1000&auto=format&fit=crop'
    ],
    rating: 4.7, reviews: 180, price: '₹18,000', title: 'French Quarters & Promenade' 
  },
  'Darjeeling': { 
    image: 'https://images.unsplash.com/photo-1544735716-392fe2489ffa?q=80&w=1000&auto=format&fit=crop', 
    photos: [
      'https://images.unsplash.com/photo-1544735716-392fe2489ffa?q=80&w=1000&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?q=80&w=1000&auto=format&fit=crop'
    ],
    rating: 4.7, reviews: 290, price: '₹20,000', title: 'Lush Green Tea Gardens' 
  },
  'Leh': { 
    image: 'https://images.unsplash.com/photo-1596176530529-78163a4f7af2?q=80&w=1000&auto=format&fit=crop', 
    photos: [
      'https://images.unsplash.com/photo-1596176530529-78163a4f7af2?q=80&w=1000&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1614531341773-3bef8ca0d556?q=80&w=1000&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1581791538302-03537b9c97bf?q=80&w=1000&auto=format&fit=crop'
    ],
    rating: 4.9, reviews: 410, price: '₹45,000', title: 'Pangong Lake & Mountain Passes' 
  },
  'Bangalore': { 
    image: 'https://images.unsplash.com/photo-1605559424843-9e4c228bf1c2?q=80&w=1000&auto=format&fit=crop', 
    photos: [
      'https://images.unsplash.com/photo-1605559424843-9e4c228bf1c2?q=80&w=1000&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1596176530529-78163a4f7af2?q=80&w=1000&auto=format&fit=crop'
    ],
    rating: 4.5, reviews: 320, price: '₹15,000', title: 'Vidhana Soudha & Gardens' 
  },
  'Bengaluru': { 
    image: 'https://images.unsplash.com/photo-1605559424843-9e4c228bf1c2?q=80&w=1000&auto=format&fit=crop', 
    photos: [
      'https://images.unsplash.com/photo-1605559424843-9e4c228bf1c2?q=80&w=1000&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1596176530529-78163a4f7af2?q=80&w=1000&auto=format&fit=crop'
    ],
    rating: 4.5, reviews: 320, price: '₹15,000', title: 'Vidhana Soudha & Gardens' 
  },
  'Jaipur': { 
    image: 'https://images.unsplash.com/photo-1477587458883-47135fb7d043?q=80&w=1000&auto=format&fit=crop', 
    photos: [
      'https://images.unsplash.com/photo-1477587458883-47135fb7d043?q=80&w=1000&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1599661046289-e31897846e41?q=80&w=1000&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1603262110263-fb0112e7cc33?q=80&w=1000&auto=format&fit=crop'
    ],
    rating: 4.8, reviews: 540, price: '₹16,000', title: 'Hawa Mahal & Amber Fort Palace' 
  },
  'Kolkata': { 
    image: 'https://images.unsplash.com/photo-1558431382-27e303142255?q=80&w=1000&auto=format&fit=crop', 
    photos: [
      'https://images.unsplash.com/photo-1558431382-27e303142255?q=80&w=1000&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1602166540632-475dc2118359?q=80&w=1000&auto=format&fit=crop'
    ],
    rating: 4.6, reviews: 310, price: '₹14,000', title: 'Howrah Bridge & Victoria Memorial' 
  },
  'Udaipur': { 
    image: 'https://images.unsplash.com/photo-1585122114251-140b95eb07f0?q=80&w=1000&auto=format&fit=crop', 
    photos: [
      'https://images.unsplash.com/photo-1585122114251-140b95eb07f0?q=80&w=1000&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1607583441266-4992610f274a?q=80&w=1000&auto=format&fit=crop'
    ],
    rating: 4.9, reviews: 380, price: '₹32,000', title: 'Lake Pichola & City Palace' 
  },
  'Rishikesh': { 
    image: 'https://images.unsplash.com/photo-1605649487212-4d4ce3ce868e?q=80&w=1000&auto=format&fit=crop', 
    photos: [
      'https://images.unsplash.com/photo-1605649487212-4d4ce3ce868e?q=80&w=1000&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1598091176214-e59bd50280eb?q=80&w=1000&auto=format&fit=crop'
    ],
    rating: 4.8, reviews: 270, price: '₹10,000', title: 'Ganga Ghats & Laxman Jhula' 
  },
  'Mussoorie': { 
    image: 'https://images.unsplash.com/photo-1626544827763-d516dce335e2?q=80&w=1000&auto=format&fit=crop', 
    photos: [
      'https://images.unsplash.com/photo-1626544827763-d516dce335e2?q=80&w=1000&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1597074866923-dc0589150358?q=80&w=1000&auto=format&fit=crop'
    ],
    rating: 4.7, reviews: 190, price: '₹12,000', title: 'Queen of Hills & Kempty Falls' 
  },
  'Haridwar': { 
    image: 'https://images.unsplash.com/photo-1561361513-2d000a50f0db?q=80&w=1000&auto=format&fit=crop', 
    photos: [
      'https://images.unsplash.com/photo-1561361513-2d000a50f0db?q=80&w=1000&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1605649487212-4d4ce3ce868e?q=80&w=1000&auto=format&fit=crop'
    ],
    rating: 4.7, reviews: 320, price: '₹8,000', title: 'Har Ki Pauri & Holy Ganga Aarti' 
  },
  'Kashmir': { 
    image: 'https://images.unsplash.com/photo-1598091176214-e59bd50280eb?q=80&w=1000&auto=format&fit=crop', 
    photos: [
      'https://images.unsplash.com/photo-1598091176214-e59bd50280eb?q=80&w=1000&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1615966650071-855b15f29ad1?q=80&w=1000&auto=format&fit=crop'
    ],
    rating: 4.9, reviews: 850, price: '₹25,000', title: 'Paradise on Earth & Dal Lake' 
  },
  'Jammu': { 
    image: 'https://images.unsplash.com/photo-1514222134-b57cbb8ce073?q=80&w=1000&auto=format&fit=crop', 
    photos: [
      'https://images.unsplash.com/photo-1514222134-b57cbb8ce073?q=80&w=1000&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1598091176214-e59bd50280eb?q=80&w=1000&auto=format&fit=crop'
    ],
    rating: 4.6, reviews: 210, price: '₹10,000', title: 'City of Temples & Bahu Fort' 
  },
  'Agra': { 
    image: 'https://images.unsplash.com/photo-1564507592224-2c09199d758f?q=80&w=1000&auto=format&fit=crop', 
    photos: [
      'https://images.unsplash.com/photo-1564507592224-2c09199d758f?q=80&w=1000&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1548013146-72479768bada?q=80&w=1000&auto=format&fit=crop'
    ],
    rating: 4.9, reviews: 980, price: '₹12,000', title: 'Taj Mahal & Agra Fort' 
  },
  'Varanasi': { 
    image: 'https://images.unsplash.com/photo-1653392083932-d5e9e7d2ccd1?q=80&w=1000&auto=format&fit=crop', 
    photos: [
      'https://images.unsplash.com/photo-1653392083932-d5e9e7d2ccd1?q=80&w=1000&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1561361513-2d000a50f0db?q=80&w=1000&auto=format&fit=crop'
    ],
    rating: 4.8, reviews: 670, price: '₹10,000', title: 'Spiritual Ganga Aarti & Ghats' 
  },
  'Varnasi': { 
    image: 'https://images.unsplash.com/photo-1653392083932-d5e9e7d2ccd1?q=80&w=1000&auto=format&fit=crop', 
    photos: [
      'https://images.unsplash.com/photo-1653392083932-d5e9e7d2ccd1?q=80&w=1000&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1561361513-2d000a50f0db?q=80&w=1000&auto=format&fit=crop'
    ],
    rating: 4.8, reviews: 670, price: '₹10,000', title: 'Spiritual Ganga Aarti & Ghats' 
  },
  'Munnar': { 
    image: 'https://images.unsplash.com/photo-1593693411515-c202e974eb8f?q=80&w=1000&auto=format&fit=crop', 
    photos: [
      'https://images.unsplash.com/photo-1593693411515-c202e974eb8f?q=80&w=1000&auto=format&fit=crop'
    ],
    rating: 4.8, reviews: 350, price: '₹18,000', title: 'Munnar Tea Estates & Hills' 
  },
  'Amritsar': { 
    image: 'https://images.unsplash.com/photo-1514222134-b57cbb8ce073?q=80&w=1000&auto=format&fit=crop', 
    photos: [
      'https://images.unsplash.com/photo-1514222134-b57cbb8ce073?q=80&w=1000&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1588534510807-86dfb5ed5d7b?q=80&w=1000&auto=format&fit=crop'
    ],
    rating: 4.9, reviews: 810, price: '₹9,000', title: 'Golden Temple & Heritage Walk' 
  },
  'Srinagar': { 
    image: 'https://images.unsplash.com/photo-1598091176214-e59bd50280eb?q=80&w=1000&auto=format&fit=crop', 
    photos: [
      'https://images.unsplash.com/photo-1598091176214-e59bd50280eb?q=80&w=1000&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1615966650071-855b15f29ad1?q=80&w=1000&auto=format&fit=crop'
    ],
    rating: 4.8, reviews: 390, price: '₹28,000', title: 'Dal Lake Houseboat & Shikara' 
  },
  'Hampi': { 
    image: 'https://images.unsplash.com/photo-1600100397608-f010e42ec160?q=80&w=1000&auto=format&fit=crop', 
    photos: [
      'https://images.unsplash.com/photo-1600100397608-f010e42ec160?q=80&w=1000&auto=format&fit=crop'
    ],
    rating: 4.8, reviews: 240, price: '₹14,000', title: 'Stone Chariot & Vijayanagara Ruins' 
  },
  'Lonavala': { 
    image: 'https://images.unsplash.com/photo-1626583223726-b259a1bb244c?q=80&w=1000&auto=format&fit=crop', 
    photos: [
      'https://images.unsplash.com/photo-1626583223726-b259a1bb244c?q=80&w=1000&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1501785888041-af3ef285b470?q=80&w=1000&auto=format&fit=crop'
    ],
    rating: 4.6, reviews: 450, price: '₹8,000', title: 'Western Ghats Scenic Hills' 
  },
  'Local Weekend Getaway': { 
    image: 'https://images.unsplash.com/photo-1626583223726-b259a1bb244c?q=80&w=1000&auto=format&fit=crop', 
    photos: [
      'https://images.unsplash.com/photo-1626583223726-b259a1bb244c?q=80&w=1000&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1501785888041-af3ef285b470?q=80&w=1000&auto=format&fit=crop'
    ],
    rating: 4.5, reviews: 150, price: '₹8,000', title: 'Lonavala Weekend Getaway' 
  },
  'Luxury Jaipur Stay': { 
    image: 'https://images.unsplash.com/photo-1599661046289-e31897846e41?q=80&w=1000&auto=format&fit=crop', 
    photos: [
      'https://images.unsplash.com/photo-1599661046289-e31897846e41?q=80&w=1000&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1542314831-c6a4d14db04a?q=80&w=1000&auto=format&fit=crop'
    ],
    rating: 4.9, reviews: 210, price: '₹95,000', title: 'Royal Rambagh Palace Stay' 
  },
  'Luxury Goa Retreat': { 
    image: 'https://images.unsplash.com/photo-1582719508461-905c673771fd?q=80&w=1000&auto=format&fit=crop', 
    photos: [
      'https://images.unsplash.com/photo-1582719508461-905c673771fd?q=80&w=1000&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1540541338287-41700207dee6?q=80&w=1000&auto=format&fit=crop'
    ],
    rating: 4.9, reviews: 340, price: '₹85,000', title: 'Taj Exotica Beach Resort' 
  },
  'Premium Maldives Getaway': { 
    image: 'https://images.unsplash.com/photo-1514282401047-d79a71a590e8?q=80&w=1000&auto=format&fit=crop', 
    photos: [
      'https://images.unsplash.com/photo-1514282401047-d79a71a590e8?q=80&w=1000&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1439066615861-d1af74d74000?q=80&w=1000&auto=format&fit=crop'
    ],
    rating: 4.9, reviews: 180, price: '₹1,50,000', title: 'Overwater Luxury Maldives Villas' 
  }
};

export const FALLBACK_VISUAL = {
  image: 'https://images.unsplash.com/photo-1488646953014-85cb44e25828?q=80&w=1000&auto=format&fit=crop',
  photos: [
    'https://images.unsplash.com/photo-1488646953014-85cb44e25828?q=80&w=1000&auto=format&fit=crop',
    'https://images.unsplash.com/photo-1501785888041-af3ef285b470?q=80&w=1000&auto=format&fit=crop',
    'https://images.unsplash.com/photo-1476514525535-07fb3b4ae5f1?q=80&w=1000&auto=format&fit=crop'
  ],
  rating: 4.5, reviews: 100, price: '₹50,000', title: 'Exciting Destination'
};

const Recommendations = () => {
  const { formatPrice } = useContext(CurrencyContext);
  const [recommendations, setRecommendations] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectedDest, setSelectedDest] = useState(null);
  const [mainPhotoIndex, setMainPhotoIndex] = useState(0);
  const navigate = useNavigate();

  const parsePrice = (priceStr) => {
    if (typeof priceStr === 'number') return priceStr;
    if (!priceStr) return 0;
    return parseInt(priceStr.replace(/[^\d]/g, ''), 10);
  };

  useEffect(() => {
    const loadData = async () => {
      try {
        setLoading(true);
        // Call Java API Gateway
        const locations = await fetchRecommendations();
        
        // Remove duplicates if any
        const uniqueLocations = [...new Set(locations)];
        
        const richData = uniqueLocations.map((location, index) => {
          const visual = DESTINATION_VISUALS[location] || FALLBACK_VISUAL;
          return { id: index + 1, location, ...visual };
        });
        
        setRecommendations(richData);
      } catch (err) {
        console.error("Failed to load recommendations");
      } finally {
        setLoading(false);
      }
    };

    loadData();
  }, []);

  const handleCardClick = (dest) => {
    setSelectedDest(dest);
    setMainPhotoIndex(0);
    // Prevent scrolling when modal is open
    document.body.style.overflow = 'hidden';
  };

  const closeModal = () => {
    setSelectedDest(null);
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
    <section className="recommendations-section">
      <div className="section-header">
        <h2 className="section-title">Trending <span className="text-gradient">Destinations</span></h2>
        <p className="section-subtitle">Based on your preferences and AI analysis</p>
      </div>

      {loading ? (
        <div className="flex justify-center items-center py-12" style={{ display: 'flex', justifyContent: 'center', padding: '3rem 0' }}>
          <Loader2 className="animate-spin text-accent" size={40} style={{ color: 'var(--accent-primary)', animation: 'spin 1s linear infinite' }} />
        </div>
      ) : (
        <div className="recommendations-grid">
          {recommendations.map((item, index) => (
            <div 
              key={item.id} 
              className={`recommendation-card glass-panel animate-fade-in animate-delay-${Math.min(index + 1, 3)}`}
              onClick={() => handleCardClick(item)}
            >
              <div className="card-image-container">
                <img src={item.image} alt={item.title} className="card-image" />
                <div className="card-badge">Top Rated</div>
                <div className="card-hover-overlay">
                  <span>View Photos & Book</span>
                </div>
              </div>
              
              <div className="card-content">
                <div className="card-location">
                  <MapPin size={14} className="location-icon" />
                  <span>{item.location}</span>
                </div>
                
                <h3 className="card-title">{item.title}</h3>
                
                <div className="card-footer">
                  <div className="card-rating">
                    <Star size={16} className="star-icon" fill="currentColor" />
                    <span className="rating-value">{item.rating}</span>
                    <span className="rating-count">({item.reviews})</span>
                  </div>
                  <div className="card-price">
                    <span className="price-value">{formatPrice(parsePrice(item.price))}</span>
                    <span className="price-label">/person</span>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Modal for viewing more photos and booking */}
      {selectedDest && (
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
                    key={mainPhotoIndex} // Force re-render for animation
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
                      <span className="price-value">{formatPrice(parsePrice(selectedDest.price))}</span>
                    </div>
                  </div>
                </div>
                
                <p className="modal-description">
                  Experience the ultimate getaway at {selectedDest.title}. Immerse yourself in the local culture, enjoy breathtaking views, and create unforgettable memories. Our premium packages ensure a seamless and luxurious journey from start to finish.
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

export default Recommendations;
