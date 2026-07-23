import React from 'react';

function Sidebar({ activePage, setActivePage }) {
  return (
    <div className="sidebar">
      <div className="sidebar-logo">
        <span className="logo-text">HR ONBOARDING</span>
      </div>

      <nav className="sidebar-nav">
        <div
          className={`nav-item ${activePage === 'onboarding' ? 'active' : ''}`}
          onClick={() => setActivePage('onboarding')}
        >
          <span className="nav-icon"></span> HR Onboarding
        </div>
      </nav>
    </div>
  );
}

export default Sidebar;
