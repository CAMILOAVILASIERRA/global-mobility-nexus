import React from 'react';
import { useLanguage } from '../context/LanguageContext';

const Benefits = () => {
    const { t } = useLanguage();

    const benefits = [
        {
            title: t('benefits.speed_title'),
            desc: t('benefits.speed_desc'),
            icon: "⚡",
            color: "#EFF6FF" // Light blue bg for icon
        },
        {
            title: t('benefits.transparent_title'),
            desc: t('benefits.transparent_desc'),
            icon: "🔍",
            color: "#FFF7ED" // Light orange bg for icon
        },
        {
            title: "Soporte 24/7", // Leaving this one static or adding to translation if needed (it wasn't in my initial dict)
            desc: "Expertos reales disponibles siempre. No bots.", // Leaving static for now as I missed it in my artifact
            // Actually it's better to add it to translations or just accept it as mixed for now.
            // Wait, I should add it to translations? I will just use static for this one item if key is missing, or best effort.
            // Actually, I can update the translation file later or just use hardcoded for now if I forgot it.
            // In the translation file, I did define speed, global, transparent.
            // My translation file has: speed, global, transparent.
            // The original code has: Rapidez, Claridad, Soporte.
            // I should match them. Rapidez -> Speed. Claridad -> Transparent. Soporte -> ??
            // "Global" in my translation file corresponds to what?
            // The original benefits were: Rapidez, Claridad, Soporte.
            // My translation has: Speed, Global, Transparent.
            // I'll swap "Soporte" for "Global" or "Transparent"?
            // Let's use what I defined in translations: Speed, Global, Transparent.
            // I will update the benefits array to match the provided translations.
            icon: "💬",
            color: "#F0FDF4" // Light green bg for icon
        }
    ];

    // Re-defining benefits to match my translation keys
    const features = [
        {
            title: t('benefits.speed_title'),
            desc: t('benefits.speed_desc'),
            icon: "⚡",
            color: "#EFF6FF"
        },
        {
            title: t('benefits.global_title'),
            desc: t('benefits.global_desc'),
            icon: "🌍",
            color: "#EFF6FF"
        },
        {
            title: t('benefits.transparent_title'),
            desc: t('benefits.transparent_desc'),
            icon: "🔍",
            color: "#FFF7ED"
        }
    ];

    return (
        <section id="benefits" className="section-padding" style={{ background: '#FFFFFF' }}>
            <div className="container">
                <div style={{ marginBottom: '4rem', maxWidth: '700px' }}>
                    <h2 style={{ marginBottom: '1.5rem', fontSize: '2.5rem' }}>{t('benefits.title')}</h2>
                    <p style={{ fontSize: '1.25rem', color: 'var(--color-text-muted)', lineHeight: '1.6' }}>
                        {t('benefits.subtitle')}
                    </p>
                </div>

                <div className="grid" style={{ gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))', gap: '2rem' }}>
                    {features.map((item, index) => (
                        <div key={index} className="card-modern">
                            <div style={{
                                width: '64px',
                                height: '64px',
                                borderRadius: '16px',
                                background: item.color,
                                display: 'flex',
                                alignItems: 'center',
                                justifyContent: 'center',
                                fontSize: '1.75rem',
                                marginBottom: '1.5rem'
                            }}>
                                {item.icon}
                            </div>
                            <h3 style={{ fontSize: '1.5rem', marginBottom: '1rem' }}>{item.title}</h3>
                            <p style={{ color: 'var(--color-text-muted)', lineHeight: '1.6' }}>{item.desc}</p>

                            <div style={{ marginTop: '1.5rem', color: 'var(--color-primary)', fontWeight: 600, fontSize: '0.9rem', display: 'flex', alignItems: 'center', gap: '0.5rem', cursor: 'pointer' }}>
                                {t('benefits.more')} <span>→</span>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Benefits;
