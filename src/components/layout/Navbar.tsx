import React from 'react';
import { useNavigate } from 'react-router-dom';

export const Navbar: React.FC = () => {
  const navigate = useNavigate();

  return (
    <nav>
      <div className="nav-logo" onClick={() => navigate('/')} style={{ cursor: 'pointer' }}>
        BUILD<span>EX</span>
      </div>
      <ul>
        <li><a href="#" onClick={(e) => { e.preventDefault(); navigate('/contractors'); }}>Contractors</a></li>
        <li><a href="#">Materials</a></li>
        <li><a href="#">Projects</a></li>
        <li><a href="#">Bids</a></li>
        <li><a href="#">Resources</a></li>
      </ul>
      <button className="nav-cta" onClick={() => navigate('/post-project')}>
        Post a Project
      </button>
    </nav>
  );
};

export default Navbar;