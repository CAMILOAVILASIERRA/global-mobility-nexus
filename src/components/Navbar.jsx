import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { useLanguage } from '../context/LanguageContext';
import logo from '../assets/logo.jpg';

const Navbar = () => {
  const { t, language, toggleLanguage } = useLanguage();
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();

  const isActive = (path) => location.pathname === path;

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${scrolled ? 'glass-panel py-3 shadow-sm' : 'bg-transparent py-5'}`}
      style={{
        position: 'fixed',
        top: 0,
        left: 0,
        right: 0,
        zIndex: 1000,
        transition: 'all 0.3s ease',
        padding: scrolled ? '0.75rem 0' : '1.5rem 0',
        background: scrolled ? 'rgba(255, 255, 255, 0.9)' : 'transparent',
        backdropFilter: scrolled ? 'blur(10px)' : 'none',
        boxShadow: scrolled ? 'var(--shadow-sm)' : 'none'
      }}
    >
      <div className="container" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        {/* Logo */}
        <Link to="/" style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', textDecoration: 'none' }}>
          <img
            src={logo}
            alt="Global Mobility Nexus"
            style={{
              height: scrolled ? '120px' : '144px',
              width: 'auto',
              borderRadius: '50%',
              border: '2px solid white',
              boxShadow: 'var(--shadow-md)',
              transition: 'all 0.3s ease'
            }}
          />
          <span className="hidden-mobile" style={{
            fontWeight: 700,
            color: 'var(--color-primary)',
            fontSize: '1.2rem',
            opacity: scrolled ? 1 : 0,
            transform: scrolled ? 'translateX(0)' : 'translateX(-10px)',
            transition: 'all 0.3s ease',
            maxWidth: scrolled ? '300px' : '0',
            paddingLeft: '1rem',
            overflow: 'hidden',
            whiteSpace: 'nowrap'
          }}>
            Global Mobility Nexus
          </span>
        </Link>

        {/* Desktop Menu */}
        <div className="hidden-mobile" style={{ display: 'flex', gap: '2rem', alignItems: 'center' }}>
          <div style={{
            display: 'flex',
            gap: '0.5rem',
            backgroundColor: scrolled ? 'transparent' : 'rgba(255,255,255,0.8)',
            padding: '0.5rem',
            borderRadius: 'var(--radius-pill)',
            backdropFilter: scrolled ? 'none' : 'blur(8px)',
            border: scrolled ? 'none' : '1px solid rgba(255,255,255,0.5)'
          }}>
            <Link to="/companies" className={`navbar-link ${isActive('/companies') ? 'active' : ''}`}>{t('nav.companies')}</Link>
            <Link to="/individuals" className={`navbar-link ${isActive('/individuals') ? 'active' : ''}`}>{t('nav.people')}</Link>
            <Link to="/resources" className={`navbar-link ${isActive('/resources') ? 'active' : ''}`}>{t('nav.resources')}</Link>
            <Link to="/contact" className={`navbar-link ${isActive('/contact') ? 'active' : ''}`}>{t('nav.contact')}</Link>
          </div>

          <div className="flex items-center gap-md">
            <div className="lang-switch" onClick={toggleLanguage}>
              <div className={`lang-option ${language === 'en' ? 'active' : ''}`}>EN</div>
              <div className={`lang-option ${language === 'es' ? 'active' : ''}`}>ES</div>
            </div>
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;

