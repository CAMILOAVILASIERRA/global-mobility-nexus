import React from 'react';
import { useLanguage } from '../context/LanguageContext';
import LogoCover from '../components/LogoCover';

const Resources = () => {
    const { t } = useLanguage();
    return (
        <section className="section-padding pt-0">
            <LogoCover />
            <div className="container">
                <div className="mb-16">
                    <h1 className="text-4xl md:text-5xl mb-6">{t('nav.resources')}</h1>
                    <p className="text-xl text-gray-500 max-w-3xl">
                        {t('resources.subtitle')}
                    </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {/* Placeholder Resources */}
                    {[1, 2, 3].map((i) => (
                        <div key={i} className="card-modern flex flex-col gap-4 group">
                            <div className="h-48 bg-gray-50 rounded-xl flex items-center justify-center text-gray-400 font-medium group-hover:bg-blue-50 transition-colors">
                                IMG
                            </div>
                            <h3 className="text-xl font-bold">{t('resources.guide_title')}</h3>
                            <p className="text-gray-500 text-sm leading-relaxed">
                                {t('resources.guide_desc')}
                            </p>
                            <a href="#" className="text-[var(--color-primary)] font-bold mt-auto hover:underline flex items-center gap-2">
                                {t('resources.read_more')} <span>→</span>
                            </a>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Resources;
