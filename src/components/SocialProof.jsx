import React from 'react';
import { useLanguage } from '../context/LanguageContext';

const brands = ["SHOPIFY", "REDDIT", "GOOGLE", "SPOTIFY", "AMAZON"];

const SocialProof = () => {
    const { t } = useLanguage();
    return (
        <section className="py-12 border-b border-gray-100 bg-white">
            <div className="container">
                <p className="text-center text-sm text-gray-400 font-semibold tracking-wider uppercase mb-8">
                    {t('socialProof.trustedBy')}
                </p>
                <div className="flex justify-center gap-12 flex-wrap opacity-60 grayscale hover:grayscale-0 transition-all duration-500">
                    {brands.map((brand, i) => (
                        <span key={i} className="font-bold text-2xl text-gray-300 hover:text-gray-600 transition-colors cursor-default">
                            {brand}
                        </span>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default SocialProof;
