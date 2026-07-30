import React, { useState, useContext, useRef, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { 
  Plane, Compass, Calendar, User, Building2, 
  UtensilsCrossed, Shield, Bookmark, Briefcase, Clock, 
  Trophy, Gift, Share2, BookOpen, Search, Coins, ChevronDown,
  Users, Globe
} from 'lucide-react';
import { AuthContext } from '../context/AuthContext';
import { CurrencyContext } from '../context/CurrencyContext';
import NotificationMenu from './NotificationMenu';
import {
  Navbar as ResizableNavbarContainer,
  NavBody,
  NavItems,
  MobileNav,
  NavbarLogo,
  NavbarButton,
  MobileNavHeader,
  MobileNavToggle,
  MobileNavMenu,
} from './ui/resizable-navbar';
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
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [moreDropdownOpen, setMoreDropdownOpen] = useState(false);
  const dropdownRef = useRef(null);

  const navItems = [
    { name: "Discover", link: "/" },
    { name: "Feed", link: "/social" },
    { name: "Explore", link: "/explore" },
    { name: "Hotels", link: "/hotels" },
    { name: "Dining", link: "/restaurants" },
    { name: "Bookings", link: "/bookings" },
    { name: "Group Trips", link: "/group-trips" },
  ];

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setMoreDropdownOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const closeAllMenus = () => {
    setMobileMenuOpen(false);
    setMoreDropdownOpen(false);
  };

  return (
    <ResizableNavbarContainer className="top-4">
      {/* Desktop Navigation */}
      <NavBody>
        <NavbarLogo>
          <Link to="/" className="navbar-logo" onClick={closeAllMenus}>
            <Plane className="logo-icon" size={22} />
            <span>Tripwiser</span>
          </Link>
        </NavbarLogo>

        <NavItems items={navItems} />

        <div className="flex items-center gap-3">
          {/* More Dropdown */}
          <div className="nav-dropdown-wrapper" ref={dropdownRef}>
            <button 
              className={`nav-dropdown-btn-pill ${moreDropdownOpen ? 'active' : ''}`}
              onClick={() => setMoreDropdownOpen(!moreDropdownOpen)}
              type="button"
            >
              More <ChevronDown size={14} className={`chevron-icon ${moreDropdownOpen ? 'rotate' : ''}`} />
            </button>
            
            {moreDropdownOpen && (
              <div className="nav-dropdown-menu">
                <Link to="/passport" className="dropdown-item" onClick={closeAllMenus}>
                  <Globe size={16} /> Passport
                </Link>
                <Link to="/blogs" className="dropdown-item" onClick={closeAllMenus}>
                  <BookOpen size={16} /> Blogs
                </Link>
                <Link to="/saved-trips" className="dropdown-item" onClick={closeAllMenus}>
                  <Bookmark size={16} /> Saved
                </Link>
                <Link to="/leaderboard" className="dropdown-item" onClick={closeAllMenus}>
                  <Trophy size={16} /> Ranks
                </Link>
                <Link to="/rewards" className="dropdown-item" onClick={closeAllMenus}>
                  <Gift size={16} /> Rewards
                </Link>
              </div>
            )}
          </div>

          {user && user.role === 'ADMIN' && (
            <Link to="/admin" className="nav-admin-pill" onClick={closeAllMenus}>
              <Shield size={16} /> Admin
            </Link>
          )}

          {user && user.role === 'BUSINESS_PARTNER' && (
            <Link to="/business/dashboard" className="nav-business-pill" onClick={closeAllMenus}>
              <Briefcase size={16} /> Partner
            </Link>
          )}

          {user ? (
            <div className="flex items-center gap-2">
              <NotificationMenu />
              <Link to="/profile">
                <NavbarButton variant="secondary" className="!px-4 !py-2">
                  <User size={16} className="inline mr-1" /> Profile
                </NavbarButton>
              </Link>
            </div>
          ) : (
            <Link to="/profile">
              <NavbarButton variant="primary">
                Sign In
              </NavbarButton>
            </Link>
          )}

          <CurrencySelector />
        </div>
      </NavBody>

      {/* Mobile Navigation */}
      <MobileNav>
        <MobileNavHeader>
          <NavbarLogo>
            <Link to="/" className="navbar-logo" onClick={closeAllMenus}>
              <Plane className="logo-icon" size={20} />
              <span>Tripwiser</span>
            </Link>
          </NavbarLogo>
          <MobileNavToggle
            isOpen={mobileMenuOpen}
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          />
        </MobileNavHeader>

        <MobileNavMenu
          isOpen={mobileMenuOpen}
          onClose={() => setMobileMenuOpen(false)}
        >
          {navItems.map((item, idx) => (
            <Link
              key={`mobile-link-${idx}`}
              to={item.link}
              onClick={closeAllMenus}
              className="text-slate-800 font-semibold py-1 hover:text-orange-600 w-full"
            >
              {item.name}
            </Link>
          ))}
          <div className="flex w-full flex-col gap-2 pt-2 border-t border-slate-100">
            <Link to="/passport" onClick={closeAllMenus} className="text-slate-700 text-sm font-semibold flex items-center gap-2 py-1">
              <Globe size={16} /> Digital Passport
            </Link>
            <Link to="/blogs" onClick={closeAllMenus} className="text-slate-700 text-sm font-semibold flex items-center gap-2 py-1">
              <BookOpen size={16} /> Travel Blogs
            </Link>
            {user ? (
              <Link to="/profile" onClick={closeAllMenus} className="w-full mt-2">
                <NavbarButton variant="primary" className="w-full">
                  Profile
                </NavbarButton>
              </Link>
            ) : (
              <Link to="/profile" onClick={closeAllMenus} className="w-full mt-2">
                <NavbarButton variant="primary" className="w-full">
                  Sign In
                </NavbarButton>
              </Link>
            )}
          </div>
        </MobileNavMenu>
      </MobileNav>
    </ResizableNavbarContainer>
  );
};

export default Navbar;
