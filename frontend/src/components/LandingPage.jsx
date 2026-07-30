import React from 'react';
import Hero from './Hero';
import EditorialSection from './EditorialSection';
import Recommendations from './Recommendations';
import PremiumFeatures from './PremiumFeatures';
import CurrencyConverter from './CurrencyConverter';

const LandingPage = () => {
  return (
    <div className="landing-page">
      <Hero />
      <EditorialSection />
      <Recommendations />
      <section style={{
        maxWidth: 1240,
        margin: '0 auto',
        padding: '2rem var(--spacing-xl) 4rem',
        display: 'flex',
        justifyContent: 'center'
      }}>
        <CurrencyConverter />
      </section>
      <PremiumFeatures />
    </div>
  );
};

export default LandingPage;
