import React from 'react';
import { Compass, Users, Award, Shield, Sparkles, ArrowRight, CheckCircle, Heart, Star, MapPin, Calendar, UtensilsCrossed } from 'lucide-react';
import CurvedLoop from './ui/CurvedLoop';
import ProfileCard from './ui/ProfileCard';
import './EditorialSection.css';

const EditorialSection = () => {
  return (
    <div className="editorial-wrapper">
      {/* Marquee Loop Section */}
      <section className="marquee-section">
        <CurvedLoop 
          marqueeText="✦ TRAVEL DIFFERENTLY ✦ DISCOVER HIDDEN GEMS ✦ GROUP TRIPS ✦ VISA STAMPS ✦ AI ITINERARIES ✦"
          speed={2.0}
          curveAmount={90}
          interactive={true}
        />
      </section>

      {/* "How it Works" Section */}
      <section className="editorial-container how-it-works-section">
        <div className="section-header text-center">
          <span className="editorial-pill"><Sparkles size={14} /> Seamless Travel Tech</span>
          <h2 className="editorial-title">How It Works</h2>
          <p className="editorial-subtitle">Curated boutique experiences, organized effortlessly for modern travelers.</p>
        </div>

        <div className="pastel-cards-grid">
          {/* Card 1: Soft Peach */}
          <div className="pastel-card peach-tint animate-fade-in">
            <div className="pastel-icon-badge">
              <Compass size={24} />
            </div>
            <h3>Explore & Discover</h3>
            <p>AI-driven recommendations tailored to your exact budget, travel style, and preferred vibe.</p>
            <div className="pastel-footer">
              <span>Smart Search</span>
              <ArrowRight size={16} />
            </div>
          </div>

          {/* Card 2: Soft Lavender */}
          <div className="pastel-card lavender-tint animate-fade-in animate-delay-1">
            <div className="pastel-icon-badge">
              <Users size={24} />
            </div>
            <h3>Group Trip Planner</h3>
            <p>Invite friends via code, vote on itinerary activities, and auto-split shared trip expenses.</p>
            <div className="pastel-footer">
              <span>Collaborate</span>
              <ArrowRight size={16} />
            </div>
          </div>

          {/* Card 3: Soft Mint */}
          <div className="pastel-card mint-tint animate-fade-in animate-delay-2">
            <div className="pastel-icon-badge">
              <Award size={24} />
            </div>
            <h3>Digital Passport</h3>
            <p>Collect authentic destination visa stamps as you travel and level up your voyager rank.</p>
            <div className="pastel-footer">
              <span>Collect Stamps</span>
              <ArrowRight size={16} />
            </div>
          </div>
        </div>
      </section>

      {/* "Everything Your Trip Needs" Showcase - Clean 4-Card Grid */}
      <section className="everything-trip-section">
        <div className="editorial-container">
          <div className="section-header text-center">
            <span className="editorial-pill teal-pill"><Star size={14} /> Comprehensive Platform</span>
            <h2 className="editorial-title text-white">Everything Your Trip Needs</h2>
            <p className="editorial-subtitle text-slate-300">All-in-one suite built for seamless luxury and adventure planning.</p>
          </div>

          <div className="everything-grid">
            <div className="feature-card">
              <div className="feature-card-icon teal-bg">
                <Compass size={24} />
              </div>
              <h4>AI Smart Itinerary</h4>
              <p>Instant day-by-day customized travel itineraries created around your interests.</p>
              <span className="feature-badge">AI Powered</span>
            </div>

            <div className="feature-card">
              <div className="feature-card-icon orange-bg">
                <Users size={24} />
              </div>
              <h4>Group Expenses Split</h4>
              <p>Automatic per-person expense tracking with Instant Settlement calculations.</p>
              <span className="feature-badge">Automated</span>
            </div>

            <div className="feature-card">
              <div className="feature-card-icon navy-bg">
                <Award size={24} />
              </div>
              <h4>Digital Visa Passport</h4>
              <p>Unlock collectible passport stamps and earn exclusive rewards as you explore.</p>
              <span className="feature-badge">Gamified</span>
            </div>

            <div className="feature-card">
              <div className="feature-card-icon teal-bg">
                <UtensilsCrossed size={24} />
              </div>
              <h4>Hotels & Royal Dining</h4>
              <p>Live third-party hotel search and curated luxury dining reservations.</p>
              <span className="feature-badge">Verified</span>
            </div>
          </div>
        </div>
      </section>

      {/* Top Creators & Travel Twins */}
      <section className="creators-section editorial-container">
        <div className="section-header text-center">
          <span className="editorial-pill"><Heart size={14} /> Community & Guides</span>
          <h2 className="editorial-title">Meet Our Top Creators</h2>
          <p className="editorial-subtitle">Get inspired by real master voyagers sharing verified guides and experiences.</p>
        </div>

        <div className="creators-grid">
          <ProfileCard 
            name="Aarav Sharma"
            title="Verified Master Voyager"
            handle="aaravtravels"
            status="Online • 42 Destinations"
            avatarUrl="https://images.unsplash.com/photo-1534528741775-53994a69daeb?q=80&w=600&auto=format&fit=crop"
            miniAvatarUrl="https://images.unsplash.com/photo-1534528741775-53994a69daeb?q=80&w=200&auto=format&fit=crop"
            contactText="View Guide"
          />
          <ProfileCard 
            name="Ananya Kapoor"
            title="Luxury Stays Critic"
            handle="ananyastays"
            status="Online • 28 Boutique Hotels"
            avatarUrl="https://images.unsplash.com/photo-1517841905240-472988babdf9?q=80&w=600&auto=format&fit=crop"
            miniAvatarUrl="https://images.unsplash.com/photo-1517841905240-472988babdf9?q=80&w=200&auto=format&fit=crop"
            contactText="View Guide"
          />
        </div>
      </section>
    </div>
  );
};

export default EditorialSection;
