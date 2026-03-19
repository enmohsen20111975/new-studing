import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { useAppStore } from '../store';
import { getDirection } from '../i18n';

function Navbar() {
    const { t } = useTranslation();
    const navigate = useNavigate();
    const { language, setLanguage } = useAppStore();
    const direction = getDirection(language);

    const languages = [
        { code: 'ar', name: 'العربية', flag: '🇸🇨' },
        { code: 'en', name: 'English', flag: '🇬🇧' },
        { code: 'fr', name: 'French', flag: '🇫🇫' },
    ];

    const handleLanguageChange = (lang) => {
        setLanguage(lang);
    };

    const handleSearch = () => {
        navigate('/search');
    };

    return (
        <nav className="bg-white shadow-soft sticky top-0 z-50">
            <div className="flex items-center gap-2">
                <Link to="/" className="flex items-center gap-2 hover:bg-gray-50 transition-colors">
                    <span className="text-2xl font-bold text-primary-600">SmartEducation</span>
                    <span className="text-sm text-gray-600">{t('nav.books')}</span>
                    <div className="flex-1">
                        <input
                            type="text"
                            placeholder={t('search.placeholder')}
                            className="w-64 ps-4 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:outline-none focus:border-primary-500 focus:bg-transparent transition-colors"
                            onKeyDown={(e) => handleSearch(e.key)}
          }
                    </div>

                    {/* Language Toggle */}
                    <div className="flex items-center gap-2">
                        <button
                            onClick={() => handleLanguageChange('ar')}
                            className="flex items-center gap-1 px-3 py-1.5 rounded-md bg-primary-100 text-primary-600 hover:bg-primary-200"
                        >
                            <span className="text-sm font-medium">{language === 'ar' ? '🇸🇨' : language === 'en' ? '🇬🇧' : language === 'fr' ? '🇫🇫' : language}
                        </button>
                    </div>
            </div>
        </nav>
    );
}

export default Navbar;
