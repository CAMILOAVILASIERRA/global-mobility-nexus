import React from 'react';
import { useLanguage } from '../context/LanguageContext';
import logo from '../assets/logo-full.png';

const Footer = () => {
    const { t } = useLanguage();
    return (
        <footer style={{ background: 'var(--color-primary-dark)', color: 'white', padding: '5rem 0 2rem' }}>
            <div className="container">
                <div className="grid" style={{ gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: '4rem', marginBottom: '4rem' }}>

                    {/* Brand Column */}
                    <div>
                        <div style={{ marginBottom: '1.5rem', background: 'white', padding: '0.75rem', borderRadius: '12px', display: 'inline-block' }}>
                            <img src={logo} alt="Global Mobility Nexus" style={{ height: '50px', width: 'auto' }} />
                        </div>
                        <p style={{ color: '#9CA3AF', fontSize: '1rem', lineHeight: '1.6', maxWidth: '300px' }}>
                            {t('hero.subtitle')}
                        </p>
                    </div>

                    {/* Links Column */}
                    <div>
                        <h5 style={{ color: 'white', fontSize: '1.25rem', marginBottom: '1.5rem', fontFamily: 'Outfit' }}>{t('nav.resources')}</h5>
                        <ul className="flex flex-col gap-sm" style={{ color: '#D1D5DB' }}>
                            <li><a href="#" className="hover:text-white transition-colors">{t('footer.home')}</a></li>
                            <li><a href="#services" className="hover:text-white transition-colors">{t('nav.people')}</a></li>
                            <li><a href="#about" className="hover:text-white transition-colors">{t('nav.companies')}</a></li>
                            <li><a href="#resources" className="hover:text-white transition-colors">{t('nav.resources')}</a></li>
                        </ul>
                    </div>

                    {/* Contact Column */}
                    <div>
                        <h5 style={{ color: 'white', fontSize: '1.25rem', marginBottom: '1.5rem', fontFamily: 'Outfit' }}>{t('nav.contact')}</h5>
                        <ul className="flex flex-col gap-sm" style={{ color: '#D1D5DB' }}>
                            <li className="flex items-center gap-2">
                                <span style={{ color: 'var(--color-secondary)' }}>✉</span> hola@globalmobility.com
                            </li>
                            <li className="flex items-center gap-2">
                                <span style={{ color: 'var(--color-secondary)' }}>📞</span> +1 (555) 123-4567
                            </li>
                            <li className="flex items-center gap-2">
                                <span style={{ color: 'var(--color-secondary)' }}>📍</span> Bogotá, Colombia
                            </li>
                        </ul>
                    </div>
                </div>

                <div className="text-center pt-8 border-t border-gray-800" style={{ borderColor: 'rgba(255,255,255,0.1)', fontSize: '0.9rem', color: '#6B7280' }}>
                    &copy; {new Date().getFullYear()} Global Mobility Nexus. {t('footer.rights')}
                </div>
            </div>
        </footer>
    );
};

export default Footer;
