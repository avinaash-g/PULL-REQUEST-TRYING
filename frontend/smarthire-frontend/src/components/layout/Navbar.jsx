import React, { useState } from 'react';

const Navbar = () => {
  const [isDark, setIsDark] = useState(false);

  const toggleTheme = () => {
    const nextTheme = !isDark ? 'dark' : 'light';
    setIsDark(!isDark);
    document.body.setAttribute('data-theme', nextTheme);
  };

  return (
    <header style={navStyles.header}>
      <div style={navStyles.logoBox}>
        <h3 style={navStyles.logoText}>
          {/* SmartHire will inherit --text-primary (White in dark mode) */}
          SmartHire<span style={{ color: 'var(--brand-cyan)' }}>AI</span>
        </h3>
      </div>
      <div style={navStyles.headerRight}>
        <nav>
          <ul style={navStyles.navMenu}>
            <li><a href="#" style={navStyles.link}>Solutions</a></li>
            <li><a href="#" style={navStyles.link}>About</a></li>
          </ul>
        </nav>
        <button onClick={toggleTheme} style={navStyles.themeBtn}>
          {isDark ? '☀️' : '🌙'}
        </button>
      </div>
    </header>
  );
};

const navStyles = {
  header: { 
    display: 'flex', 
    justifyContent: 'space-between', 
    alignItems: 'center', 
    padding: '1rem 4rem', 
    backgroundColor: 'var(--bg-header)', 
    boxShadow: '0 2px 15px rgba(0,0,0,0.1)',
    transition: 'var(--transition)'
  },
  logoBox: { display: 'flex', alignItems: 'center' },
  logoText: { 
    fontSize: '1.8rem', 
    fontWeight: '750', 
    color: 'var(--text-primary)', /* This is the fix for white text */
    fontFamily: 'Inter, sans-serif',
    letterSpacing: '-0.5px'
  },
  headerRight: { display: 'flex', alignItems: 'center', gap: '3rem' },
  navMenu: { display: 'flex', gap: '2rem', listStyle: 'none' },
  link: { 
    textDecoration: 'none', 
    color: 'var(--text-primary)', 
    fontWeight: '700',
    transition: 'var(--transition)'
  },
  themeBtn: { 
    background: 'var(--card-bg)', 
    border: '1px solid var(--input-border)', 
    color: 'var(--text-primary)',
    cursor: 'pointer', 
    width: '40px', 
    height: '40px', 
    borderRadius: '10px',
    fontSize: '1.2rem',
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center'
  }
};

export default Navbar;