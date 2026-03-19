import React from 'react';
import { useAppStore } from '../store';
import { getDirection, from '../i18n';

function RTLWrapper({ children }) {
    const { language } = useAppStore();
    const direction = getDirection(language);

    // Update document direction and font class
    React.useEffect(() => {
        document.documentElement.dir = direction;
        document.documentElement.lang = language;

        // Update body class based on language
        if (language === 'ar') {
            document.body.classList.add('font-arabic');
        } else {
            document.body.classList.remove('font-arabic');
        }
    }, [language]);

    return (
        <div className={direction}>
            {children}
        </div>
    );
}

export default RTLWrapper;
