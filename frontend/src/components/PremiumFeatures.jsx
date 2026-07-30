import React from 'react';
import { useNavigate } from 'react-router-dom';
import { Sparkles, Crown, PlaneTakeoff, ShieldCheck } from 'lucide-react';
import './PremiumFeatures.css';

const features = [
  {
    icon: <Sparkles size={28} className="feature-icon" />,
    title: 'AI Itinerary Planner',
    description: 'Our advanced AI analyzes your preferences to craft the perfect minute-by-minute travel schedule, personalized just for you.'
  },
  {
    icon: <Crown size={28} className="feature-icon" />,
    title: 'VIP Concierge',
    description: '24/7 dedicated support team to handle reservations, upgrades, and exclusive experiences at your destination.'
  },
  {
    icon: <PlaneTakeoff size={28} className="feature-icon" />,
    title: 'Private Charters',
    description: 'Skip the commercial lines. Book private flights and yacht charters seamlessly through our premium partners.'
  },
  {
    icon: <ShieldCheck size={28} className="feature-icon" />,
    title: 'Ultimate Protection',
    description: 'Travel with peace of mind. Comprehensive global insurance and medical coverage included with every premium booking.'
  }
];

const PremiumFeatures = () => {
  const navigate = useNavigate();

  return (
    <section className="premium-features-section">
      <div className="premium-header text-center animate-fade-in">
        <span className="premium-badge">Tripwiser Premium</span>
        <h2 className="premium-title">Elevate Your <span className="text-gradient">Experience</span></h2>
        <p className="premium-subtitle">Unlock exclusive perks designed for the modern luxury traveler.</p>
      </div>

      <div className="features-grid">
        {features.map((feature, index) => (
          <div 
            key={index} 
            className={`feature-card glass-panel animate-fade-in animate-delay-${index + 1}`}
          >
            <div className="icon-wrapper">
              {feature.icon}
              <div className="icon-glow"></div>
            </div>
            <h3 className="feature-card-title">{feature.title}</h3>
            <p className="feature-card-description">{feature.description}</p>
          </div>
        ))}
      </div>
      
      <div className="premium-cta-wrapper animate-fade-in animate-delay-3">
        <div className="premium-cta glass-panel">
          <div className="cta-content">
            <h3>Try the AI Itinerary Planner</h3>
            <p>Tell us where you want to go, and we'll generate a complete custom trip in seconds.</p>
          </div>
          <button className="btn-ai-generate" onClick={() => navigate('/planner')}>
            <Sparkles size={18} /> Generate Itinerary
          </button>
        </div>
      </div>
    </section>
  );
};

export default PremiumFeatures;
