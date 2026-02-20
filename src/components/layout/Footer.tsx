import React from 'react';

export const Footer: React.FC = () => {
  return (
    <footer>
      <div>
        <div className="footer-logo">BUILD<span>EX</span></div>
        <p className="footer-tagline">The construction marketplace built for professionals. Connecting the built environment, one project at a time.</p>
      </div>
      <div className="footer-col">
        <p className="footer-col-title">Marketplace</p>
        <ul>
          <li>Find Contractors</li>
          <li>Browse Materials</li>
          <li>Open Tenders</li>
          <li>Post a Project</li>
        </ul>
      </div>
      <div className="footer-col">
        <p className="footer-col-title">For Contractors</p>
        <ul>
          <li>Join as a Pro</li>
          <li>Get Verified</li>
          <li>Bid on Projects</li>
          <li>Pricing & Plans</li>
        </ul>
      </div>
      <div className="footer-col">
        <p className="footer-col-title">Company</p>
        <ul>
          <li>About Buildex</li>
          <li>Blog</li>
          <li>Careers</li>
          <li>Contact</li>
        </ul>
      </div>
      <div className="footer-bottom">
        <span>© 2026 Buildex Marketplace Ltd. All rights reserved.</span>
        <span>Privacy · Terms · Cookies</span>
      </div>
    </footer>
  );
};

export default Footer;