import React from 'react';

export const Ticker: React.FC = () => {
  const tickerItems = [
    'Concrete & Foundation',
    'Electrical Systems',
    'Roofing & Waterproofing',
    'Steel Fabrication',
    'HVAC Installation',
    'Interior Finishing',
    'Project Management',
  ];

  return (
    <div className="ticker-wrap">
      <div className="ticker">
        {tickerItems.map((item, index) => (
          <React.Fragment key={index}>
            <span className="ticker-item">{item}</span>
          </React.Fragment>
        ))}
        {/* Duplicate for seamless loop */}
        {tickerItems.map((item, index) => (
          <React.Fragment key={`dup-${index}`}>
            <span className="ticker-item">{item}</span>
          </React.Fragment>
        ))}
      </div>
    </div>
  );
};

export default Ticker;