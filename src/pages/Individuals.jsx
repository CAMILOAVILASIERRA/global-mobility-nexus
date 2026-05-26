import React from 'react';
import { useLanguage } from '../context/LanguageContext';
import LogoCover from '../components/LogoCover';

const Individuals = () => {
    const { t } = useLanguage();
    return (
        <section className="section-padding pt-0">
            <LogoCover />
            <div className="container">
                <div className="text-center mb-16 max-w-3xl mx-auto">
                    <h1 className="mb-6">{t('nav.people')}</h1>
                    <p className="text-xl text-gray-500">
                        {t('individuals.subtitle')}
                    </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                    <div className="card-modern group hover:border-[var(--color-secondary)]">
                        <div className="w-12 h-12 rounded-full bg-blue-50 flex items-center justify-center mb-6 text-2xl group-hover:scale-110 transition-transform">
                            🛂
                        </div>
                        <h3 className="mb-3">{t('individuals.visas_work_title')}</h3>
                        <p className="text-gray-500 leading-relaxed">
                            {t('individuals.visas_work_desc')}
                        </p>
                    </div>
                    <div className="card-modern group hover:border-[var(--color-secondary)]">
                        <div className="w-12 h-12 rounded-full bg-blue-50 flex items-center justify-center mb-6 text-2xl group-hover:scale-110 transition-transform">
                            👨‍👩‍👧‍👦
                        </div>
                        <h3 className="mb-3">{t('individuals.family_title')}</h3>
                        <p className="text-gray-500 leading-relaxed">
                            {t('individuals.family_desc')}
                        </p>
                    </div>
                    <div className="card-modern group hover:border-[var(--color-secondary)]">
                        <div className="w-12 h-12 rounded-full bg-blue-50 flex items-center justify-center mb-6 text-2xl group-hover:scale-110 transition-transform">
                            💻
                        </div>
                        <h3 className="mb-3">{t('individuals.nomad_title')}</h3>
                        <p className="text-gray-500 leading-relaxed">
                            {t('individuals.nomad_desc')}
                        </p>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default Individuals;
