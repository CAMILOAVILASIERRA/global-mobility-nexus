import React, { useState, useEffect, useRef } from 'react';
import { useLanguage } from '../context/LanguageContext';
import './Contact.css';

const Contact = () => {
    const { t } = useLanguage();

    // Form State
    const [formData, setFormData] = useState({
        name: '',
        email: '',
        password: '',
        message: ''
    });
    const [isPasswordFocused, setIsPasswordFocused] = useState(false);

    // Animation State
    const [eyePosition, setEyePosition] = useState({ x: 0, y: 0 });
    const [headRotation, setHeadRotation] = useState(0);
    const characterRef = useRef(null);

    // Mouse Tracking Logic
    useEffect(() => {
        const handleMouseMove = (event) => {
            if (!characterRef.current) return;

            const rect = characterRef.current.getBoundingClientRect();
            const charCenterX = rect.left + rect.width / 2;
            const charCenterY = rect.top + rect.height / 2;

            const diffX = event.clientX - charCenterX;
            const diffY = event.clientY - charCenterY;

            // Calculate angle and distance for eyes
            const angle = Math.atan2(diffY, diffX);
            const distance = Math.min(5, Math.hypot(diffX, diffY) / 30);

            const eyeX = Math.cos(angle) * distance;
            const eyeY = Math.sin(angle) * distance;

            setEyePosition({ x: eyeX, y: eyeY });

            // Calculate head rotation (clamped)
            // Rotate slightly based on X position relative to center
            const rotation = Math.max(-10, Math.min(10, diffX / 40));
            setHeadRotation(rotation);
        };

        window.addEventListener('mousemove', handleMouseMove);
        return () => window.removeEventListener('mousemove', handleMouseMove);
    }, []);

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();

        try {
            const response = await fetch('/api/contact.php', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify(formData),
            });

            const result = await response.json();

            if (response.ok) {
                alert(t('contact.success_message') || "Thanks for contacting us!");
                setFormData({ name: '', email: '', password: '', message: '' });
            } else {
                alert(result.message || "Error sending message");
            }
        } catch (error) {
            console.error("Submission error:", error);
            alert("Connection error. Please try again later.");
        }
    };

    return (
        <div className="contact-card">

            {/* Left Side - The Character & Branding */}
            {/* BG CHANGED TO BEIGE (#F5F5DC / #fdfbf7 for elegance) */}
            <div className="character-panel" style={{ background: '#FDFBF7', borderRight: '1px solid #e5e5dc' }}>
                {/* Background Decor - Adjusted for light bg */}
                <div className="bg-decor-1" style={{ background: '#d4af37', opacity: 0.1, filter: 'blur(80px)' }}></div>
                <div className="bg-decor-2" style={{ background: '#0B1C3E', opacity: 0.05, filter: 'blur(80px)' }}></div>

                {/* --- REVERTED TO DARK OWL SVG (v2 "Midnight Luxury") --- */}
                <div ref={characterRef} className="interactive-character-container" style={{ width: '320px', height: '360px' }}>
                    <svg viewBox="0 0 400 500" className="w-full h-full drop-shadow-2xl">
                        <defs>
                            <linearGradient id="bodyGradient" x1="0%" y1="0%" x2="100%" y2="0%">
                                <stop offset="0%" stopColor="#0f172a" />
                                <stop offset="50%" stopColor="#1e293b" />
                                <stop offset="100%" stopColor="#0f172a" />
                            </linearGradient>
                            <linearGradient id="goldGradient" x1="0%" y1="0%" x2="100%" y2="100%">
                                <stop offset="0%" stopColor="#D4AF37" />
                                <stop offset="100%" stopColor="#FCD34D" />
                            </linearGradient>
                            <filter id="shadow" x="-20%" y="-20%" width="140%" height="140%">
                                <feGaussianBlur in="SourceAlpha" stdDeviation="3" />
                                <feOffset dx="0" dy="4" result="offsetblur" />
                                <feComponentTransfer>
                                    <feFuncA type="linear" slope="0.3" />
                                </feComponentTransfer>
                                <feMerge>
                                    <feMergeNode />
                                    <feMergeNode in="SourceGraphic" />
                                </feMerge>
                            </filter>
                        </defs>

                        {/* --- BODY (Vertical, Perched) --- */}
                        <g transform="translate(0, 50)">
                            {/* Tail Feathers */}
                            <path d="M170,400 L200,450 L230,400" fill="#020617" />

                            {/* Main Body Torso */}
                            <ellipse cx="200" cy="300" rx="70" ry="120" fill="url(#bodyGradient)" />

                            {/* Chest Plumage */}
                            <path d="M200,200 Q200,380 200,380" stroke="#334155" strokeWidth="1" opacity="0.5" />
                            <g fill="none" stroke="#D4AF37" strokeWidth="1" opacity="0.4">
                                <path d="M180,240 Q200,250 220,240" />
                                <path d="M170,270 Q200,280 230,270" />
                                <path d="M180,300 Q200,310 220,300" />
                            </g>

                            {/* Folded Wings (Shoulders) */}
                            <path d="M130,200 Q110,250 130,350 C130,350 160,250 160,200 Z" fill="#020617" stroke="#1e293b" strokeWidth="2" />
                            <path d="M270,200 Q290,250 270,350 C270,350 240,250 240,200 Z" fill="#020617" stroke="#1e293b" strokeWidth="2" />
                        </g>

                        {/* --- HEAD GROUP (Rotates) --- */}
                        <g transform={`rotate(${headRotation * 0.5}, 200, 400)`} style={{ transition: 'transform 0.1s ease-out' }}>

                            {/* Head Shape */}
                            <path d="M130,120 Q200,80 270,120 Q290,180 270,220 Q200,240 130,220 Q110,180 130,120 Z"
                                fill="#0f172a" stroke="#1e293b" strokeWidth="2" filter="url(#shadow)" />

                            {/* Horns/Ears */}
                            <path d="M130,120 L110,80 L150,110" fill="#020617" />
                            <path d="M270,120 L290,80 L250,110" fill="#020617" />

                            {/* Facial Disc (Heart Shape Mask) */}
                            <path d="M200,220 C200,220 140,210 140,160 C140,130 170,120 200,160 C230,120 260,130 260,160 C260,210 200,220 200,220"
                                fill="#e2e8f0" />

                            {/* Beak */}
                            <path d="M200,200 L190,220 L200,235 L210,220 Z" fill="url(#goldGradient)" stroke="#b45309" strokeWidth="1" />

                            {/* --- EYES --- */}
                            <g>
                                {/* Left Eye Rim */}
                                <circle cx="170" cy="160" r="26" fill="#020617" stroke="url(#goldGradient)" strokeWidth="3" />
                                {/* Right Eye Rim */}
                                <circle cx="230" cy="160" r="26" fill="#020617" stroke="url(#goldGradient)" strokeWidth="3" />

                                {/* PUPILS (Tracking) */}
                                <g transform={`translate(${eyePosition.x}, ${eyePosition.y})`}>
                                    <circle cx="170" cy="160" r="10" fill="white" />
                                    <circle cx="230" cy="160" r="10" fill="white" />

                                    <circle cx="170" cy="160" r="4" fill="#000" />
                                    <circle cx="230" cy="160" r="4" fill="#000" />
                                </g>

                                {/* Eyelids (Upper) for expression */}
                                <path d="M144,150 Q170,140 196,150" fill="none" stroke="#020617" strokeWidth="4" />
                                <path d="M204,150 Q230,140 256,150" fill="none" stroke="#020617" strokeWidth="4" />
                            </g>
                        </g>

                        {/* --- NO PRIVACY WINGS --- */}

                    </svg>
                </div>

                <div className="character-text" style={{ color: '#0f172a' }}> {/* Text updated to dark for beige BG */}
                    <h2 className="character-title" style={{ fontFamily: 'Playfair Display, serif', letterSpacing: '0.05em' }}>{t('contact.guardian')}</h2>
                    <p className="character-subtitle" style={{ color: '#64748b' }}>Est. 2026</p>
                    {isPasswordFocused ? (
                        <p className="security-note text-yellow-600 font-bold transition-all duration-300" style={{ marginTop: '1rem' }}>
                            <span style={{ fontSize: '1.2rem', marginRight: '0.5rem' }}>🛡️</span> {t('contact.security_protocol')}
                        </p>
                    ) : (
                        <p className="security-note transition-all duration-300" style={{ fontStyle: 'italic', color: '#94a3b8' }}>
                            "{t('contact.motto')}"
                        </p>
                    )}
                </div>
            </div>

            {/* Right Side - The Form */}
            <div className="form-panel">
                <div className="form-header">
                    <h3 className="form-title">{t('contact.form_title')}</h3>
                    <p className="form-subtitle">{t('contact.form_subtitle')}</p>
                </div>

                <form onSubmit={handleSubmit} className="contact-form">
                    <div className="form-row">
                        <div className="form-group">
                            <label className="form-label">{t('contact.name_label')}</label>
                            <input
                                type="text"
                                name="name"
                                required
                                value={formData.name}
                                onChange={handleChange}
                                className="form-input"
                                placeholder={t('contact.placeholder_name')}
                            />
                        </div>
                        <div className="form-group">
                            <label className="form-label">{t('contact.email_label')}</label>
                            <input
                                type="email"
                                name="email"
                                required
                                value={formData.email}
                                onChange={handleChange}
                                className="form-input"
                                placeholder="john@company.com"
                            />
                        </div>
                    </div>

                    {/* PASSWORD FIELD - For Animation */}
                    <div className="form-group">
                        <label className="form-label">
                            {t('contact.token_label')}
                        </label>
                        <div className="password-wrapper">
                            <input
                                type="password"
                                name="password"
                                value={formData.password}
                                onChange={handleChange}
                                onFocus={() => setIsPasswordFocused(true)}
                                onBlur={() => setIsPasswordFocused(false)}
                                className="form-input"
                                style={{ letterSpacing: '0.2em', fontFamily: 'monospace', borderColor: isPasswordFocused ? '#D4AF37' : '' }}
                                placeholder="••••••••"
                            />
                            <div className="password-icon">
                                🔒
                            </div>
                        </div>
                    </div>

                    <div className="form-group">
                        <label className="form-label">{t('contact.message_label')}</label>
                        <textarea
                            name="message"
                            required
                            rows="4"
                            value={formData.message}
                            onChange={handleChange}
                            className="form-textarea"
                            placeholder={t('contact.placeholder_message')}
                        ></textarea>
                    </div>

                    <button type="submit" className="btn-submit" style={{ background: '#020617' }}>
                        {t('contact.submit')}
                    </button>
                </form>
            </div>
        </div>
    );
};

export default Contact;
