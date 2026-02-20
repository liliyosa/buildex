import React from 'react';
import { useNavigate } from 'react-router-dom';
import { Contractor } from '../../types';

interface ContractorCardProps {
  contractor: Contractor;
  variant?: 'default' | 'featured';
}

export const ContractorCard: React.FC<ContractorCardProps> = ({
  contractor,
  variant = 'default',
}) => {
  const navigate = useNavigate();

  const handleClick = () => {
    navigate(`/contractor/${contractor.id}`);
  };

  if (variant === 'featured') {
    return (
      <div className="feature-big" onClick={handleClick} style={{ cursor: 'pointer' }}>
        <p className="card-category">{contractor.category}</p>
        <div className="card-name">{contractor.name}</div>
        <p className="card-desc">{contractor.description}</p>
        <div className="card-tags">
          {contractor.tags.map(tag => (
            <span key={tag} className="card-tag">{tag}</span>
          ))}
        </div>
        <div className="card-bottom">
          <div className="card-rate">
            ${contractor.rate}<span style={{ fontSize: '1rem', opacity: 0.5 }}>/hr</span>
          </div>
          <div className="card-rating">
            {'★'.repeat(Math.floor(contractor.rating))}
            {'☆'.repeat(5 - Math.floor(contractor.rating))}
            {' '}{contractor.rating} · {contractor.reviewCount} jobs
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="listing-card" onClick={handleClick}>
      <div className="card-top">
        <div className="card-avatar" style={{ background: contractor.avatarBg || '#4a5568' }}>
          {contractor.initials}
        </div>
        {contractor.badge && <span className="card-badge">{contractor.badge}</span>}
      </div>
      <div className="card-category">{contractor.category}</div>
      <div className="card-name">{contractor.name}</div>
      <p className="card-desc">{contractor.description}</p>
      <div className="card-tags">
        {contractor.tags.map(tag => (
          <span key={tag} className="card-tag">{tag}</span>
        ))}
      </div>
      <div className="card-bottom">
        <div className="card-rate">${contractor.rate}/hr</div>
        <div className="card-rating">
          {'★'.repeat(Math.floor(contractor.rating))}
          {'☆'.repeat(5 - Math.floor(contractor.rating))}
          {' '}{contractor.rating} · {contractor.reviewCount} jobs
        </div>
      </div>
    </div>
  );
};

export default ContractorCard;