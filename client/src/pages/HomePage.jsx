import React from 'react';
import './HomePage.css'; // Import the new CSS file

const HomePage = () => {
  return (
    <div className="home-page container">
      <section className="hero-section">
        <h1 className="hero-title">
          Your Predictive Health Co-Pilot
        </h1>
        <p className="hero-subtitle">
          HandsDocAI transforms your health data into actionable insights. Move from reactive care to proactive wellness with our AI-powered assistant.
        </p>
      </section>

      <section className="features-section">
        <div className="features-grid">
          <div className="feature-card">
            <h3 className="feature-title">Analyze Symptoms</h3>
            <p className="feature-description">Describe your symptoms in a conversation with our AI to get structured insights.</p>
          </div>
          <div className="feature-card">
            <h3 className="feature-title">Decode Reports</h3>
            <p className="feature-description">Upload medical lab reports and prescriptions to have them instantly explained.</p>
          </div>
          <div className="feature-card">
            <h3 className="feature-title">Track Wellness</h3>
            <p className="feature-description">View your personalized wellness dashboard to discover trends and get proactive advice.</p>
          </div>
        </div>
      </section>
    </div>
  );
};

export default HomePage;