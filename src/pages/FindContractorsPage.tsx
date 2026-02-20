import React, { useState, useMemo } from 'react';
import ContractorCard from '../components/contractors/ContractorCard';
import { categories, contractors } from '../data/mockData';

const FindContractorsPage: React.FC = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null);
  const [sortBy, setSortBy] = useState('rating');

  const filteredContractors = useMemo(() => {
    let filtered = contractors;

    // Filter by search term
    if (searchTerm.trim()) {
      filtered = filtered.filter(
        (c) =>
          c.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
          c.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
          c.category.toLowerCase().includes(searchTerm.toLowerCase())
      );
    }

    // Filter by category
    if (selectedCategory) {
      filtered = filtered.filter((c) => c.category === selectedCategory);
    }

    // Sort
    if (sortBy === 'rating') {
      filtered.sort((a, b) => b.rating - a.rating);
    } else if (sortBy === 'price-low') {
      filtered.sort((a, b) => a.rate - b.rate);
    } else if (sortBy === 'price-high') {
      filtered.sort((a, b) => b.rate - a.rate);
    } else if (sortBy === 'reviews') {
      filtered.sort((a, b) => b.reviewCount - a.reviewCount);
    }

    return filtered;
  }, [searchTerm, selectedCategory, sortBy]);

  return (
    <div style={{ minHeight: '100vh', background: 'var(--cream)' }}>
      {/* Header */}
      <section style={{ padding: '60px 40px', borderBottom: 'var(--border)' }}>
        <h1 style={{ fontFamily: "'Bebas Neue', sans-serif", fontSize: '3rem', marginBottom: '24px' }}>
          Find Contractors
        </h1>
        <p style={{ fontSize: '1rem', opacity: 0.65, maxWidth: '600px' }}>
          Search and filter from {contractors.length} verified professionals. Compare ratings, rates, and reviews to find the perfect fit for your project.
        </p>
      </section>

      {/* Search & Filters */}
      <section style={{ padding: '40px', background: 'var(--white)', borderBottom: 'var(--border)' }}>
        <div style={{ maxWidth: '1200px', margin: '0 auto' }}>
          {/* Search Bar */}
          <div className="search-bar" style={{ marginBottom: '24px', maxWidth: '100%' }}>
            <input
              type="text"
              placeholder="Search by name, skills, or specialty…"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
            <button className="search-btn">Search</button>
          </div>

          {/* Filters Row */}
          <div style={{ display: 'flex', gap: '24px', flexWrap: 'wrap', alignItems: 'center' }}>
            {/* Category Filter */}
            <div>
              <label style={{ fontSize: '.75rem', textTransform: 'uppercase', letterSpacing: '.12em', opacity: 0.6, display: 'block', marginBottom: '8px' }}>
                Category
              </label>
              <select
                value={selectedCategory || ''}
                onChange={(e) => setSelectedCategory(e.target.value || null)}
                style={{
                  padding: '10px 16px',
                  border: 'var(--border)',
                  fontFamily: "'DM Mono', monospace",
                  fontSize: '.9rem',
                  cursor: 'pointer',
                }}
              >
                <option value="">All Categories</option>
                {categories.map((cat) => (
                  <option key={cat.id} value={cat.name}>
                    {cat.name}
                  </option>
                ))}
              </select>
            </div>

            {/* Sort Filter */}
            <div>
              <label style={{ fontSize: '.75rem', textTransform: 'uppercase', letterSpacing: '.12em', opacity: 0.6, display: 'block', marginBottom: '8px' }}>
                Sort By
              </label>
              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value)}
                style={{
                  padding: '10px 16px',
                  border: 'var(--border)',
                  fontFamily: "'DM Mono', monospace",
                  fontSize: '.9rem',
                  cursor: 'pointer',
                }}
              >
                <option value="rating">Highest Rated</option>
                <option value="reviews">Most Reviewed</option>
                <option value="price-low">Price: Low to High</option>
                <option value="price-high">Price: High to Low</option>
              </select>
            </div>

            {/* Results Count */}
            <div style={{ marginLeft: 'auto', fontSize: '.85rem', opacity: 0.7 }}>
              <strong>{filteredContractors.length}</strong> contractors found
            </div>
          </div>
        </div>
      </section>

      {/* Contractors Grid */}
      <section style={{ padding: '60px 40px' }}>
        <div style={{ maxWidth: '1200px', margin: '0 auto' }}>
          {filteredContractors.length > 0 ? (
            <div
              style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))',
                gap: '0',
                border: 'var(--border)',
              }}
            >
              {filteredContractors.map((contractor) => (
                <div key={contractor.id} style={{ borderRight: 'var(--border)', borderBottom: 'var(--border)' }}>
                  <ContractorCard contractor={contractor} />
                </div>
              ))}
            </div>
          ) : (
            <div style={{ textAlign: 'center', padding: '60px 20px' }}>
              <h2 style={{ fontSize: '1.5rem', marginBottom: '12px' }}>No contractors found</h2>
              <p style={{ opacity: 0.6 }}>
                Try adjusting your search filters or category selection.
              </p>
            </div>
          )}
        </div>
      </section>
    </div>
  );
};

export default FindContractorsPage;

