import React, { useState, useEffect, useContext, useRef } from 'react';
import { Link } from 'react-router-dom';
import { 
  Plane, Compass, Calendar, User, Menu, X, Building2, 
  UtensilsCrossed, Shield, Bookmark, Briefcase, Clock, 
  Trophy, Gift, Share2, BookOpen, Search, Coins, ChevronDown,
  Users, Globe
} from 'lucide-react';
import { AuthContext } from '../context/AuthContext';
import { CurrencyContext } from '../context/CurrencyContext';
import NotificationMenu from './NotificationMenu';
import './Navbar.css';

const CurrencySelector = () => {
  const { selectedCurrency, changeCurrency } = useContext(CurrencyContext);
  return (
    <div className="currency-selector-nav">
      <Coins size={16} className="curr-icon" />
      <select
        value={selectedCurrency}
        onChange={(e) => changeCurrency(e.target.value)}
        className="currency-dropdown"
      >
        <option value="INR">INR (₹)</option>
        <option value="USD">USD ($)</option>
        <option value="EUR">EUR (€)</option>
        <option value="GBP">GBP (£)</option>
        <option value="AED">AED (د.إ)</option>
        <option value="JPY">JPY (¥)</option>
        <option value="AUD">AUD (A$)</option>
        <option value="CAD">CAD (C$)</option>
        <option value="SGD">SGD (S$)</option>
      </select>
    </div>
  );
};

const Navbar = () => {
  const { user, verificationStatus } = useContext(AuthContext);
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [moreDropdownOpen, setMoreDropdownOpen] = useState(false);
  const dropdownRef = useRef(null);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };

    const handleClickOutside = (event) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setMoreDropdownOpen(false);
      }
    };

    window.addEventListener('scroll', handleScroll);
    document.addEventListener('mousedown', handleClickOutside);
    return () => {
      window.removeEventListener('scroll', handleScroll);
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, []);

  const closeAllMenus = () => {
    setMobileMenuOpen(false);
    setMoreDropdownOpen(false);
  };

  return (
    <header className={`navbar ${scrolled ? 'scrolled' : ''}`}>
      <div className="navbar-container">
        <Link to="/" className="navbar-logo" onClick={closeAllMenus}>
          <Plane className="logo-icon" size={24} />
          <span className="logo-text">Tripwiser</span>
        </Link>

        {/* Desktop Links */}
        <nav className="navbar-links-desktop">
          <Link to="/" className="nav-link" onClick={closeAllMenus}>
            <Compass size={16} /> Discover
          </Link>
          <Link to="/social" className="nav-link" onClick={closeAllMenus}>
            <Share2 size={16} /> Feed
          </Link>
          <Link to="/explore" className="nav-link" onClick={closeAllMenus}>
            <Search size={16} /> Explore
          </Link>
          <Link to="/hotels" className="nav-link" onClick={closeAllMenus}>
            <Building2 size={16} /> Hotels
          </Link>
          <Link to="/restaurants" className="nav-link" onClick={closeAllMenus}>
            <UtensilsCrossed size={16} /> Dining
          </Link>
          <Link to="/bookings" className="nav-link" onClick={closeAllMenus}>
            <Calendar size={16} /> Bookings
          </Link>
          <Link to="/group-trips" className="nav-link" onClick={closeAllMenus}>
            <Users size={16} /> Group Trips
          </Link>

          {/* More Dropdown */}
          <div className="nav-dropdown-wrapper" ref={dropdownRef}>
            <button 
              className={`nav-link nav-dropdown-btn ${moreDropdownOpen ? 'active' : ''}`}
              onClick={() => setMoreDropdownOpen(!moreDropdownOpen)}
              type="button"
            >
              More <ChevronDown size={14} className={`chevron-icon ${moreDropdownOpen ? 'rotate' : ''}`} />
            </button>
            
            {moreDropdownOpen && (
              <div className="nav-dropdown-menu">
                <Link to="/passport" className="dropdown-item" onClick={closeAllMenus}>
                  <Globe size={16} /> Digital Passport
                </Link>
                <Link to="/blogs" className="dropdown-item" onClick={closeAllMenus}>
                  <BookOpen size={16} /> Blogs
                </Link>
                <Link to="/saved-trips" className="dropdown-item" onClick={closeAllMenus}>
                  <Bookmark size={16} /> Saved Trips
                </Link>
                <Link to="/leaderboard" className="dropdown-item" onClick={closeAllMenus}>
                  <Trophy size={16} /> Leaderboard
                </Link>
                <Link to="/rewards" className="dropdown-item" onClick={closeAllMenus}>
                  <Gift size={16} /> Rewards
                </Link>
              </div>
            )}
          </div>

          {user && user.role === 'ADMIN' && (
            <Link to="/admin" className="nav-link nav-admin" onClick={closeAllMenus}>
              <Shield size={16} /> Admin
            </Link>
          )}

          {user && user.role === 'BUSINESS_PARTNER' && verificationStatus === 'APPROVED' && (
            <Link to="/business/dashboard" className="nav-link nav-business" onClick={closeAllMenus}>
              <Briefcase size={16} /> Partner
            </Link>
          )}

          <div className="nav-right-controls">
            {user ? (
              <div className="nav-user-controls">
                <NotificationMenu />
                <Link to="/profile" className="nav-button" onClick={closeAllMenus}>
                  <User size={16} /> Profile
                </Link>
              </div>
            ) : (
              <Link to="/profile" className="nav-button" onClick={closeAllMenus}>
                <User size={16} /> Sign In
              </Link>
            )}

            <CurrencySelector />
          </div>
        </nav>

        <button 
          className="mobile-toggle"
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          aria-label="Toggle navigation menu"
        >
          {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {/* Mobile Drawer Menu */}
      {mobileMenuOpen && (
        <div className="mobile-menu-drawer animate-fade-in">
          <Link to="/" className="mobile-link" onClick={closeAllMenus}>
            <Compass size={18} /> Discover
          </Link>
          <Link to="/social" className="mobile-link" onClick={closeAllMenus}>
            <Share2 size={18} /> Social Feed
          </Link>
          <Link to="/explore" className="mobile-link" onClick={closeAllMenus}>
            <Search size={18} /> Explore
          </Link>
          <Link to="/hotels" className="mobile-link" onClick={closeAllMenus}>
            <Building2 size={18} /> Luxury Hotels
          </Link>
          <Link to="/restaurants" className="mobile-link" onClick={closeAllMenus}>
            <UtensilsCrossed size={18} /> Dining
          </Link>
          <Link to="/bookings" className="mobile-link" onClick={closeAllMenus}>
            <Calendar size={18} /> My Bookings
          </Link>
          <Link to="/group-trips" className="mobile-link" onClick={closeAllMenus}>
            <Users size={18} /> Group Trips
          </Link>
          <Link to="/passport" className="mobile-link" onClick={closeAllMenus}>
            <Globe size={18} /> Digital Passport
          </Link>
          <Link to="/blogs" className="mobile-link" onClick={closeAllMenus}>
            <BookOpen size={18} /> Travel Blogs
          </Link>
          
          <div className="mobile-drawer-footer">
            <CurrencySelector />
            {user ? (
              <Link to="/profile" className="nav-button w-full text-center justify-center" onClick={closeAllMenus}>
                <User size={18} /> My Profile
              </Link>
            ) : (
              <Link to="/profile" className="nav-button w-full text-center justify-center" onClick={closeAllMenus}>
                <User size={18} /> Sign In / Register
              </Link>
            )}
          </div>
        </div>
      )}
    </header>
  );
};

export default Navbar;
