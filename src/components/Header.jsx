import React, { useState } from 'react';
import Help from './Help';

const Header = () => {
  const [showHelp, setShowHelp] = useState(false);

  return (
    <>
      <header className="header">
        <div className="logo">
          <div className="logo-icon" aria-hidden="true">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M14 3H7a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8z" />
              <path d="M14 3v5h5" />
              <path d="m9 15 2 2 4-4" />
            </svg>
          </div>
          <span>ATSPro</span>
        </div>
        <div className="header-actions">
          <button type="button" className="help-link" onClick={() => setShowHelp(true)}>
            Help
          </button>
        </div>
      </header>

      <Help isOpen={showHelp} onClose={() => setShowHelp(false)} />
    </>
  );
};

export default Header;
