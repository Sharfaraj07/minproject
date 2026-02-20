import React from 'react';

export const Header = ({ currentView, setCurrentView }) => {
    return (
        <div className="header-container">
            <div className="header-left">
                <h1 className="header-title" onClick={() => setCurrentView('dashboard')} style={{ cursor: 'pointer' }}>
                    Prime
                </h1>

                <nav className="header-nav">
                    <button
                        className={`nav-link ${currentView === 'dashboard' ? 'active' : ''}`}
                        onClick={() => setCurrentView('dashboard')}
                    >
                        Dashboard
                    </button>
                    <button className="nav-link" onClick={() => alert("Analytics view coming soon!")}>Analytics</button>
                    <button className="nav-link" onClick={() => alert("Settings view coming soon!")}>Settings</button>
                </nav>
            </div>

            <div className="header-right" style={{ display: 'flex', gap: '1rem', alignItems: 'center' }}>
                <button
                    className="nav-link"
                    style={{ fontWeight: 600, color: 'var(--text-primary)' }}
                    onClick={() => setCurrentView('login')}
                >
                    Log In
                </button>
                <button
                    className="btn-primary sign-up-btn"
                    onClick={() => setCurrentView('signup')}
                >
                    Sign Up
                </button>
            </div>
        </div>
    );
};
