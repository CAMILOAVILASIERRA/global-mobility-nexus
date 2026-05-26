import React from 'react';
import { useLanguage } from '../context/LanguageContext';
import heroImage from '../assets/logo-full.png';

const Hero = () => {
    const { t } = useLanguage();

    return (
        <section id="hero" className="relative overflow-hidden"
            style={{
                paddingTop: 'calc(var(--spacing-xxl) + 8rem)', /* Increased for larger logo */
                paddingBottom: 'var(--spacing-xl)',
                background: 'linear-gradient(135deg, #F8FAFC 0%, #EFF6FF 100%)'
            }}>

            {/* Background Decorations */}
            <div style={{
                position: 'absolute',
                top: '-10%',
                right: '-5%',
                width: '600px',
                height: '600px',
                background: 'radial-gradient(circle, rgba(197, 160, 89, 0.08) 0%, rgba(255,255,255,0) 70%)',
                borderRadius: '50%',
                zIndex: 0
            }} />

            <div className="container relative z-10 grid" style={{ gridTemplateColumns: 'repeat(auto-fit, minmax(480px, 1fr))', gap: '5rem', alignItems: 'center' }}>

                <div className="max-w-2xl">
                    <div className="inline-flex items-center gap-2 px-4 py-2 mb-6 rounded-full bg-blue-50 border border-blue-100"
                        style={{ background: '#EEF2FF', border: '1px solid #E0E7FF' }}
                    >
                        <span style={{ fontSize: '1.2rem' }}>🚀</span>
                        <span style={{ color: 'var(--color-primary)', fontWeight: 600, fontSize: '0.875rem', letterSpacing: '0.02em' }}>
                            {t('hero.badge')}
                        </span>
                    </div>

                    <h1 style={{ marginBottom: '1.5rem' }}>
                        {t('hero.title')}
                    </h1>

                    <p style={{ fontSize: '1.25rem', color: 'var(--color-text-muted)', marginBottom: '3rem', lineHeight: '1.7', maxWidth: '540px' }}>
                        {t('hero.subtitle')}
                    </p>

                    <div className="flex flex-wrap gap-md items-center">
                        <a href="#contact-form" className="btn btn-primary" style={{ height: '3.5rem', padding: '0 2.5rem', fontSize: '1.1rem' }}>
                            {t('hero.cta_primary')}
                        </a>
                        <a href="#services" className="btn btn-outline" style={{ height: '3.5rem', padding: '0 2rem' }}>
                            {t('hero.cta_secondary')}
                        </a>
                    </div>

                    <div className="mt-12 flex items-center gap-4" style={{ marginTop: '3rem' }}>
                        {/* Avatar Stack */}
                        <div className="flex -space-x-2" style={{ display: 'flex' }}>
                            {[1, 2, 3].map(i => (
                                <div key={i} style={{
                                    width: '40px', height: '40px',
                                    borderRadius: '50%',
                                    background: '#E2E8F0',
                                    border: '3px solid white',
                                    marginLeft: i > 1 ? '-0.75rem' : '0',
                                    boxShadow: 'var(--shadow-sm)'
                                }}></div>
                            ))}
                        </div>
                        <div className="flex flex-col">
                            <span style={{ fontWeight: 700, color: 'var(--color-primary)', fontSize: '1.1rem' }}>+500</span>
                            <span style={{ fontSize: '0.875rem', color: 'var(--color-text-muted)' }}>{t('hero.stats_clients')}</span>
                        </div>
                    </div>
                </div>

                <div className="relative">
                    <div className="image-wrapper glass-panel p-4" style={{ transform: 'rotate(2deg)', maxWidth: '500px', margin: '0 auto' }}>
                        <img
                            src={heroImage}
                            alt="Global Mobility Shield"
                            style={{
                                width: '100%',
                                height: 'auto',
                                borderRadius: 'var(--radius-lg)'
                            }}
                        />
                        {/* Floating Badge */}
                        <div style={{
                            position: 'absolute',
                            bottom: '-20px',
                            left: '-20px',
                            background: 'white',
                            padding: '1rem 1.5rem',
                            borderRadius: '16px',
                            boxShadow: 'var(--shadow-lg)',
                            display: 'flex',
                            alignItems: 'center',
                            gap: '0.75rem',
                            zIndex: 10
                        }}>
                            <div style={{ width: '12px', height: '12px', borderRadius: '50%', background: '#10B981' }}></div>
                            <span style={{ fontWeight: 600, color: 'var(--color-primary)' }}>{t('hero.compliance')}</span>
                        </div>
                    </div>
                </div>

            </div>
        </section>
    );
};

export default Hero;

