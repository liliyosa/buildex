import React, { useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { contractors } from '../data/mockData';

const ContractorProfilePage: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const [selectedTab, setSelectedTab] = useState<'overview' | 'portfolio' | 'reviews'>('overview');
  const [showContactForm, setShowContactForm] = useState(false);

  const contractor = contractors.find((c) => c.id === id);

  if (!contractor) {
    return (
      <div style={{ minHeight: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
        <div style={{ textAlign: 'center' }}>
          <h1 style={{ fontSize: '2rem', marginBottom: '16px' }}>Contractor Not Found</h1>
          <button
            onClick={() => navigate('/contractors')}
            style={{
              background: 'var(--rust)',
              color: 'var(--cream)',
              border: 'none',
              padding: '12px 24px',
              cursor: 'pointer',
              fontFamily: "'DM Mono', monospace",
              fontSize: '.85rem',
              letterSpacing: '.1em',
              textTransform: 'uppercase',
            }}
          >
            Back to Contractors
          </button>
        </div>
      </div>
    );
  }

  const portfolio = [
    { id: 1, title: 'Downtown Office Complex', location: 'Harare', year: 2023 },
    { id: 2, title: 'Residential Estate Phase 1', location: 'Southerton', year: 2023 },
    { id: 3, title: 'Commercial Mall Renovation', location: 'City Center', year: 2022 },
    { id: 4, title: 'Industrial Warehouse', location: 'Workington', year: 2022 },
  ];

  const reviews = [
    { id: 1, author: 'John Mbatha', rating: 5, text: 'Excellent work. Finished on time and within budget.', date: '2024-01-15' },
    { id: 2, author: 'Sarah Chen', rating: 5, text: 'Very professional team. Great attention to detail.', date: '2024-01-10' },
    { id: 3, author: 'David Nkosi', rating: 4, text: 'Good quality work. Would hire again.', date: '2023-12-28' },
  ];

  return (
    <div style={{ minHeight: '100vh', background: 'var(--cream)' }}>
      {/* Header */}
      <section style={{ background: 'var(--black)', color: 'var(--cream)', padding: '60px 40px', borderBottom: 'var(--border)' }}>
        <div style={{ maxWidth: '1200px', margin: '0 auto', display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '60px', alignItems: 'start' }}>
          <div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '24px', marginBottom: '32px' }}>
              <div
                style={{
                  width: '100px',
                  height: '100px',
                  background: contractor.avatarBg || '#4a5568',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  fontFamily: "'Bebas Neue', sans-serif",
                  fontSize: '2.5rem',
                  color: 'var(--cream)',
                  border: 'var(--border)',
                }}
              >
                {contractor.initials}
              </div>
              <div>
                <h1 style={{ fontFamily: "'Bebas Neue', sans-serif", fontSize: '2.5rem', marginBottom: '8px' }}>
                  {contractor.name}
                </h1>
                <p style={{ fontSize: '.9rem', opacity: 0.8 }}>{contractor.category}</p>
              </div>
            </div>

            <p style={{ fontSize: '.95rem', lineHeight: 1.7, opacity: 0.85, marginBottom: '24px' }}>
              {contractor.description}
            </p>

            <div style={{ display: 'flex', gap: '20px', marginBottom: '24px' }}>
              <div>
                <div style={{ fontSize: '2rem', color: 'var(--yellow)', fontWeight: 'bold' }}>
                  {contractor.rating}
                </div>
                <div style={{ fontSize: '.75rem', opacity: 0.7, letterSpacing: '.08em' }}>
                  {'★'.repeat(Math.floor(contractor.rating))} {contractor.reviewCount} reviews
                </div>
              </div>
              <div>
                <div style={{ fontSize: '2rem', color: 'var(--rust)', fontWeight: 'bold' }}>
                  ${contractor.rate}/hr
                </div>
                <div style={{ fontSize: '.75rem', opacity: 0.7, letterSpacing: '.08em' }}>HOURLY RATE</div>
              </div>
              {contractor.badge && (
                <div>
                  <div style={{ fontSize: '1.5rem' }}>🏆</div>
                  <div style={{ fontSize: '.75rem', opacity: 0.7, letterSpacing: '.08em', marginTop: '4px' }}>
                    {contractor.badge}
                  </div>
                </div>
              )}
            </div>

            <div style={{ display: 'flex', gap: '12px', flexWrap: 'wrap' }}>
              {contractor.tags.map((tag) => (
                <span
                  key={tag}
                  style={{
                    background: 'var(--rust)',
                    padding: '6px 14px',
                    fontSize: '.7rem',
                    letterSpacing: '.1em',
                    textTransform: 'uppercase',
                  }}
                >
                  {tag}
                </span>
              ))}
            </div>
          </div>

          <div>
            <div style={{ background: 'rgba(255, 255, 255, .08)', border: 'var(--border)', padding: '32px' }}>
              <h3 style={{ fontSize: '.85rem', letterSpacing: '.15em', textTransform: 'uppercase', marginBottom: '20px', opacity: 0.7 }}>
                Quick Info
              </h3>
              <div style={{ display: 'grid', gap: '16px' }}>
                <div>
                  <div style={{ fontSize: '.75rem', opacity: 0.6, letterSpacing: '.08em', marginBottom: '4px' }}>STATUS</div>
                  <div style={{ fontSize: '1rem' }}>✓ Verified & Insured</div>
                </div>
                <div>
                  <div style={{ fontSize: '.75rem', opacity: 0.6, letterSpacing: '.08em', marginBottom: '4px' }}>RESPONSE TIME</div>
                  <div style={{ fontSize: '1rem' }}>Within 2 hours</div>
                </div>
                <div>
                  <div style={{ fontSize: '.75rem', opacity: 0.6, letterSpacing: '.08em', marginBottom: '4px' }}>LOCATION</div>
                  <div style={{ fontSize: '1rem' }}>Harare Metro Area</div>
                </div>
                <div>
                  <div style={{ fontSize: '.75rem', opacity: 0.6, letterSpacing: '.08em', marginBottom: '4px' }}>MEMBER SINCE</div>
                  <div style={{ fontSize: '1rem' }}>2009</div>
                </div>
              </div>
              <button
                onClick={() => setShowContactForm(!showContactForm)}
                style={{
                  width: '100%',
                  marginTop: '24px',
                  background: 'var(--yellow)',
                  color: 'var(--black)',
                  border: 'none',
                  padding: '14px',
                  fontFamily: "'DM Mono', monospace",
                  fontSize: '.85rem',
                  letterSpacing: '.1em',
                  textTransform: 'uppercase',
                  fontWeight: 'bold',
                  cursor: 'pointer',
                  transition: 'all .2s ease',
                }}
                onMouseOver={(e) => {
                  (e.target as HTMLButtonElement).style.background = 'var(--rust)';
                  (e.target as HTMLButtonElement).style.color = 'var(--cream)';
                }}
                onMouseOut={(e) => {
                  (e.target as HTMLButtonElement).style.background = 'var(--yellow)';
                  (e.target as HTMLButtonElement).style.color = 'var(--black)';
                }}
              >
                {showContactForm ? 'Close' : '📞 Get in Touch'}
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Tabs */}
      <section style={{ borderBottom: 'var(--border)', background: 'var(--white)' }}>
        <div style={{ maxWidth: '1200px', margin: '0 auto', display: 'flex', borderBottom: 'var(--border)' }}>
          {(['overview', 'portfolio', 'reviews'] as const).map((tab) => (
            <button
              key={tab}
              onClick={() => setSelectedTab(tab)}
              style={{
                flex: 1,
                padding: '24px',
                border: 'none',
                background: selectedTab === tab ? 'var(--black)' : 'transparent',
                color: selectedTab === tab ? 'var(--cream)' : 'var(--black)',
                cursor: 'pointer',
                fontFamily: "'DM Mono', monospace",
                fontSize: '.85rem',
                letterSpacing: '.12em',
                textTransform: 'uppercase',
                transition: 'all .2s ease',
                borderBottom: selectedTab === tab ? 'none' : '2px solid transparent',
              }}
            >
              {tab.charAt(0).toUpperCase() + tab.slice(1)}
            </button>
          ))}
        </div>
      </section>

      {/* Content Section */}
      <section style={{ padding: '60px 40px', maxWidth: '1200px', margin: '0 auto' }}>
        {/* Overview Tab */}
        {selectedTab === 'overview' && (
          <div style={{ display: 'grid', gridTemplateColumns: '2fr 1fr', gap: '60px' }}>
            <div>
              <h2 style={{ fontFamily: "'Bebas Neue', sans-serif", fontSize: '2rem', marginBottom: '24px' }}>
                About
              </h2>
              <p style={{ fontSize: '.95rem', lineHeight: 1.8, opacity: 0.75, marginBottom: '32px' }}>
                {contractor.description}
              </p>

              <h3 style={{ fontFamily: "'Bebas Neue', sans-serif", fontSize: '1.5rem', marginBottom: '16px' }}>
                Expertise
              </h3>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '12px', marginBottom: '40px' }}>
                {contractor.tags.map((tag) => (
                  <span
                    key={tag}
                    style={{
                      border: '2px solid var(--black)',
                      padding: '8px 16px',
                      fontSize: '.8rem',
                      letterSpacing: '.1em',
                      textTransform: 'uppercase',
                    }}
                  >
                    {tag}
                  </span>
                ))}
              </div>

              <h3 style={{ fontFamily: "'Bebas Neue', sans-serif", fontSize: '1.5rem', marginBottom: '16px' }}>
                Services Offered
              </h3>
              <ul style={{ opacity: 0.75, lineHeight: 2, fontSize: '.95rem' }}>
                <li>✓ Project consultation and planning</li>
                <li>✓ On-site assessment and quotations</li>
                <li>✓ Full project management</li>
                <li>✓ Quality assurance and inspections</li>
                <li>✓ Post-completion support</li>
              </ul>
            </div>

            <div>
              <h3 style={{ fontFamily: "'Bebas Neue', sans-serif", fontSize: '1.5rem', marginBottom: '24px' }}>
                Statistics
              </h3>
              <div style={{ background: 'var(--white)', border: 'var(--border)', padding: '24px' }}>
                <div style={{ paddingBottom: '20px', borderBottom: 'var(--border)', marginBottom: '20px' }}>
                  <div style={{ fontSize: '.75rem', opacity: 0.6, letterSpacing: '.08em', marginBottom: '8px' }}>
                    PROJECTS COMPLETED
                  </div>
                  <div style={{ fontSize: '2.5rem', fontFamily: "'Bebas Neue', sans-serif", color: 'var(--rust)' }}>
                    {portfolio.length}8
                  </div>
                </div>
                <div style={{ paddingBottom: '20px', borderBottom: 'var(--border)', marginBottom: '20px' }}>
                  <div style={{ fontSize: '.75rem', opacity: 0.6, letterSpacing: '.08em', marginBottom: '8px' }}>
                    TOTAL REVIEWS
                  </div>
                  <div style={{ fontSize: '2.5rem', fontFamily: "'Bebas Neue', sans-serif", color: 'var(--rust)' }}>
                    {contractor.reviewCount}
                  </div>
                </div>
                <div>
                  <div style={{ fontSize: '.75rem', opacity: 0.6, letterSpacing: '.08em', marginBottom: '8px' }}>
                    RATING
                  </div>
                  <div style={{ fontSize: '2.5rem', fontFamily: "'Bebas Neue', sans-serif", color: 'var(--rust)' }}>
                    {contractor.rating}★
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Portfolio Tab */}
        {selectedTab === 'portfolio' && (
          <div>
            <h2 style={{ fontFamily: "'Bebas Neue', sans-serif", fontSize: '2rem', marginBottom: '32px' }}>
              Portfolio
            </h2>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: '24px' }}>
              {portfolio.map((project) => (
                <div key={project.id} style={{ border: 'var(--border)', padding: '32px', background: 'var(--white)' }}>
                  <h3 style={{ fontSize: '1.1rem', marginBottom: '8px' }}>{project.title}</h3>
                  <p style={{ fontSize: '.85rem', opacity: 0.6, marginBottom: '16px' }}>
                    {project.location} · {project.year}
                  </p>
                  <div style={{ height: '200px', background: 'var(--black)', opacity: 0.1, marginBottom: '16px' }} />
                  <p style={{ fontSize: '.9rem', opacity: 0.7 }}>
                    Successfully completed project with full client satisfaction. Professional execution and timely delivery.
                  </p>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Reviews Tab */}
        {selectedTab === 'reviews' && (
          <div>
            <h2 style={{ fontFamily: "'Bebas Neue', sans-serif", fontSize: '2rem', marginBottom: '32px' }}>
              Client Reviews
            </h2>
            <div style={{ display: 'grid', gap: '24px' }}>
              {reviews.map((review) => (
                <div key={review.id} style={{ border: 'var(--border)', padding: '28px', background: 'var(--white)' }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'start', marginBottom: '12px' }}>
                    <div>
                      <h4 style={{ fontSize: '1rem', marginBottom: '4px' }}>{review.author}</h4>
                      <div style={{ fontSize: '.85rem', opacity: 0.6 }}>
                        {'★'.repeat(review.rating)}{'☆'.repeat(5 - review.rating)}
                      </div>
                    </div>
                    <span style={{ fontSize: '.8rem', opacity: 0.5 }}>
                      {new Date(review.date).toLocaleDateString()}
                    </span>
                  </div>
                  <p style={{ fontSize: '.95rem', lineHeight: 1.6, opacity: 0.75 }}>
                    {review.text}
                  </p>
                </div>
              ))}
            </div>
          </div>
        )}
      </section>

      {/* Contact Form Modal */}
      {showContactForm && (
        <div style={{
          position: 'fixed',
          inset: 0,
          background: 'rgba(0, 0, 0, 0.7)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          zIndex: 1000,
        }}>
          <div style={{
            background: 'var(--white)',
            border: 'var(--border)',
            padding: '40px',
            maxWidth: '500px',
            width: '90%',
            animation: 'slideUp .3s ease',
          }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '24px' }}>
              <h2 style={{ fontFamily: "'Bebas Neue', sans-serif", fontSize: '1.8rem' }}>Contact {contractor.name}</h2>
              <button
                onClick={() => setShowContactForm(false)}
                style={{
                  background: 'none',
                  border: 'none',
                  fontSize: '1.5rem',
                  cursor: 'pointer',
                  opacity: 0.6,
                }}
              >
                ✕
              </button>
            </div>

            <form onSubmit={(e) => {
              e.preventDefault();
              alert('Message sent! The contractor will contact you soon.');
              setShowContactForm(false);
            }}>
              <div style={{ marginBottom: '20px' }}>
                <label style={{ display: 'block', fontSize: '.75rem', letterSpacing: '.1em', textTransform: 'uppercase', marginBottom: '8px' }}>
                  Your Name
                </label>
                <input type="text" required style={{ width: '100%', padding: '12px', border: '2px solid var(--black)', fontFamily: "'DM Mono', monospace" }} />
              </div>

              <div style={{ marginBottom: '20px' }}>
                <label style={{ display: 'block', fontSize: '.75rem', letterSpacing: '.1em', textTransform: 'uppercase', marginBottom: '8px' }}>
                  Email
                </label>
                <input type="email" required style={{ width: '100%', padding: '12px', border: '2px solid var(--black)', fontFamily: "'DM Mono', monospace" }} />
              </div>

              <div style={{ marginBottom: '20px' }}>
                <label style={{ display: 'block', fontSize: '.75rem', letterSpacing: '.1em', textTransform: 'uppercase', marginBottom: '8px' }}>
                  Project Details
                </label>
                <textarea required rows={4} style={{ width: '100%', padding: '12px', border: '2px solid var(--black)', fontFamily: "'DM Mono', monospace" }} />
              </div>

              <button
                type="submit"
                style={{
                  width: '100%',
                  background: 'var(--rust)',
                  color: 'var(--cream)',
                  border: 'none',
                  padding: '14px',
                  fontFamily: "'DM Mono', monospace",
                  fontSize: '.85rem',
                  letterSpacing: '.1em',
                  textTransform: 'uppercase',
                  fontWeight: 'bold',
                  cursor: 'pointer',
                }}
              >
                Send Message
              </button>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default ContractorProfilePage;
