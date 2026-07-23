import React, { useState } from 'react';
import Sidebar from './components/Sidebar';
import OnboardingPage from './pages/OnboardingPage';
import './App.css';

function App() {
  const [activePage, setActivePage] = useState('onboarding');

  return (
    <div className="app-layout">
      <Sidebar activePage={activePage} setActivePage={setActivePage} />
      <div className="main-content">
        <header className="top-header">
          <div className="header-left">
            <h2 className="page-title">
              {activePage === 'onboarding' ? 'Onboarding Documentation' : 'Dashboard'}
            </h2>
          </div>
          <div className="header-right">
            <div className="avatar">S</div>
          </div>
        </header>
        <div className="content-area">
          {activePage === 'onboarding' && <OnboardingPage />}
        </div>
      </div>
    </div>
  );
}

export default App;
