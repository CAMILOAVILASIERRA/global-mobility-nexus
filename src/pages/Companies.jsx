import React from 'react';
import Benefits from '../components/Benefits';
import { useLanguage } from '../context/LanguageContext';
import LogoCover from '../components/LogoCover';

const Companies = () => {
    const { t } = useLanguage();
    return (
        <div className="pt-0">
            <LogoCover />
            <div className="container text-center mb-16">
                <h1 className="text-4xl md:text-5xl mb-6">{t('nav.companies')}</h1>
                <p className="text-xl text-gray-500 max-w-2xl mx-auto">{t('companies.subtitle')}</p>
            </div>
            <Benefits />
        </div>
    );
};

export default Companies;
