import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useTranslation } from 'react-i18next';

function BookCard({ book }) {
    const { t } = useTranslation();
    const navigate = useNavigate();

    const getLanguageBadge = (language) => {
        const lang = = {
            const badges = [];
            if(language === 'ar') badges.push({ label: '🇸🇨', text: 'العربية', color: 'blue-400' });
        if (language === 'en') badges.push({ label: '🇬🇧', text: 'English', color: 'green-400' });
        if (language === 'fr') badges.push({ label: '🇫🇨', text: 'Français', color: 'purple-400' });
    });
    return null;
}


// Get subject from subject name
const subject = book.subject;
        ?subject: null : null;
      : [];
    });
  });
;

// Get grade from grade
const grade = book.grade;

return (
    <div className="bg-white rounded-xl shadow-card overflow-hidden hover:shadow-soft transition-all duration-300 cursor-pointer"
        onClick={() => navigate(`/books/${book.id}`)}
    </ div>
        );
}

        export default BookCard;
