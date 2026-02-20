import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import ContractorCard from '../components/contractors/ContractorCard';
import Ticker from '../components/common/Ticker';
import { categories, contractors } from '../data/mockData';

const HomePage: React.FC = () => {
  const navigate = useNavigate();
  const [activeChip, setActiveChip] = useState('All Trades');

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('visible');
          }
        });
      },
      { threshold: 0.1 }
    );

    document.querySelectorAll('.step, .cat-item').forEach((el) => {
      observer.observe(el);
    });

    return () => observer.disconnect();
  }, []);

  return (
    <>
      <Ticker />
      
      <section className="hero">
        <div className="hero-left">
          <div>
            <p className="hero-tag">— The Pro Construction Marketplace</p>
            <h1 className="hero-title">
              BUILD<br /><em>BETTER.</em><br />HIRE<br />SMARTER.
            </h1>
            <p className="hero-sub">
              Connect with vetted contractors, source quality materials, and manage every phase
              of your project on one industrial-grade platform.
            </p>
          </div>
          <div className="hero-stats">
            <div>
              <div className="stat-num">12K+</div>
              <div className="stat-label">Verified Contractors</div>
            </div>
            <div>
              <div className="stat-num">$2.4B</div>
              <div className="stat-label">Projects Completed</div>
            </div>
            <div>
              <div className="stat-num">98%</div>
              <div className="stat-label">On-Time Delivery</div>
            </div>
          </div>
        </div>

        <div className="hero-right">
          <div className="hero-search-panel">
            <p className="search-label">Find a Contractor or Service</p>
            <div className="search-bar">
              <input type="text" placeholder="e.g. Foundation contractor in Harare…" />
              <button className="search-btn" onClick={() => navigate('/contractors')}>
                Search
              </button>
            </div>
            <div className="filter-chips">
              {['All Trades', 'Residential', 'Commercial', 'Industrial', 'Civil Works'].map(
                (chip) => (
                  <button
                    key={chip}
                    className={`chip ${activeChip === chip ? 'active' : ''}`}
                    onClick={() => setActiveChip(chip)}
                  >
                    {chip}
                  </button>
                )
              )}
            </div>
          </div>
          <div className="hero-featured">
            <p className="featured-label">★ Featured Contractor</p>
            <div className="featured-name">Mvura Masonry Co.</div>
            <p className="featured-meta">Structural · Harare Metro Area · Est. 2009</p>
            <div className="featured-rating">
              <span className="stars">★★★★★</span>
              <span style={{ fontSize: '.75rem', opacity: 0.65 }}>4.97 · 342 reviews</span>
            </div>
            <div className="featured-price">
              $85 <span style={{ fontSize: '.9rem', fontWeight: 300 }}>/ hr</span>
            </div>
          </div>
        </div>
      </section>

      <div className="categories">
        {categories.map((category) => (
          <div key={category.id} className="cat-item">
            <div className="cat-icon">{category.icon}</div>
            <div className="cat-name">{category.name}</div>
            <div className="cat-count">{category.count.toLocaleString()} pros</div>
          </div>
        ))}
      </div>

      <div className="listings-section">
        <div className="section-header">
          <h2 className="section-title">Top Contractors</h2>
          <span className="section-view-all" onClick={() => navigate('/contractors')}>
            View All 12,000+
          </span>
        </div>
        <div className="listings-grid">
          {contractors.slice(0, 6).map((contractor) => (
            <ContractorCard key={contractor.id} contractor={contractor} />
          ))}
        </div>
      </div>

      <div className="how">
        <h2 className="how-title">
          HOW <span>IT</span> WORKS
        </h2>
        <div className="steps">
          <div className="step">
            <div className="step-num">01</div>
            <div className="step-title">Post Your Project</div>
            <p className="step-desc">
              Describe your scope, timeline, and budget. Our structured brief ensures contractors
              have everything they need to submit competitive quotes.
            </p>
          </div>
          <div className="step">
            <div className="step-num">02</div>
            <div className="step-title">Receive Verified Bids</div>
            <p className="step-desc">
              Within 48 hours, matched contractors submit itemised bids. Compare quotes,
              portfolios, and credentials side-by-side.
            </p>
          </div>
          <div className="step">
            <div className="step-num">03</div>
            <div className="step-title">Hire with Confidence</div>
            <p className="step-desc">
              Funds are held in escrow until milestones are confirmed complete.
              Background-checked, insured contractors only.
            </p>
          </div>
          <div className="step">
            <div className="step-num">04</div>
            <div className="step-title">Track & Complete</div>
            <p className="step-desc">
              Manage progress, approve milestone payments, and communicate directly through the
              platform. Rate your contractor on completion.
            </p>
          </div>
        </div>
      </div>
    </>
  );
};

export default HomePage;