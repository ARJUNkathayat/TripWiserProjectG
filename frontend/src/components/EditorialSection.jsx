import React from 'react';
import { Compass, Users, Award, Shield, Sparkles, ArrowRight, CheckCircle, Heart, Star } from 'lucide-react';
import CurvedLoop from './ui/CurvedLoop';
import Carousel from './ui/Carousel';
import ProfileCard from './ui/ProfileCard';
import './EditorialSection.css';

const EditorialSection = () => {
  return (
    <div className="editorial-wrapper">
      {/* Curved Marquee Loop Section */}
      <section className="marquee-section">
        <CurvedLoop 
          marqueeText="✦ TRAVEL DIFFERENTLY ✦ DISCOVER HIDDEN GEMS ✦ GROUP TRIPS ✦ VISA STAMPS ✦ AI ITINERARIES ✦"
          speed={2.2}
          curveAmount={350}
          interactive={true}
        />
      </section>

      {/* "How it Works" Section - Pastel Cards (Reference Design 1 & 2 inspired) */}
      <section className="editorial-container how-it-works-section">
        <div className="section-header text-center">
          <span className="editorial-pill"><Sparkles size={14} /> Seamless Planning</span>
          <h2 className="editorial-title">How It Works</h2>
          <p className="editorial-subtitle">Everything you need for an unforgettable journey, organized in one place.</p>
        </div>

        <div className="pastel-cards-grid">
          {/* Card 1: Soft Peach */}
          <div className="pastel-card peach-tint animate-fade-in">
            <div className="pastel-icon-badge">
              <Compass size={24} />
            </div>
            <h3>Explore & Discover</h3>
            <p>Get AI-powered destination recommendations tailored to your budget and travel style.</p>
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
            <h3>Digital Travel Passport</h3>
            <p>Collect authentic destination visa stamps as you explore and level up your traveler rank.</p>
            <div className="pastel-footer">
              <span>Passport Stamp</span>
              <ArrowRight size={16} />
            </div>
          </div>
        </div>
      </section>

      {/* 3D Interactive Carousel Showcase */}
      <section className="carousel-showcase-section">
        <div className="section-header text-center">
          <span className="editorial-pill"><Star size={14} /> Feature Highlights</span>
          <h2 className="editorial-title">Everything Your Trip Needs</h2>
          <p className="editorial-subtitle">Interactive tools designed for modern travelers.</p>
        </div>

        <div className="carousel-wrapper">
          <Carousel baseWidth={340} autoplay={true} pauseOnHover={true} loop={true} />
        </div>
      </section>

      {/* Top Creators & Travel Twins (Reference Design 2 inspired) */}
      <section className="creators-section editorial-container">
        <div className="section-header text-center">
          <span className="editorial-pill"><Heart size={14} /> Community & Guides</span>
          <h2 className="editorial-title">Meet Our Top Creators</h2>
          <p className="editorial-subtitle">Get inspired by real travelers sharing verified guides and experiences.</p>
        </div>

        <div className="creators-grid">
          <ProfileCard 
            name="Aarav Sharma"
            title="Verified Master Voyager"
            handle="aaravtravels"
            status="Online • 42 Destinations"
            avatarUrl="https://images.unsplash.com/photo-1534528741775-53994a69daeb?q=80&w=600&auto=format&fit=crop"
            contactText="View Guide"
          />
          <ProfileCard 
            name="Ananya Kapoor"
            title="Luxury Resort Critic"
            handle="ananyastays"
            status="Online • 28 Luxury Hotels"
            avatarUrl="https://images.unsplash.com/photo-1517841905240-472988babdf9?q=80&w=600&auto=format&fit=crop"
            contactText="View Guide"
          />
        </div>
      </section>
    </div>
  );
};

export default EditorialSection;
