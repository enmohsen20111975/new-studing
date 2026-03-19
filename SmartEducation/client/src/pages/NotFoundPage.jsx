import React from 'react';
import { useTranslation } from 'react-i18next';
import { Link, useNavigate } from 'react-router-dom';

function NotFoundPage() {
    const { t } = useTranslation();

    return (
        <div className="min-h-screen flex items-center justify-center bg-gray-50">
            <div className="text-center">
                <h1 className="text-4xl font-bold text-gray-900 mb-4">{t('common.error')}</p>
                <p className="text-gray-600">{t('common.noResults')}</p>
            </div>
        </div>
    );
}

export default NotFoundPage;